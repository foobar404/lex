const stories = {
  es: {
    flag: '🇪🇸',
    language: 'Spanish',
    level: 'A2 · BEGINNER',
    title: 'La mañana de Elena',
    subtitle: 'A quiet start in a busy city',
    paragraphs: [
      'Cada mañana, Elena camina hasta una pequeña cafetería cerca de su casa. Le gusta sentarse junto a la ventana y pedir un café con leche.',
      'Hoy, la ciudad está tranquila. Elena abre su libro y lee unas páginas. Afuera, un perro espera pacientemente a su dueño.',
      'Antes de ir al trabajo, Elena compra una manzana para el camino. Es una rutina sencilla, pero hace que su día empiece bien.',
    ],
    translations: {
      mañana: 'morning',
      camina: 'walks',
      pequeña: 'small',
      cafetería: 'coffee shop',
      cerca: 'near',
      casa: 'home',
      gusta: 'likes',
      sentarse: 'to sit',
      ventana: 'window',
      pedir: 'to order',
      tranquilo: 'quiet',
      tranquila: 'quiet',
      abre: 'opens',
      libro: 'book',
      páginas: 'pages',
      afuera: 'outside',
      perro: 'dog',
      espera: 'waits',
      pacientemente: 'patiently',
      dueño: 'owner',
      trabajo: 'work',
      compra: 'buys',
      manzana: 'apple',
      camino: 'way',
      sencilla: 'simple',
      empieza: 'starts',
      bien: 'well',
    },
  },
  fr: {
    flag: '🇫🇷',
    language: 'French',
    level: 'A2 · BEGINNER',
    title: 'Le matin de Camille',
    subtitle: 'A quiet start in a busy city',
    paragraphs: [
      'Chaque matin, Camille marche jusqu’à un petit café près de chez elle. Elle aime s’asseoir près de la fenêtre et commander un café au lait.',
      'Aujourd’hui, la ville est calme. Camille ouvre son livre et lit quelques pages. Dehors, un chien attend patiemment son maître.',
      'Avant d’aller au travail, Camille achète une pomme pour la route. C’est une routine simple, mais elle commence bien sa journée.',
    ],
    translations: {
      matin: 'morning',
      marche: 'walks',
      petit: 'small',
      café: 'coffee shop',
      près: 'near',
      aime: 'likes',
      fenêtre: 'window',
      commander: 'to order',
      'aujourd’hui': 'today',
      ville: 'city',
      calme: 'quiet',
      ouvre: 'opens',
      livre: 'book',
      pages: 'pages',
      dehors: 'outside',
      chien: 'dog',
      attend: 'waits',
      patiemment: 'patiently',
      maître: 'owner',
      travail: 'work',
      achète: 'buys',
      pomme: 'apple',
      route: 'way',
      routine: 'routine',
      simple: 'simple',
      journée: 'day',
    },
  },
  de: {
    flag: '🇩🇪',
    language: 'German',
    level: 'A2 · BEGINNER',
    title: 'Marias Morgen',
    subtitle: 'A quiet start in a busy city',
    paragraphs: [
      'Jeden Morgen geht Maria zu einem kleinen Café in der Nähe ihrer Wohnung. Sie sitzt gern am Fenster und bestellt einen Milchkaffee.',
      'Heute ist die Stadt ruhig. Maria öffnet ihr Buch und liest ein paar Seiten. Draußen wartet ein Hund geduldig auf sein Herrchen.',
      'Vor der Arbeit kauft Maria einen Apfel für unterwegs. Es ist eine einfache Routine, aber sie beginnt den Tag gut.',
    ],
    translations: {
      morgen: 'morning',
      geht: 'goes',
      kleinen: 'small',
      café: 'coffee shop',
      nähe: 'near',
      wohnung: 'apartment',
      sitzt: 'sits',
      gern: 'gladly',
      fenster: 'window',
      bestellt: 'orders',
      heute: 'today',
      stadt: 'city',
      ruhig: 'quiet',
      öffnet: 'opens',
      buch: 'book',
      liest: 'reads',
      seiten: 'pages',
      draußen: 'outside',
      hund: 'dog',
      wartet: 'waits',
      geduldig: 'patiently',
      arbeit: 'work',
      kauft: 'buys',
      apfel: 'apple',
      unterwegs: 'on the way',
      einfache: 'simple',
      routine: 'routine',
      tag: 'day',
      gut: 'well',
    },
  },
};

const languageNames = { en: 'English', es: 'Spanish', fr: 'French', de: 'German' };
const languageFlags = { en: '🇬🇧', es: '🇪🇸', fr: '🇫🇷', de: '🇩🇪' };
const STORAGE_KEY = 'luma-vocabulary-progress';
const API_KEY_STORAGE_KEY = 'lex-openrouter-api-key';
const THEME_STORAGE_KEY = 'lex-color-theme';
const app = {
  sourceLanguage: 'en',
  language: 'es',
  activeTab: 'read',
  wordFilter: 'all',
  theme: loadTheme(),
  progress: loadProgress(),
  selectedWord: '',
  selectedWordElement: null,
  apiKey: loadApiKey(),
  model: 'google/gemini-2.5-flash-lite',
};

const elements = {
  sourceLanguageSelect: document.querySelector('#sourceLanguageSelect'),
  sourceLanguageFlag: document.querySelector('#sourceLanguageFlag'),
  languageSelect: document.querySelector('#languageSelect'),
  languageFlag: document.querySelector('#languageFlag'),
  storyLevel: document.querySelector('#storyLevel'),
  storyTitle: document.querySelector('#storyTitle'),
  storySubtitle: document.querySelector('#storySubtitle'),
  storyCopy: document.querySelector('#storyCopy'),
  storageWarning: document.querySelector('#storageWarning'),
  themeToggle: document.querySelector('#themeToggle'),
  themeColorMeta: document.querySelector('meta[name="theme-color"]'),
  wordCard: document.querySelector('#wordCard'),
  selectedWord: document.querySelector('#selectedWord'),
  wordTranslation: document.querySelector('#wordTranslation'),
  translateWithAI: document.querySelector('#translateWithAI'),
  settingsDialog: document.querySelector('#settingsDialog'),
  settingsForm: document.querySelector('#settingsForm'),
  apiKey: document.querySelector('#apiKey'),
  modelInput: document.querySelector('#modelInput'),
  clearApiKey: document.querySelector('#clearApiKey'),
  settingsFeedback: document.querySelector('#settingsFeedback'),
  wordFilters: document.querySelectorAll('.word-filter'),
  wordsList: document.querySelector('#wordsList'),
};

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    return saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {};
  } catch (error) {
    console.error('Could not read saved vocabulary progress.', error);
    return {};
  }
}

function loadApiKey() {
  try {
    return localStorage.getItem(API_KEY_STORAGE_KEY) || '';
  } catch (error) {
    console.error('Could not read the saved OpenRouter API key.', error);
    return '';
  }
}

function loadTheme() {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) === 'dark' ? 'dark' : 'light';
  } catch (error) {
    console.error('Could not read the saved color theme.', error);
    return 'light';
  }
}

function applyTheme() {
  document.documentElement.dataset.theme = app.theme;
  elements.themeToggle.setAttribute('aria-pressed', String(app.theme === 'dark'));
  elements.themeColorMeta.content = app.theme === 'dark' ? '#0c1230' : '#f3f5ff';
}

function toggleTheme() {
  app.theme = app.theme === 'dark' ? 'light' : 'dark';
  applyTheme();
  try {
    localStorage.setItem(THEME_STORAGE_KEY, app.theme);
  } catch (error) {
    console.error('Could not save the color theme preference.', error);
    elements.storageWarning.textContent = 'Theme changed for this session but could not be saved in this browser.';
    elements.storageWarning.hidden = false;
  }
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(app.progress));
    elements.storageWarning.hidden = true;
  } catch (error) {
    console.error('Could not save vocabulary progress.', error);
    elements.storageWarning.textContent = 'Could not save vocabulary progress in this browser.';
    elements.storageWarning.hidden = false;
  }
}

function getLanguageProgress() {
  if (!app.progress[app.language] || typeof app.progress[app.language] !== 'object') {
    app.progress[app.language] = {};
  }
  return app.progress[app.language];
}

function getWordStatus(word) {
  return getLanguageProgress()[word.toLocaleLowerCase(app.language)] || '';
}

function setWordStatus(word, status) {
  const normalized = word.toLocaleLowerCase(app.language);
  getLanguageProgress()[normalized] = status;
  saveProgress();
  refreshWordsView();
  renderWordStatuses();
}

function refreshWordsView() {
  if (app.activeTab === 'words') renderWords();
}

function renderWords() {
  const words = Object.entries(getLanguageProgress())
    .filter(([, status]) => ['learning', 'known', 'unknown'].includes(status))
    .sort(([first], [second]) => first.localeCompare(second, app.language));
  const filteredWords = app.wordFilter === 'all'
    ? words
    : words.filter(([, status]) => status === app.wordFilter);

  elements.wordFilters.forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.wordFilter === app.wordFilter));
  });
  elements.wordsList.replaceChildren();
  if (!filteredWords.length) {
    const emptyState = document.createElement('p');
    emptyState.className = 'words-empty';
    emptyState.textContent = words.length
      ? `No ${app.wordFilter} words yet.`
      : 'No saved words yet. Open Read and tap a word to start your list.';
    elements.wordsList.append(emptyState);
    return;
  }

  filteredWords.forEach(([word, status]) => {
    const item = document.createElement('article');
    item.className = 'word-item';

    const copy = document.createElement('div');
    copy.className = 'word-item__copy';
    const title = document.createElement('h2');
    title.textContent = word;
    const translation = document.createElement('p');
    translation.textContent = app.sourceLanguage === 'en'
      ? stories[app.language].translations[word] || 'Saved from your reading'
      : `Translation to ${languageNames[app.sourceLanguage]} available in Read`;
    copy.append(title, translation);

    const statusSelect = document.createElement('select');
    statusSelect.className = 'word-item__status';
    statusSelect.setAttribute('aria-label', `Status for ${word}`);
    [
      ['learning', 'Learning'],
      ['known', 'Known'],
      ['unknown', 'Unknown'],
    ].forEach(([value, label]) => {
      const option = document.createElement('option');
      option.value = value;
      option.textContent = label;
      statusSelect.append(option);
    });
    statusSelect.value = status;
    statusSelect.addEventListener('change', () => setWordStatus(word, statusSelect.value));

    item.append(copy, statusSelect);
    elements.wordsList.append(item);
  });
}

function renderWordStatuses() {
  document.querySelectorAll('.reading-word').forEach((button) => {
    const status = getWordStatus(button.dataset.word.toLocaleLowerCase(app.language));
    button.dataset.status = status;
    button.classList.toggle('is-active', button.dataset.word.toLocaleLowerCase(app.language) === app.selectedWord);
    button.setAttribute('aria-pressed', String(button.dataset.word.toLocaleLowerCase(app.language) === app.selectedWord));
  });

  if (!app.selectedWord) return;
  const status = getWordStatus(app.selectedWord);
  document.querySelectorAll('.status-button').forEach((button) => {
    button.classList.toggle('is-selected', button.dataset.status === status);
    button.setAttribute('aria-pressed', String(button.dataset.status === status));
  });
}

function renderStory() {
  const story = stories[app.language];
  elements.languageFlag.textContent = story.flag;
  elements.storyLevel.textContent = story.level;
  elements.storyTitle.textContent = story.title;
  elements.storySubtitle.textContent = story.subtitle;
  elements.storyCopy.replaceChildren();

  story.paragraphs.forEach((paragraph) => {
    const element = document.createElement('p');
    const pieces = paragraph.split(/([\p{L}]+(?:['’-][\p{L}]+)*)/gu);
    pieces.forEach((piece) => {
      if (/^[\p{L}]+(?:['’-][\p{L}]+)*$/u.test(piece)) {
        const word = document.createElement('button');
        word.type = 'button';
        word.className = 'reading-word';
        word.textContent = piece;
        word.dataset.word = piece.toLocaleLowerCase(app.language);
        word.setAttribute('aria-label', `Translate ${piece}`);
        word.setAttribute('aria-pressed', 'false');
        word.addEventListener('click', () => selectWord(piece, word));
        element.append(word);
      } else {
        element.append(document.createTextNode(piece));
      }
    });
    elements.storyCopy.append(element);
  });

  elements.wordCard.hidden = true;
  elements.wordCard.style.removeProperty('left');
  elements.wordCard.style.removeProperty('top');
  app.selectedWord = '';
  app.selectedWordElement = null;
  renderWordStatuses();
  refreshWordsView();
}

function selectWord(word, anchor = app.selectedWordElement) {
  app.selectedWord = word.toLocaleLowerCase(app.language);
  app.selectedWordElement = anchor;
  if (!getWordStatus(app.selectedWord)) {
    getLanguageProgress()[app.selectedWord] = 'unknown';
    saveProgress();
  }

  const story = stories[app.language];
  const translation = story.translations[app.selectedWord];
  elements.selectedWord.textContent = word;
  const canUseGlossary = app.sourceLanguage === 'en' && translation;
  elements.wordTranslation.textContent = canUseGlossary
    ? translation
    : app.sourceLanguage === 'en'
      ? 'Not in this lesson’s glossary yet.'
      : `Translate into ${languageNames[app.sourceLanguage]} with AI.`;
  elements.translateWithAI.hidden = Boolean(canUseGlossary);
  updateTranslateButtonLabel();
  elements.wordCard.hidden = false;
  refreshWordsView();
  renderWordStatuses();
  positionWordCard();
}

function positionWordCard() {
  const anchor = app.selectedWordElement;
  if (!anchor || elements.wordCard.hidden || !anchor.isConnected) return;

  const margin = 12;
  const gap = 8;
  const bounds = anchor.getBoundingClientRect();
  const cardWidth = elements.wordCard.offsetWidth;
  const cardHeight = elements.wordCard.offsetHeight;
  const maxLeft = Math.max(margin, window.innerWidth - cardWidth - margin);
  const maxTop = Math.max(margin, window.innerHeight - cardHeight - margin);
  const left = Math.max(margin, Math.min(bounds.left, maxLeft));
  let top = bounds.bottom + gap;
  if (top + cardHeight > window.innerHeight - margin) {
    top = bounds.top - cardHeight - gap;
  }
  top = Math.max(margin, Math.min(top, maxTop));
  elements.wordCard.style.left = `${left}px`;
  elements.wordCard.style.top = `${top}px`;
}

function closeWordPopover(restoreFocus = false) {
  const anchor = app.selectedWordElement;
  app.selectedWord = '';
  app.selectedWordElement = null;
  elements.wordCard.hidden = true;
  elements.wordCard.style.removeProperty('left');
  elements.wordCard.style.removeProperty('top');
  renderWordStatuses();
  if (restoreFocus && anchor?.isConnected) anchor.focus({ preventScroll: true });
}

async function askOpenRouter(systemPrompt, userPrompt) {
  if (!app.apiKey) {
    throw new Error('Add your OpenRouter API key in AI settings to use this feature.');
  }
  if (!app.model.trim()) {
    throw new Error('Enter an OpenRouter model in AI settings.');
  }

  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${app.apiKey}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': window.location.origin,
      'X-Title': 'Lex Language Reader',
    },
    body: JSON.stringify({
      model: app.model,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
    }),
  });

  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.error?.message || `OpenRouter returned ${response.status}.`);
  }
  const answer = result.choices?.[0]?.message?.content;
  if (typeof answer !== 'string' || !answer.trim()) {
    throw new Error('OpenRouter returned an empty response.');
  }
  return answer.trim();
}

async function translateSelectedWord() {
  elements.translateWithAI.disabled = true;
  elements.translateWithAI.textContent = 'Translating…';
  try {
    const answer = await askOpenRouter(
      `Translate the requested word into natural ${languageNames[app.sourceLanguage]}. Give only a concise translation and, if helpful, one short meaning note.`,
      `Translate the ${stories[app.language].language} word "${app.selectedWord}" into ${languageNames[app.sourceLanguage]} in this sentence: "${getSentenceForWord(app.selectedWord)}"`,
    );
    elements.wordTranslation.textContent = answer;
  } catch (error) {
    elements.wordTranslation.textContent = error.message;
    if (!app.apiKey) elements.settingsDialog.showModal();
  } finally {
    elements.translateWithAI.disabled = false;
    updateTranslateButtonLabel();
  }
}

function updateTranslateButtonLabel() {
  elements.translateWithAI.innerHTML = `Translate to ${languageNames[app.sourceLanguage]} <span aria-hidden="true">↗</span>`;
}

function getSentenceForWord(word) {
  const paragraph = stories[app.language].paragraphs.find((text) =>
    text.toLocaleLowerCase(app.language).includes(word),
  );
  return paragraph || stories[app.language].paragraphs[0];
}

function openSettings() {
  elements.apiKey.value = '';
  elements.apiKey.placeholder = app.apiKey ? 'Key saved in this browser' : 'sk-or-…';
  elements.modelInput.value = app.model;
  elements.clearApiKey.hidden = !app.apiKey;
  elements.settingsFeedback.textContent = '';
  elements.settingsDialog.showModal();
}

function updateLanguagePair() {
  elements.sourceLanguageSelect.value = app.sourceLanguage;
  elements.languageSelect.value = app.language;
  elements.sourceLanguageFlag.textContent = languageFlags[app.sourceLanguage];
  elements.languageFlag.textContent = languageFlags[app.language];
  elements.sourceLanguageSelect.querySelectorAll('option').forEach((option) => {
    option.disabled = option.value === app.language;
  });
  elements.languageSelect.querySelectorAll('option').forEach((option) => {
    option.disabled = option.value === app.sourceLanguage;
  });
}

elements.sourceLanguageSelect.addEventListener('change', (event) => {
  app.sourceLanguage = event.target.value;
  updateLanguagePair();
  if (app.selectedWord) {
    selectWord(app.selectedWord);
  } else if (app.activeTab === 'words') {
    renderWords();
  }
});

elements.languageSelect.addEventListener('change', (event) => {
  app.language = event.target.value;
  updateLanguagePair();
  renderStory();
});

function switchTab(tab) {
  if (tab !== 'read' && !elements.wordCard.hidden) closeWordPopover();
  app.activeTab = tab;
  document.querySelectorAll('.tab-button').forEach((button) => {
    const selected = button.dataset.tab === tab;
    button.setAttribute('aria-selected', String(selected));
    button.tabIndex = selected ? 0 : -1;
    document.querySelector(`#${button.getAttribute('aria-controls')}`).hidden = !selected;
  });
  if (tab === 'words') renderWords();
}

elements.wordFilters.forEach((button) => {
  button.addEventListener('click', () => {
    app.wordFilter = button.dataset.wordFilter;
    renderWords();
  });
});

document.querySelectorAll('.tab-button').forEach((button) => {
  button.addEventListener('click', () => switchTab(button.dataset.tab));
  button.addEventListener('keydown', (event) => {
    const tabs = Array.from(document.querySelectorAll('.tab-button'));
    const currentIndex = tabs.indexOf(button);
    const direction = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (!direction) return;
    event.preventDefault();
    const nextTab = tabs[(currentIndex + direction + tabs.length) % tabs.length];
    switchTab(nextTab.dataset.tab);
    nextTab.focus();
  });
});

document.querySelectorAll('[data-switch-tab]').forEach((button) => {
  button.addEventListener('click', () => switchTab(button.dataset.switchTab));
});

document.querySelectorAll('.status-button').forEach((button) => {
  button.addEventListener('click', () => {
    if (app.selectedWord) setWordStatus(app.selectedWord, button.dataset.status);
  });
});

document.querySelector('#closeWordCard').addEventListener('click', () => {
  closeWordPopover(true);
});

document.addEventListener('pointerdown', (event) => {
  if (elements.wordCard.hidden || elements.wordCard.contains(event.target)) return;
  if (event.target instanceof Element && event.target.closest('.reading-word')) return;
  closeWordPopover();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !elements.wordCard.hidden) closeWordPopover(true);
});

window.addEventListener('resize', positionWordCard);
window.addEventListener('scroll', positionWordCard, true);

elements.translateWithAI.addEventListener('click', translateSelectedWord);

document.querySelector('#openSettings').addEventListener('click', openSettings);
elements.themeToggle.addEventListener('click', toggleTheme);

document.querySelector('#closeSettings').addEventListener('click', () => {
  elements.settingsDialog.close();
});

elements.settingsDialog.addEventListener('click', (event) => {
  if (event.target === elements.settingsDialog) elements.settingsDialog.close();
});

elements.clearApiKey.addEventListener('click', () => {
  app.apiKey = '';
  elements.apiKey.value = '';
  elements.apiKey.placeholder = 'sk-or-…';
  elements.clearApiKey.hidden = true;
  try {
    localStorage.removeItem(API_KEY_STORAGE_KEY);
    elements.settingsFeedback.textContent = 'Saved API key removed from this browser.';
  } catch (error) {
    console.error('Could not remove the saved OpenRouter API key.', error);
    elements.settingsFeedback.textContent = 'Could not remove the saved key from browser storage.';
  }
});

elements.settingsForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const key = elements.apiKey.value.trim();
  app.model = elements.modelInput.value.trim();
  if (!app.model) {
    elements.settingsFeedback.textContent = 'Enter a model name to continue.';
    return;
  }
  let saveMessage = app.apiKey
    ? 'OpenRouter is ready. The saved key remains unchanged.'
    : 'Model saved. Add a key to enable AI support.';
  if (key) {
    app.apiKey = key;
    try {
      localStorage.setItem(API_KEY_STORAGE_KEY, key);
      saveMessage = 'OpenRouter key saved in this browser.';
    } catch (error) {
      console.error('Could not save the OpenRouter API key locally.', error);
      saveMessage = 'Key is active for this tab but could not be saved locally.';
    }
    elements.clearApiKey.hidden = false;
    elements.apiKey.placeholder = 'Key saved in this browser';
  }
  elements.settingsFeedback.textContent = saveMessage;
  elements.apiKey.value = '';
});

updateLanguagePair();
applyTheme();
switchTab(app.activeTab);
renderStory();

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch((error) => {
    console.error('Could not register the Lex service worker.', error);
  });
}
