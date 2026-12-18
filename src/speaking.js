import { languageNames } from './languages.js';

import { renderTranscriptWords } from './listening.js';

// Recognition providers commonly expect a regional locale, even when the app
// represents the same language with a language-only tag.
const recognitionLocales = {
  en: 'en-GB', zh: 'zh-CN', hi: 'hi-IN', ar: 'ar-SA', fr: 'fr-FR',
  bn: 'bn-BD', ru: 'ru-RU', id: 'id-ID', de: 'de-DE',
};

export function setupSpeaking(app, ask, selectWord, getWordStatus) {
  const $ = id => document.getElementById(id);
  const draft = $('speakDraft'), record = $('speakRecord');
  const status = $('speakStatus'), thread = $('speakMessages'), voice = $('speakVoice');
  const history = $('speakHistory');
  const waveform = $('speakWaveform');
  const drawing = waveform.getContext('2d');
  let meter = null;
  const controls = $('speakForm').parentElement;
  new ResizeObserver(() => {
    const followLatest = thread.scrollHeight - thread.scrollTop - thread.clientHeight < 2;
    thread.style.setProperty('--speak-controls-height', `${controls.offsetHeight}px`);
    if (followLatest) thread.scrollTop = thread.scrollHeight;
  }).observe(controls);
  const storageKey = 'lex-speaking-history';
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  let recognition = null, listening = false, busy = false, base = '', finalText = '';
  let messages = [], conversationLanguage = '', audio = null, audioUrl = '', submitOnEnd = false;
  let recorder = null, stream = null, discardRecording = false, starting = false;
  let fallbackLanguage = '', fallbackOnEnd = false;
  let conversations = [], activeConversation = null;
  let replyRequest, languageVersion = 0;
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (Array.isArray(saved)) conversations = saved.filter(chat => typeof chat?.language === 'string'
      && Array.isArray(chat.messages) && chat.messages.length
      && chat.messages.every(message => typeof message?.content === 'string' && ['user', 'assistant'].includes(message.role)));
  } catch (error) {
    console.warn('Could not load speaking history.', error);
  }

  function renderHistory() {
    history.replaceChildren(new Option('New conversation', ''));
    conversations.forEach((chat, index) => {
      if (chat.language !== app.language) return;
      const title = chat.messages[0].content.replace(/\s+/g, ' ').slice(0, 55);
      const language = languageNames[chat.language] || chat.language;
      history.add(new Option(`${title} · ${language}`, String(index)));
    });
    history.value = activeConversation ? String(conversations.indexOf(activeConversation)) : '';
  }

  function saveConversation() {
    conversations = conversations.filter(chat => chat !== activeConversation);
    activeConversation = { language: conversationLanguage, messages: [...messages] };
    conversations.unshift(activeConversation);
    renderHistory();
    try {
      localStorage.setItem(storageKey, JSON.stringify(conversations));
      return true;
    } catch (error) {
      console.warn('Could not save speaking history.', error);
      return false;
    }
  }

  renderHistory();
  history.addEventListener('change', () => {
    if (busy || listening || starting || recognition || record.disabled) {
      renderHistory();
      return;
    }
    clearAudio();
    activeConversation = history.value === '' ? null : conversations[Number(history.value)];
    conversationLanguage = activeConversation?.language || '';
    messages = [...(activeConversation?.messages || [])];
    draft.value = '';
    status.textContent = '';
    render();
  });

  function stopAudio() {
    audio?.pause();
  }
  function clearAudio() {
    stopAudio();
    if (audio) { audio.removeAttribute('src'); audio = null; }
    if (audioUrl) { URL.revokeObjectURL(audioUrl); audioUrl = ''; }
  }
  function addPlaybackButton(player, words) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'button button--primary audio-toggle speak-audio';
    button.innerHTML = '<svg class="listen-play-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l12-7z"/></svg><svg class="listen-pause-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>';
    function updateButton() {
      const playing = !player.paused && !player.ended;
      button.classList.toggle('is-playing', playing);
      button.setAttribute('aria-label', playing ? 'Pause reply' : 'Play reply');
    }
    updateButton();
    player.addEventListener('play', updateButton);
    player.addEventListener('pause', updateButton);
    player.addEventListener('ended', updateButton);
    const totalWeight = words.reduce((sum, word) => sum + word.weight, 0);
    let activeWord;
    function highlightWord() {
      let nextWord;
      if (!player.ended && Number.isFinite(player.duration) && player.duration > 0 && player.currentTime > 0) {
        let remaining = (player.currentTime / player.duration) * totalWeight;
        nextWord = words.find(word => (remaining -= word.weight) < 0)?.button;
      }
      if (activeWord === nextWord) return;
      activeWord?.classList.remove('is-playing');
      nextWord?.classList.add('is-playing');
      activeWord = nextWord;
    }
    player.addEventListener('timeupdate', highlightWord);
    player.addEventListener('ended', highlightWord);
    button.addEventListener('click', async () => {
      if (listening || starting) return;
      if (!player.paused) { player.pause(); return; }
      try {
        await player.play();
        if (status.textContent === 'Press play on the reply to hear it.') status.textContent = '';
      } catch {
        if (audio === player) status.textContent = 'Could not play the reply. Try again.';
      }
    });
    thread.lastElementChild.append(button);
  }
  function stopWaveform() {
    if (!meter) return;
    const { context, ownedStream, frame } = meter;
    meter = null;
    cancelAnimationFrame(frame);
    ownedStream?.getTracks().forEach(track => track.stop());
    if (context) void context.close().catch(() => {});
    drawing?.clearRect(0, 0, waveform.width, waveform.height);
  }

  async function startWaveform(recordingStream) {
    stopWaveform();
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!drawing || !AudioContextClass || (!recordingStream && !navigator.mediaDevices?.getUserMedia)) return;
    const capture = { context: null, ownedStream: null, frame: 0 };
    meter = capture;
    try {
      const input = recordingStream || await navigator.mediaDevices.getUserMedia({ audio: true });
      if (meter !== capture) {
        if (!recordingStream) input.getTracks().forEach(track => track.stop());
        return;
      }
      if (!recordingStream) capture.ownedStream = input;
      const context = capture.context = new AudioContextClass();
      const analyser = context.createAnalyser();
      analyser.fftSize = 512;
      context.createMediaStreamSource(input).connect(analyser);
      await context.resume();
      const samples = new Uint8Array(analyser.fftSize);
      function draw() {
        if (meter !== capture) return;
        analyser.getByteTimeDomainData(samples);
        const { width, height } = waveform;
        drawing.clearRect(0, 0, width, height);
        drawing.beginPath();
        for (let i = 0; i < samples.length; i++) {
          const x = i * width / (samples.length - 1);
          const y = height / 2 + (samples[i] - 128) * height / 256;
          if (i === 0) drawing.moveTo(x, y);
          else drawing.lineTo(x, y);
        }
        drawing.strokeStyle = 'white';
        drawing.lineWidth = 3;
        drawing.stroke();
        capture.frame = requestAnimationFrame(draw);
      }
      draw();
    } catch {
      if (meter === capture) stopWaveform();
    }
  }

  function stopRecording(cancel = false) {
    stopWaveform();
    if (cancel) { submitOnEnd = false; fallbackOnEnd = false; }
    if (recorder && recorder.state !== 'inactive') { discardRecording = cancel; record.disabled = true; recorder.stop(); }
    if (recognition && listening) { record.disabled = true; recognition.stop(); }
  }
  function render() {
    thread.replaceChildren();
    if (!messages.length) {
      const empty = document.createElement('p'); empty.className = 'chat-empty';
      empty.textContent = 'Start recording to practice a conversation with Lex.'; thread.append(empty);
    }
    let words = [];
    const language = conversationLanguage;
    for (const item of messages) {
      const message = document.createElement('div'); message.className = `chat-message chat-message--${item.role}`;
      const label = document.createElement('span'); label.className = 'chat-message__label'; label.textContent = item.role === 'user' ? 'You' : 'Lex';
      const text = document.createElement('p'); text.className = 'chat-message__text';
      words = renderTranscriptWords(text, item.content, language, getWordStatus, (word, button) => {
        if (app.language !== language) {
          status.textContent = 'Switch back to the conversation language to translate its words.';
          return;
        }
        selectWord(word, button, item.content);
      });
      message.append(label, text); thread.append(message);
    }
    thread.scrollTop = thread.scrollHeight;
    return words;
  }
  async function startCloudRecording() {
    if (!app.apiKey) { status.textContent = 'Add your OpenRouter API key in Settings to transcribe recordings.'; return; }
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) { status.textContent = 'Recording is unavailable in this browser.'; return; }
    const format = [['audio/webm', 'webm'], ['audio/mp4', 'm4a'], ['audio/ogg', 'ogg']].find(([mime]) => MediaRecorder.isTypeSupported(mime));
    if (!format) { status.textContent = 'This browser does not support a compatible recording format.'; return; }
    starting = true; record.disabled = true;
    const language = app.language;
    const version = languageVersion;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (app.activeTab !== 'speak' || version !== languageVersion) { stream.getTracks().forEach(track => track.stop()); stream = null; return; }
      const chunks = [];
      recorder = new MediaRecorder(stream, { mimeType: format[0] }); discardRecording = false;
      recorder.ondataavailable = event => { if (event.data.size) chunks.push(event.data); };
      recorder.onstop = async () => {
        stopWaveform();
        stream?.getTracks().forEach(track => track.stop()); stream = null; recorder = null; listening = false;
        record.setAttribute('aria-pressed', 'false'); record.setAttribute('aria-label', 'Start recording'); record.title = 'Start recording';
        if (version !== languageVersion) { record.disabled = false; return; }
        if (discardRecording) { record.disabled = false; status.textContent = 'Recording discarded.'; return; }
        status.textContent = 'Turning talk into text…';
        try {
          const blob = new Blob(chunks, { type: format[0] });
          if (!blob.size) throw new Error('The recording was empty.');
          const data = await new Promise((resolve, reject) => {
            const reader = new FileReader(); reader.onload = () => resolve(String(reader.result).split(',')[1]); reader.onerror = () => reject(new Error('Could not read the recording.')); reader.readAsDataURL(blob);
          });
          const response = await fetch('https://openrouter.ai/api/v1/audio/transcriptions', {
            method: 'POST', headers: { Authorization: `Bearer ${app.apiKey}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({ model: 'openai/whisper-1', input_audio: { data, format: format[1] }, language: language.split('-')[0] }),
          });
          const result = await response.json().catch(() => ({}));
          if (version !== languageVersion) return;
          if (!response.ok) throw new Error(result.error?.message || `OpenRouter returned ${response.status}.`);
          if (!result.text?.trim()) throw new Error('No speech was detected.');
          draft.value = result.text.trim();
          if (app.activeTab === 'speak' && app.language === language) $('speakForm').requestSubmit();
          else { draft.value = ''; status.textContent = 'Transcription finished after the language or tab changed. Record again to continue.'; }
        } catch (error) { if (version === languageVersion) status.textContent = `Could not transcribe the recording: ${error.message}`; }
        finally { if (!busy) record.disabled = false; }
      };
      recorder.start(); listening = true; record.disabled = false;
      record.setAttribute('aria-pressed', 'true'); record.setAttribute('aria-label', 'Stop and send recording'); record.title = 'Stop and send recording';
      void startWaveform(stream);
      status.textContent = 'Recording! Tap to finish.';
    } catch (error) {
      stream?.getTracks().forEach(track => track.stop()); stream = null; recorder = null;
      if (version === languageVersion) status.textContent = `Could not start recording: ${error.message}`;
    } finally { starting = false; if (!listening) record.disabled = false; }
  }
  record.addEventListener('click', () => {
    if (listening) { stopRecording(); return; }
    if (busy || starting) return;
    if (!Recognition || fallbackLanguage === app.language) { stopAudio(); void startCloudRecording(); return; }
    stopAudio();
    recognition = new Recognition(); submitOnEnd = true;
    const language = app.language;
    const version = languageVersion;
    recognition.lang = recognitionLocales[language] || language;
    recognition.continuous = true;
    recognition.interimResults = true;
    base = draft.value.trim(); finalText = '';
    recognition.onstart = () => {
      listening = true; record.disabled = false; record.setAttribute('aria-pressed', 'true');
      if (version !== languageVersion) { stopRecording(true); return; }
      void startWaveform();
      record.setAttribute('aria-label', 'Stop and send recording'); record.title = 'Stop and send recording';
      status.textContent = 'Listening! Tap to finish.';
    };
    recognition.onresult = event => {
      if (version !== languageVersion) return;
      let interim = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) finalText += event.results[i][0].transcript;
        else interim += event.results[i][0].transcript;
      }
      draft.value = [base, (finalText + interim).trim()].filter(Boolean).join(' ');
    };
    recognition.onerror = event => {
      submitOnEnd = false;
      if (version !== languageVersion) return;
      const errors = { 'not-allowed': 'Microphone permission was denied. Allow microphone access in your browser settings.', 'service-not-allowed': 'Speech recognition is not allowed by this browser.', 'audio-capture': 'No microphone was found.', 'no-speech': 'No speech was detected. Try recording again.', 'language-not-supported': `This browser does not support speech recognition for ${languageNames[language] || language} (${recognition.lang}). Try another browser.`, network: 'Speech recognition had a network error.' };
      status.textContent = errors[event.error] || `Speech recognition stopped: ${event.error}.`;
      if (event.error === 'language-not-supported' || event.error === 'service-not-allowed') {
        fallbackLanguage = language; fallbackOnEnd = true;
        status.textContent = 'Browser recognition is unavailable. Starting Whisper recording…';
      }
    };
    recognition.onend = () => {
      stopWaveform();
      listening = false; recognition = null; record.disabled = busy;
      record.setAttribute('aria-pressed', 'false'); record.setAttribute('aria-label', 'Start recording'); record.title = 'Start recording';
      if (fallbackOnEnd && app.activeTab === 'speak' && app.language === language) {
        fallbackOnEnd = false; void startCloudRecording();
      } else if (submitOnEnd && draft.value.trim()) $('speakForm').requestSubmit();
      else if (status.textContent.startsWith('Listening')) status.textContent = 'No speech detected. Tap the microphone to try again.';
      submitOnEnd = false;
    };
    try { recognition.start(); } catch (error) { recognition = null; fallbackLanguage = language; void startCloudRecording(); }
  });

  $('speakForm').addEventListener('submit', async event => {
    event.preventDefault();
    const content = draft.value.trim();
    if (!content || busy || listening) return;
    if (!app.apiKey) { status.textContent = 'Add your OpenRouter API key in Settings to start a conversation.'; return; }
    if (conversationLanguage && conversationLanguage !== app.language) {
      messages = [];
      activeConversation = null;
      renderHistory();
    }
    conversationLanguage = app.language;
    const target = languageNames[conversationLanguage] || conversationLanguage;
    const selectedVoice = voice.value;
    clearAudio(); busy = true; record.disabled = true; draft.disabled = true; voice.disabled = true; history.disabled = true;
    messages.push({ role: 'user', content }); draft.value = ''; render();
    status.textContent = 'Lex is mulling it over…';
    let saved = true;
    const request = replyRequest = new AbortController();
    try {
      const answer = (await ask(`You are Lex, a warm conversation partner helping a learner practice ${target} at CEFR ${app.proficiency}. Reply naturally in ${target}, with a short conversational response suitable for speaking aloud. Follow the learner's meaning and ask a follow-up when appropriate. Return only the words to say, without markdown.`, '', messages, request.signal, { maxTokens: 300 })).trim();
      if (request.signal.aborted) return;
      if (!answer) throw new Error('The response was empty.');
      messages.push({ role: 'assistant', content: answer });
      saved = saveConversation();
      const replyWords = render();
      status.textContent = 'Warming up the mic…';
      try {
        const response = await fetch('https://openrouter.ai/api/v1/audio/speech', {
          method: 'POST', signal: request.signal, headers: { Authorization: `Bearer ${app.apiKey}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({ model: 'x-ai/grok-voice-tts-1.0', input: answer, voice: selectedVoice, response_format: 'mp3', provider: { only: ['xai'] } }),
        });
        if (!response.ok) { const result = await response.json().catch(() => ({})); throw new Error(result.error?.message || `OpenRouter returned ${response.status}.`); }
        if (!response.headers.get('content-type')?.startsWith('audio/')) throw new Error('The speech service returned an unexpected response.');
        const blob = await response.blob(); if (!blob.size) throw new Error('The audio response was empty.');
        if (request.signal.aborted) return;
        audioUrl = URL.createObjectURL(blob); audio = new Audio(audioUrl);
        addPlaybackButton(audio, replyWords);
        try {
          if (app.activeTab === 'speak') await audio.play();
          if (!request.signal.aborted) status.textContent = app.activeTab === 'speak' ? '' : 'Press play on the reply to hear it.';
        } catch { if (!request.signal.aborted) status.textContent = 'Press play on the reply to hear it.'; }
      } catch (error) { if (!request.signal.aborted) status.textContent = `Reply received, but audio could not be created: ${error.message}`; }
    } catch (error) {
      if (!request.signal.aborted) {
        messages.pop(); draft.value = content; render(); status.textContent = `Could not get a reply: ${error.message}`;
      }
    } finally {
      busy = false; record.disabled = false; draft.disabled = false; voice.disabled = false; history.disabled = false;
      if (!saved && !request.signal.aborted) status.textContent = [status.textContent, 'This conversation could not be saved in this browser.'].filter(Boolean).join(' ');
    }
  });
  document.querySelectorAll('.tab-button').forEach(button => button.addEventListener('click', () => {
    if (button.dataset.tab !== 'speak') { stopRecording(true); stopAudio(); }
  }));
  window.addEventListener('pagehide', () => { stopRecording(true); stopAudio(); });
  return () => {
    languageVersion++;
    replyRequest?.abort();
    stopRecording(true);
    clearAudio();
    activeConversation = null;
    conversationLanguage = '';
    messages = [];
    draft.value = '';
    status.textContent = '';
    renderHistory();
    render();
  };
}
