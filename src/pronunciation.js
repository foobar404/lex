export function setupPronunciation(app) {
  const listen = document.getElementById('listen');
  const status = document.getElementById('voiceStatus');
  const clips = new Map();
  const player = new Audio();
  let request;

  function stop() {
    request?.abort();
    player.pause();
    player.removeAttribute('src');
    listen.disabled = false;
    status.textContent = '';
  }

  listen.onclick = async () => {
    stop();
    if (!app.apiKey) {
      status.textContent = 'Add your OpenRouter key in Settings to hear pronunciation.';
      return;
    }
    const input = document.getElementById('selectedWord').textContent;
    const voice = app.pronunciationVoice;
    const key = JSON.stringify([app.language, voice, input]);
    request = new AbortController();
    const { signal } = request;
    listen.disabled = true;
    try {
      if (!clips.has(key)) {
        status.textContent = 'Preparing audio…';
        const response = await fetch('https://openrouter.ai/api/v1/audio/speech', {
          method: 'POST', signal,
          headers: { Authorization: 'Bearer ' + app.apiKey, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            model: 'x-ai/grok-voice-tts-1.0', input, voice,
            response_format: 'mp3',
            provider: { only: ['xai'] },
          }),
        });
        if (!response.ok) {
          let detail = '';
          try {
            const result = await response.json();
            detail = result.error?.message || result.message || '';
          } catch { /* Use the HTTP status if the server did not return JSON. */ }
          throw new Error(detail || 'Speech request failed (' + response.status + ').');
        }
        if (!response.headers.get('content-type')?.startsWith('audio/')) {
          throw new Error('OpenRouter returned a non-audio response. Check the TTS model and voice settings.');
        }
        const clip = await response.blob();
        if (!clip.size) throw new Error('OpenRouter returned an empty audio response.');
        if (signal.aborted) return;
        if (clips.size >= 60) {
          const oldest = clips.keys().next().value;
          URL.revokeObjectURL(clips.get(oldest));
          clips.delete(oldest);
        }
        clips.set(key, URL.createObjectURL(clip));
      }
      player.src = clips.get(key);
      await player.play();
      if (!signal.aborted) status.textContent = '';
    } catch (error) {
      if (!signal.aborted) status.textContent = 'Could not play pronunciation. ' + error.message;
    } finally {
      if (!signal.aborted) listen.disabled = false;
    }
  };
  return stop;
}
