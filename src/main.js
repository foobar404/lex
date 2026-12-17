import { additionalStories, languageFlags, languageNames, languageOptions } from './languages.js';
import { createReadingMaterial, readingMaterialTypes } from './reading-materials.js';

const stories = {
  'es-ES': {
    flag: '🇪🇸',
    language: 'Spanish (Spain)',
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

Object.assign(stories, additionalStories);

const STORAGE_KEY = 'luma-vocabulary-progress';
const API_KEY_STORAGE_KEY = 'lex-openrouter-api-key';
const THEME_STORAGE_KEY = 'lex-color-theme';
const PROFICIENCY_STORAGE_KEY = 'lex-language-proficiency';
const LANGUAGE_PAIR_STORAGE_KEY = 'lex-language-pair';
const MODEL_STORAGE_KEY = 'lex-openrouter-model';
const READING_SELECTION_STORAGE_KEY = 'lex-reading-selection';
const CHAT_HISTORY_STORAGE_KEY = 'lex-chat-history';
const WORD_TRANSLATIONS_STORAGE_KEY = 'lex-word-translations';
const STUDY_STATS_STORAGE_KEY = 'lex-study-stats';
const DEFAULT_MODEL = 'google/gemini-2.5-flash-lite';
const PROFICIENCY_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const PROFICIENCY_LABELS = {
  A1: 'BEGINNER',
  A2: 'ELEMENTARY',
  B1: 'INTERMEDIATE',
  B2: 'UPPER-INTERMEDIATE',
  C1: 'ADVANCED',
  C2: 'PROFICIENT',
};
const PLACEMENT_SKILLS = [
  { name: 'Everyday listening', prompt: 'When people speak to you, what can you usually understand?', options: ['A few familiar words and very simple phrases.', 'Simple questions and clear, routine messages.', 'The main points of clear speech on familiar topics.', 'Most discussions, including the speaker’s viewpoint.', 'Long, complex speech and implied meaning.', 'Almost any spoken language, including subtle nuance.'] },
  { name: 'Reading', prompt: 'What can you comfortably read in your learning language?', options: ['Names, signs, and very short simple sentences.', 'Short everyday texts such as menus and messages.', 'Straightforward articles and stories about familiar topics.', 'Detailed articles and contemporary prose.', 'Long, complex texts, including style and tone.', 'Virtually any text, including abstract or specialized writing.'] },
  { name: 'Speaking', prompt: 'What can you do when speaking?', options: ['Introduce yourself and answer simple personal questions.', 'Handle simple routine exchanges on familiar needs.', 'Join conversations on familiar topics and describe experiences.', 'Speak fluently and explain opinions with supporting detail.', 'Express ideas fluently and adapt language to the situation.', 'Express yourself precisely and naturally in almost any situation.'] },
  { name: 'Writing', prompt: 'What can you write comfortably?', options: ['Short personal details and very simple phrases.', 'Brief notes and simple messages about everyday needs.', 'Connected text about familiar subjects or experiences.', 'Clear, detailed text explaining a position or argument.', 'Well-structured text on complex topics with controlled tone.', 'Clear, polished text with fine shades of meaning.'] },
  { name: 'Grammar and vocabulary', prompt: 'How much range do you have when choosing words and sentence forms?', options: ['A small set of memorized words and basic patterns.', 'Enough common words and patterns for predictable situations.', 'A growing range for familiar topics, with some gaps.', 'A broad range to explain, compare, and qualify ideas.', 'Flexible range for complex ideas; errors are uncommon.', 'Very broad, precise control, including idiomatic nuance.'] },
];
const PLACEMENT_STORAGE_KEY = 'lex-placement-results';
const placement = { answers: Array(PLACEMENT_SKILLS.length).fill(null), index: 0 };
const studyQuiz = { word: '', translation: '', choices: [], selected: '', loading: false, error: '', requestId: 0 };
const savedLanguagePair = loadLanguagePair();
const savedReadingSelection = loadReadingSelection();
const app = {
  sourceLanguage: savedLanguagePair.sourceLanguage,
  language: savedLanguagePair.language,
  activeTab: 'read',
  wordFilter: 'all',
  readingType: savedReadingSelection.type,
  readingCategory: savedReadingSelection.category,
  newsCountry: savedReadingSelection.newsCountry,
  theme: loadTheme(),
  proficiency: loadProficiency(),
  progress: loadProgress(),
  selectedWord: '',
  selectedWordElement: null,
  selectedSentence: '',
  apiKey: loadApiKey(),
  model: loadModel(),
  chats: loadChatHistory(),
  activeChatId: '',
  chatMessages: [],
  chatBusy: false,
  wordTranslations: loadWordTranslations(),
  studyStats: loadStudyStats(),
};
const initialChat = app.chats.find((chat) => chat.id === loadActiveChatId());
if (initialChat) {
  app.activeChatId = initialChat.id;
  app.chatMessages = initialChat.messages;
}
let currentReading = null;
let readingCardSequence = 0;
let isLoadingReading = false;

const elements = {
  sourceLanguageSelect: document.querySelector('#sourceLanguageSelect'),
  settingsSourceLanguageSelect: document.querySelector('#settingsSourceLanguageSelect'),
  sourceLanguageTrigger: document.querySelector('#sourceLanguageTrigger'),
  sourceLanguageLabel: document.querySelector('#sourceLanguageLabel'),
  sourceLanguageMenu: document.querySelector('#sourceLanguageMenu'),
  sourceLanguageFlag: document.querySelector('#sourceLanguageFlag'),
  languageSelect: document.querySelector('#languageSelect'),
  settingsTargetLanguageSelect: document.querySelector('#settingsTargetLanguageSelect'),
  languageTrigger: document.querySelector('#languageTrigger'),
  languageLabel: document.querySelector('#languageLabel'),
  languageMenu: document.querySelector('#languageMenu'),
  languageFlag: document.querySelector('#languageFlag'),
  readingFeed: document.querySelector('#readingFeed'),
  readingSentinel: document.querySelector('#readingSentinel'),
  readingStreamStatus: document.querySelector('#readingStreamStatus'),
  readingTypeButtons: document.querySelectorAll('.reading-type-button'),
  bookPromptField: document.querySelector('#bookPromptField'),
  bookPrompt: document.querySelector('#bookPrompt'),
  readingCategory: document.querySelector('#readingCategory'),
  readingCategoryLabel: document.querySelector('#readingCategoryLabel'),
  newsCountryField: document.querySelector('#newsCountryField'),
  newsCountry: document.querySelector('#newsCountry'),
  readingGeneratorFeedback: document.querySelector('#readingGeneratorFeedback'),
  storageWarning: document.querySelector('#storageWarning'),
  themeToggle: document.querySelector('#themeToggle'),
  themeColorMeta: document.querySelector('meta[name="theme-color"]'),
  wordCard: document.querySelector('#wordCard'),
  selectedWord: document.querySelector('#selectedWord'),
  wordTranslation: document.querySelector('#wordTranslation'),
  wordDefinitionRow: document.querySelector('#wordDefinitionRow'),
  wordDefinition: document.querySelector('#wordDefinition'),
  settingsDialog: document.querySelector('#settingsDialog'),
  settingsForm: document.querySelector('#settingsForm'),
  apiKey: document.querySelector('#apiKey'),
  proficiencySelect: document.querySelector('#proficiencySelect'),
  modelInput: document.querySelector('#modelInput'),
  settingsFeedback: document.querySelector('#settingsFeedback'),
  wordFilters: document.querySelectorAll('.word-filter'),
  wordsList: document.querySelector('#wordsList'),
  chatMessages: document.querySelector('#chatMessages'),
  chatForm: document.querySelector('#chatForm'),
  chatInput: document.querySelector('#chatInput'),
  chatSubmit: document.querySelector('#chatSubmit'),
  chatFeedback: document.querySelector('#chatFeedback'),
  chatLanguage: document.querySelector('#chatLanguage'),
  studyQuiz: document.querySelector('#studyQuiz'),
  studyFeedback: document.querySelector('#studyFeedback'),
  studyNext: document.querySelector('#studyNext'),
  studyStatWords: document.querySelector('#studyStatWords'),
  studyStatCorrect: document.querySelector('#studyStatCorrect'),
  studyStatWrong: document.querySelector('#studyStatWrong'),
};

for (const select of [
  elements.sourceLanguageSelect,
  elements.settingsSourceLanguageSelect,
  elements.languageSelect,
  elements.settingsTargetLanguageSelect,
]) {
  languageOptions.forEach((code) => {
    const option = document.createElement('option');
    option.value = code;
    option.textContent = languageNames[code];
    select.append(option);
  });
}

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    const progress = saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {};
    if (progress.es && typeof progress.es === 'object' && !Array.isArray(progress.es)) {
      const spainProgress = progress['es-ES'] && typeof progress['es-ES'] === 'object'
        ? progress['es-ES']
        : {};
      progress['es-ES'] = { ...progress.es, ...spainProgress };
      delete progress.es;
    }
    return progress;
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

function loadChatHistory() {
  try {
    const saved = JSON.parse(localStorage.getItem(CHAT_HISTORY_STORAGE_KEY) || '[]');
    if (!Array.isArray(saved)) return [];
    return saved.filter((chat) => chat && typeof chat.id === 'string' && Array.isArray(chat.messages))
      .map((chat) => ({
        id: chat.id,
        title: typeof chat.title === 'string' ? chat.title : 'Saved chat',
        updatedAt: Number(chat.updatedAt) || Date.now(),
        messages: chat.messages.filter((message) => message && ['user', 'assistant'].includes(message.role) && typeof message.content === 'string'),
      }));
  } catch (error) {
    console.error('Could not read saved chats.', error);
    return [];
  }
}

function loadWordTranslations() {
  try {
    const saved = JSON.parse(localStorage.getItem(WORD_TRANSLATIONS_STORAGE_KEY) || '{}');
    const legacy = JSON.parse(localStorage.getItem('lex-study-translations') || '{}');
    const savedMap = saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {};
    const legacyMap = legacy && typeof legacy === 'object' && !Array.isArray(legacy) ? legacy : {};
    return { ...legacyMap, ...savedMap };
  } catch (error) {
    console.error('Could not read saved word translations.', error);
    return {};
  }
}

function loadStudyStats() {
  try {
    const saved = JSON.parse(localStorage.getItem(STUDY_STATS_STORAGE_KEY) || '{}');
    return saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {};
  } catch (error) {
    console.error('Could not read study progress.', error);
    return {};
  }
}

function getWordTranslationKey(word, targetLanguage = app.language, sourceLanguage = app.sourceLanguage) {
  return `${targetLanguage}|${sourceLanguage}|${word.toLocaleLowerCase(targetLanguage)}`;
}

function getSavedWordTranslation(word, targetLanguage = app.language, sourceLanguage = app.sourceLanguage) {
  return app.wordTranslations[getWordTranslationKey(word, targetLanguage, sourceLanguage)] || '';
}

function saveWordTranslation(word, translation, targetLanguage = app.language, sourceLanguage = app.sourceLanguage) {
  if (!word || !translation) return;
  app.wordTranslations[getWordTranslationKey(word, targetLanguage, sourceLanguage)] = translation;
  try { localStorage.setItem(WORD_TRANSLATIONS_STORAGE_KEY, JSON.stringify(app.wordTranslations)); }
  catch (error) { console.error('Could not save the word translation.', error); }
}

function loadActiveChatId() {
  try { return localStorage.getItem(`${CHAT_HISTORY_STORAGE_KEY}-active`) || ''; }
  catch (error) { console.error('Could not read the active chat.', error); return ''; }
}

function persistChatHistory() {
  try {
    localStorage.setItem(CHAT_HISTORY_STORAGE_KEY, JSON.stringify(app.chats));
    if (app.activeChatId) localStorage.setItem(`${CHAT_HISTORY_STORAGE_KEY}-active`, app.activeChatId);
    else localStorage.removeItem(`${CHAT_HISTORY_STORAGE_KEY}-active`);
    elements.storageWarning.hidden = true;
  } catch (error) {
    console.error('Could not save chat history.', error);
    elements.storageWarning.textContent = 'Could not save chat history in this browser.';
    elements.storageWarning.hidden = false;
  }
}

function saveCurrentChat() {
  if (!app.chatMessages.length) return;
  if (!app.activeChatId) app.activeChatId = globalThis.crypto?.randomUUID?.() || `chat-${Date.now()}`;
  const firstUserMessage = app.chatMessages.find((message) => message.role === 'user')?.content || '';
  const normalizedTitle = firstUserMessage.replace(/\s+/g, ' ').trim();
  const chat = {
    id: app.activeChatId,
    title: normalizedTitle.length > 48 ? `${normalizedTitle.slice(0, 47).trimEnd()}…` : normalizedTitle || 'New chat',
    updatedAt: Date.now(),
    messages: app.chatMessages.map(({ role, content }) => ({ role, content })),
  };
  app.chats = [chat, ...app.chats.filter((item) => item.id !== chat.id)];
  persistChatHistory();
}

function showChatHistory() {
  app.activeChatId = '';
  app.chatMessages = [];
  elements.chatFeedback.textContent = '';
  closeWordPopover();
  persistChatHistory();
  renderChatMessages();
}

function loadChat(chatId) {
  const chat = app.chats.find((item) => item.id === chatId);
  if (!chat) return;
  closeWordPopover();
  app.activeChatId = chat.id;
  app.chatMessages = chat.messages.map(({ role, content }) => ({ role, content }));
  elements.chatFeedback.textContent = '';
  persistChatHistory();
  renderChatMessages();
}

function removeChat(chatId) {
  app.chats = app.chats.filter((chat) => chat.id !== chatId);
  persistChatHistory();
  renderChatMessages();
}

function loadLanguagePair() {
  try {
    const saved = JSON.parse(localStorage.getItem(LANGUAGE_PAIR_STORAGE_KEY) || 'null');
    if (
      saved
      && languageOptions.includes(saved.sourceLanguage)
      && languageOptions.includes(saved.language)
      && saved.sourceLanguage !== saved.language
    ) {
      return { sourceLanguage: saved.sourceLanguage, language: saved.language };
    }
  } catch (error) {
    console.error('Could not read the saved language selection.', error);
  }
  return { sourceLanguage: 'en', language: 'es-ES' };
}

function loadModel() {
  try {
    const saved = localStorage.getItem(MODEL_STORAGE_KEY);
    const availableModels = Array.from(document.querySelectorAll('#modelInput option'), (option) => option.value);
    return availableModels.includes(saved) ? saved : DEFAULT_MODEL;
  } catch (error) {
    console.error('Could not read the saved OpenRouter model.', error);
    return DEFAULT_MODEL;
  }
}

function loadReadingSelection() {
  try {
    const saved = JSON.parse(localStorage.getItem(READING_SELECTION_STORAGE_KEY) || 'null');
    const section = saved && readingMaterialTypes[saved.type];
    if (section && section.categories.some((category) => category.value === saved.category)) {
      return {
        type: saved.type,
        category: saved.category,
        newsCountry: readingMaterialTypes.news.countries.some((country) => country.value === saved.newsCountry)
          ? saved.newsCountry
          : 'US',
      };
    }
  } catch (error) {
    console.error('Could not read the saved reading selection.', error);
  }
  return {
    type: 'books',
    category: readingMaterialTypes.books.categories[0].value,
    newsCountry: 'US',
  };
}

function loadTheme() {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) === 'dark' ? 'dark' : 'light';
  } catch (error) {
    console.error('Could not read the saved color theme.', error);
    return 'light';
  }
}

function loadProficiency() {
  try {
    const saved = localStorage.getItem(PROFICIENCY_STORAGE_KEY);
    return PROFICIENCY_LEVELS.includes(saved) ? saved : 'A2';
  } catch (error) {
    console.error('Could not read the saved language proficiency.', error);
    return 'A2';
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
  if (app.activeTab === 'study') {
    if (studyQuiz.word && getWordStatus(studyQuiz.word) !== 'learning') void startStudyQuestion();
    else renderStudyQuiz();
  }
}

function refreshWordsView() {
  if (app.activeTab === 'words') renderWords();
}

function renderWords() {
  const words = Object.entries(getLanguageProgress())
    .filter(([, status]) => ['learning', 'known', 'unknown'].includes(status))
    .sort(([first], [second]) => first.localeCompare(second, app.language));
  const counts = {
    all: words.length,
    learning: words.filter(([, status]) => status === 'learning').length,
    known: words.filter(([, status]) => status === 'known').length,
    unknown: words.filter(([, status]) => status === 'unknown').length,
  };
  const filteredWords = app.wordFilter === 'all'
    ? words
    : words.filter(([, status]) => status === app.wordFilter);

  elements.wordFilters.forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.wordFilter === app.wordFilter));
    button.querySelector('.word-filter__count').textContent = String(counts[button.dataset.wordFilter]);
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
    translation.textContent = getSavedWordTranslation(word)
      || (app.sourceLanguage === 'en' ? stories[app.language].translations?.[word] : '')
      || 'Translation not saved yet';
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

function getLearningWords() {
  return Object.entries(getLanguageProgress())
    .filter(([, status]) => status === 'learning')
    .map(([word]) => word);
}

function getCurrentStudyStats() {
  const key = `${app.language}|${app.sourceLanguage}`;
  if (!app.studyStats[key] || typeof app.studyStats[key] !== 'object') {
    app.studyStats[key] = { studiedWords: [], correct: 0, wrong: 0 };
  }
  const stats = app.studyStats[key];
  if (!Array.isArray(stats.studiedWords)) stats.studiedWords = [];
  if (!Number.isFinite(stats.correct)) stats.correct = 0;
  if (!Number.isFinite(stats.wrong)) stats.wrong = 0;
  return stats;
}

function renderStudyStats() {
  const stats = getCurrentStudyStats();
  elements.studyStatWords.textContent = String(new Set(stats.studiedWords).size);
  elements.studyStatCorrect.textContent = String(stats.correct);
  elements.studyStatWrong.textContent = String(stats.wrong);
}

function recordStudyAnswer(word, correct) {
  const stats = getCurrentStudyStats();
  const normalized = word.toLocaleLowerCase(app.language);
  if (!stats.studiedWords.includes(normalized)) stats.studiedWords.push(normalized);
  if (correct) stats.correct += 1;
  else stats.wrong += 1;
  try { localStorage.setItem(STUDY_STATS_STORAGE_KEY, JSON.stringify(app.studyStats)); }
  catch (error) { console.error('Could not save study progress.', error); }
  renderStudyStats();
}

function renderStudyQuiz() {
  const words = getLearningWords();
  elements.studyQuiz.replaceChildren();
  elements.studyFeedback.textContent = '';
  elements.studyNext.hidden = true;

  if (words.length < 2) {
    const message = document.createElement('p');
    message.className = 'study-empty';
    message.textContent = 'Mark at least two words as Learning to start a multiple-choice quiz.';
    elements.studyQuiz.append(message);
    const wordsButton = document.createElement('button');
    wordsButton.type = 'button';
    wordsButton.className = 'button';
    wordsButton.textContent = 'View my words';
    wordsButton.addEventListener('click', () => switchTab('words'));
    elements.studyQuiz.append(wordsButton);
    return;
  }

  if (!studyQuiz.word || !words.includes(studyQuiz.word)) {
    elements.studyQuiz.replaceChildren();
    const start = document.createElement('button');
    start.type = 'button';
    start.className = 'button button--primary';
    start.textContent = 'Start practice';
    start.addEventListener('click', () => void startStudyQuestion());
    elements.studyQuiz.append(start);
    return;
  }

  if (studyQuiz.loading) {
    const loading = document.createElement('p');
    loading.className = 'study-empty';
    loading.textContent = 'Preparing your translation…';
    elements.studyQuiz.append(loading);
    return;
  }

  if (studyQuiz.error) {
    const error = document.createElement('p');
    error.className = 'study-empty';
    error.textContent = studyQuiz.error;
    elements.studyQuiz.append(error);
    elements.studyNext.textContent = 'Try again';
    elements.studyNext.hidden = false;
    return;
  }

  const prompt = document.createElement('h2');
  prompt.className = 'study-question';
  prompt.textContent = `Which word means “${studyQuiz.translation}”?`;
  elements.studyQuiz.append(prompt);
  const options = document.createElement('div');
  options.className = 'study-options';
  studyQuiz.choices.forEach((word) => {
    const choice = document.createElement('button');
    choice.type = 'button';
    choice.className = 'study-option';
    choice.textContent = word;
    choice.disabled = Boolean(studyQuiz.selected);
    if (studyQuiz.selected && word === studyQuiz.word) choice.classList.add('is-correct');
    if (studyQuiz.selected === word && word !== studyQuiz.word) choice.classList.add('is-incorrect');
    choice.addEventListener('click', () => {
      if (studyQuiz.selected) return;
      recordStudyAnswer(studyQuiz.word, word === studyQuiz.word);
      studyQuiz.selected = word;
      renderStudyQuiz();
    });
    options.append(choice);
  });
  elements.studyQuiz.append(options);
  if (studyQuiz.selected) {
    elements.studyFeedback.textContent = studyQuiz.selected === studyQuiz.word
      ? 'Correct!'
      : `Not quite. “${studyQuiz.word}” means “${studyQuiz.translation}”.`;
    elements.studyNext.textContent = 'Next question';
    elements.studyNext.hidden = false;
  }
}

async function startStudyQuestion() {
  const words = getLearningWords();
  if (words.length < 2) {
    studyQuiz.word = '';
    renderStudyQuiz();
    return;
  }
  const previousWord = studyQuiz.word;
  const candidates = words.filter((word) => word !== previousWord);
  studyQuiz.word = candidates[Math.floor(Math.random() * candidates.length)];
  studyQuiz.translation = '';
  studyQuiz.selected = '';
  studyQuiz.error = '';
  studyQuiz.loading = true;
  studyQuiz.requestId += 1;
  const requestId = studyQuiz.requestId;
  const language = app.language;
  const sourceLanguage = app.sourceLanguage;
  const distractors = words.filter((word) => word !== studyQuiz.word)
    .sort(() => Math.random() - 0.5).slice(0, 3);
  studyQuiz.choices = [studyQuiz.word, ...distractors].sort(() => Math.random() - 0.5);
  renderStudyQuiz();

  try {
    let translation = getSavedWordTranslation(studyQuiz.word, language, sourceLanguage);
    if (!translation && sourceLanguage === 'en') {
      translation = stories[language].translations?.[studyQuiz.word];
    }
    if (!translation) {
      const answer = await askOpenRouter(
        `Translate one ${languageNames[language]} vocabulary word into ${languageNames[sourceLanguage]}. Return only the translation, with no quotes or explanation.`,
        `Word: ${studyQuiz.word}`,
      );
      translation = answer.trim().replace(/^['“\"]|['”\"]$/g, '');
      if (!translation) throw new Error('The translation was empty. Try again.');
    }
    if (requestId !== studyQuiz.requestId || app.language !== language || app.sourceLanguage !== sourceLanguage) return;
    saveWordTranslation(studyQuiz.word, translation, language, sourceLanguage);
    studyQuiz.translation = translation;
    studyQuiz.loading = false;
    renderStudyQuiz();
  } catch (error) {
    if (requestId !== studyQuiz.requestId) return;
    studyQuiz.error = error.message;
    studyQuiz.loading = false;
    renderStudyQuiz();
    if (!app.apiKey && !elements.settingsDialog.open) openSettings();
  }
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

function renderStory(story = stories[app.language], label = 'TODAY’S STORY') {
  currentReading = story;
  readingCardSequence += 1;
  const card = document.createElement('section');
  card.className = 'reading-card';
  card.setAttribute('aria-labelledby', `readingTitle${readingCardSequence}`);

  const top = document.createElement('div');
  top.className = 'reading-card__top';
  const lesson = document.createElement('div');
  lesson.className = 'lesson-label';
  const lessonIcon = document.createElement('span');
  lessonIcon.className = 'lesson-label__icon';
  lessonIcon.setAttribute('aria-hidden', 'true');
  lessonIcon.textContent = '▤';
  const lessonName = document.createElement('span');
  lessonName.textContent = label;
  lesson.append(lessonIcon, lessonName);
  const level = document.createElement('span');
  level.className = 'level-pill';
  level.textContent = story.level;
  const cardActions = document.createElement('div');
  cardActions.className = 'reading-card__actions';
  const closeCard = document.createElement('button');
  closeCard.type = 'button';
  closeCard.className = 'icon-button icon-button--close reading-card__close';
  closeCard.setAttribute('aria-label', `Close reading: ${story.title}`);
  closeCard.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  closeCard.addEventListener('click', () => {
    if (app.selectedWordElement && card.contains(app.selectedWordElement)) closeWordPopover();
    card.remove();
    if (currentReading === story) {
      currentReading = elements.readingFeed.querySelector('.reading-card:last-of-type')?.readingStory || null;
    }
  });
  cardActions.append(level, closeCard);
  top.append(lesson, cardActions);

  const heading = document.createElement('div');
  heading.className = 'story-heading';
  const headingCopy = document.createElement('div');
  const title = document.createElement('h2');
  title.id = `readingTitle${readingCardSequence}`;
  title.textContent = story.title;
  const subtitle = document.createElement('p');
  subtitle.textContent = story.subtitle;
  headingCopy.append(title, subtitle);
  const readingTime = document.createElement('span');
  readingTime.className = 'reading-time';
  readingTime.textContent = story.readingTime || '3 min';
  heading.append(headingCopy, readingTime);

  const divider = document.createElement('div');
  divider.className = 'story-divider';
  const copy = document.createElement('article');
  copy.className = 'story-copy';
  copy.lang = app.language;
  copy.setAttribute('aria-label', 'Reading passage');
  story.paragraphs.forEach((paragraph) => {
    const element = document.createElement('p');
    element.dir = 'auto';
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
        word.addEventListener('click', () => selectWord(piece, word, paragraph));
        element.append(word);
      } else {
        element.append(document.createTextNode(piece));
      }
    });
    copy.append(element);
  });
  card.append(top, heading, divider, copy);

  const sources = Array.isArray(story.sources) ? story.sources : [];
  if (sources.length) {
    const sourceBlock = document.createElement('div');
    sourceBlock.className = 'reading-sources';
    const sourceTitle = document.createElement('p');
    sourceTitle.textContent = 'Sources';
    const list = document.createElement('ul');
    sources.forEach((source) => {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = source.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = source.title || new URL(source.url).hostname;
      item.append(link);
      list.append(item);
    });
    sourceBlock.append(sourceTitle, list);
    card.append(sourceBlock);
  }

  elements.readingFeed.append(card);
  card.readingStory = story;
  renderWordStatuses();
  refreshWordsView();
}

function resetReadingFeed() {
  closeWordPopover();
  elements.readingFeed.replaceChildren();
  elements.readingStreamStatus.hidden = true;
  currentReading = null;
  renderStory();
}

function populateReadingSelect(select, options, value) {
  select.replaceChildren();
  options.forEach(({ value: optionValue, label }) => {
    const option = document.createElement('option');
    option.value = optionValue;
    option.textContent = label;
    select.append(option);
  });
  select.value = value;
}

function updateReadingCategories() {
  const section = readingMaterialTypes[app.readingType];
  elements.bookPromptField.hidden = app.readingType !== 'books';
  elements.newsCountryField.hidden = app.readingType !== 'news';
  elements.readingCategoryLabel.textContent = app.readingType === 'books' ? 'Genre' : 'Topic';
  elements.readingCategory.replaceChildren();
  section.categories.forEach(({ value, label }) => {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = label;
    elements.readingCategory.append(option);
  });
  elements.readingCategory.value = app.readingCategory;
  populateReadingSelect(elements.newsCountry, readingMaterialTypes.news.countries, app.newsCountry);
  elements.readingTypeButtons.forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.readingType === app.readingType));
  });
}

function saveReadingSelection() {
  try {
    localStorage.setItem(
      READING_SELECTION_STORAGE_KEY,
      JSON.stringify({
        type: app.readingType,
        category: app.readingCategory,
        newsCountry: app.newsCountry,
      }),
    );
  } catch (error) {
    console.error('Could not save the reading selection.', error);
    elements.storageWarning.textContent = 'Reading selection changed for this session but could not be saved in this browser.';
    elements.storageWarning.hidden = false;
  }
}

async function createReading({ automatic = false } = {}) {
  if (isLoadingReading) return;
  isLoadingReading = true;
  let resourceAdded = false;
  let selectionChanged = false;
  const type = app.readingType;
  const category = app.readingCategory;
  const targetLanguage = app.language;
  const proficiency = app.proficiency;
  const storyIdea = type === 'books' ? elements.bookPrompt.value.trim() : '';
  const newsCountry = app.newsCountry;
  const isCurrentSelection = () => (
    app.readingType === type
    && app.readingCategory === category
    && app.language === targetLanguage
    && app.proficiency === proficiency
    && (type !== 'books' || elements.bookPrompt.value.trim() === storyIdea)
    && (type !== 'news' || app.newsCountry === newsCountry)
  );

  if (automatic) {
    elements.readingStreamStatus.hidden = false;
    elements.readingStreamStatus.textContent = 'Loading the next reading…';
  } else {
    elements.readingStreamStatus.hidden = true;
    elements.readingGeneratorFeedback.hidden = false;
    elements.readingGeneratorFeedback.textContent = 'Creating reading…';
  }
  elements.readingTypeButtons.forEach((button) => {
    button.disabled = true;
  });
  elements.bookPrompt.disabled = true;
  elements.readingCategory.disabled = true;
  elements.newsCountry.disabled = true;

  try {
    const material = await createReadingMaterial({
      ask: (systemPrompt, userPrompt, searchOptions) => (
        askOpenRouter(systemPrompt, userPrompt, [], searchOptions)
      ),
      type,
      category,
      storyIdea,
      country: newsCountry,
      platform: 'x',
      language: languageNames[targetLanguage],
      proficiency,
    });
    if (!isCurrentSelection()) {
      selectionChanged = automatic;
      if (automatic) {
        elements.readingStreamStatus.textContent = 'Your reading settings changed. Scroll to load the next resource.';
      } else {
        elements.readingGeneratorFeedback.textContent = 'Your reading settings changed. Create the reading again.';
      }
      return;
    }

    const wordCount = material.paragraphs.join(' ').trim().split(/\s+/).length;
    renderStory({
      ...material,
      flag: languageFlags[targetLanguage],
      level: `${proficiency} · ${PROFICIENCY_LABELS[proficiency]}`,
      readingTime: `◷ ${Math.max(1, Math.ceil(wordCount / 180))} min`,
    }, readingMaterialTypes[type].badge);
    resourceAdded = true;
    if (automatic) {
      elements.readingStreamStatus.hidden = true;
    } else {
      elements.readingGeneratorFeedback.textContent = 'Reading added. Select any word to translate and define it.';
    }
  } catch (error) {
    if (automatic) {
      elements.readingStreamStatus.hidden = false;
      elements.readingStreamStatus.textContent = `Could not load the next reading. ${error.message}`;
    }
    if (isCurrentSelection()) {
      if (!automatic) {
        elements.readingGeneratorFeedback.textContent = error.message;
      }
      if (!automatic && !app.apiKey && !elements.settingsDialog.open) elements.settingsDialog.showModal();
    }
  } finally {
    isLoadingReading = false;
    elements.readingTypeButtons.forEach((button) => {
      button.disabled = false;
    });
    elements.bookPrompt.disabled = false;
    elements.readingCategory.disabled = false;
    elements.newsCountry.disabled = false;
    if (elements.readingGeneratorFeedback.textContent === 'Creating reading…') {
      elements.readingGeneratorFeedback.textContent = 'Your reading settings changed. Create the reading again.';
    }
    if (resourceAdded || selectionChanged) {
      requestAnimationFrame(() => {
        if (app.activeTab === 'read' && elements.readingSentinel.getBoundingClientRect().top < window.innerHeight + 280) {
          maybeLoadMoreReading();
        }
      });
    }
  }
}

function maybeLoadMoreReading() {
  if (app.activeTab !== 'read' || isLoadingReading) return;
  if (!app.apiKey) {
    elements.readingStreamStatus.hidden = false;
    elements.readingStreamStatus.textContent = 'Add your OpenRouter API key in Settings to keep loading readings.';
    return;
  }
  void createReading({ automatic: true });
}

function continueReadingIfNearEnd() {
  if (elements.readingSentinel.getBoundingClientRect().top < window.innerHeight + 280) {
    maybeLoadMoreReading();
  }
}

function observeReadingProgress() {
  const observer = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) maybeLoadMoreReading();
  }, { rootMargin: '0px 0px 280px 0px' });
  observer.observe(elements.readingSentinel);
}

function selectWord(word, anchor = app.selectedWordElement, sentence = '') {
  app.selectedWord = word.toLocaleLowerCase(app.language);
  app.selectedWordElement = anchor;
  app.selectedSentence = sentence || getSentenceForWord(word);
  if (!getWordStatus(app.selectedWord)) {
    getLanguageProgress()[app.selectedWord] = 'unknown';
    saveProgress();
  }

  elements.selectedWord.textContent = word;
  elements.wordTranslation.textContent = 'Translating…';
  elements.wordDefinition.textContent = 'Generating definition…';
  elements.wordDefinitionRow.hidden = false;
  elements.wordCard.hidden = false;
  refreshWordsView();
  renderWordStatuses();
  positionWordCard();
  void translateSelectedWord();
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
  app.selectedSentence = '';
  elements.wordCard.hidden = true;
  elements.wordCard.style.removeProperty('left');
  elements.wordCard.style.removeProperty('top');
  renderWordStatuses();
  if (restoreFocus && anchor?.isConnected) anchor.focus({ preventScroll: true });
}

async function askOpenRouter(systemPrompt, userPrompt, conversation = [], searchOptions = {}) {
  if (!app.apiKey) {
    throw new Error('Add your OpenRouter API key in AI settings to use this feature.');
  }
  if (!app.model.trim()) {
    throw new Error('Enter an OpenRouter model in AI settings.');
  }

  const requestBody = {
    model: app.model,
    messages: [
      { role: 'system', content: systemPrompt },
      ...conversation,
      ...(userPrompt ? [{ role: 'user', content: userPrompt }] : []),
    ],
  };
  if (searchOptions.webSearch) {
    requestBody.tools = [{
      type: 'openrouter:web_search',
      parameters: {
        engine: 'exa',
        max_results: 8,
        max_total_results: 12,
        max_uses: 2,
        ...(searchOptions.includeDomains ? { allowed_domains: searchOptions.includeDomains } : {}),
      },
    }];
  }

  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${app.apiKey}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': window.location.origin,
      'X-Title': 'Lex Language Reader',
    },
    body: JSON.stringify(requestBody),
  });

  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.error?.message || `OpenRouter returned ${response.status}.`);
  }
  const message = result.choices?.[0]?.message;
  const answer = typeof message?.content === 'string'
    ? message.content
    : Array.isArray(message?.content)
      ? message.content.map((part) => typeof part?.text === 'string' ? part.text : '').join('')
      : '';
  if (typeof answer !== 'string' || !answer.trim()) {
    throw new Error('OpenRouter returned an empty response.');
  }
  if (searchOptions.webSearch) {
    const sources = [];
    const sourceUrls = new Set();
    const annotations = [
      ...(Array.isArray(message.annotations) ? message.annotations : []),
      ...(Array.isArray(message.citations) ? message.citations : []),
    ];
    annotations.forEach((annotation) => {
      const citation = annotation.url_citation || annotation;
      const rawUrl = citation.url || citation.href;
      if (typeof rawUrl !== 'string') return;
      try {
        const url = new URL(rawUrl);
        if (url.protocol !== 'https:' || sourceUrls.has(url.href)) return;
        sourceUrls.add(url.href);
        sources.push({
          title: typeof citation.title === 'string' ? citation.title : '',
          url: url.href,
        });
      } catch {
        return;
      }
    });
    return { answer: answer.trim(), sources };
  }
  return answer.trim();
}

function renderChatMessages() {
  elements.chatMessages.replaceChildren();
  if (!app.chatMessages.length) {
    const emptyState = document.createElement('div');
    emptyState.className = 'chat-empty-state';
    if (app.chats.length) {
      const history = document.createElement('section');
      history.className = 'chat-history-list';
      const list = document.createElement('ul');
      app.chats.forEach((chat) => {
        const row = document.createElement('li');
        const open = document.createElement('button');
        open.type = 'button';
        open.className = 'chat-history-title';
        open.textContent = chat.title;
        open.addEventListener('click', () => loadChat(chat.id));
        const remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'chat-history-remove';
        remove.textContent = '×';
        remove.setAttribute('aria-label', `Remove ${chat.title}`);
        remove.addEventListener('click', () => removeChat(chat.id));
        row.append(open, remove);
        list.append(row);
      });
      history.append(list);
      emptyState.append(history);
    }
    elements.chatMessages.append(emptyState);
    return;
  }

  const backToHistory = document.createElement('button');
  backToHistory.type = 'button';
  backToHistory.className = 'chat-back-to-history';
  backToHistory.textContent = '‹ Saved chats';
  backToHistory.disabled = app.chatBusy;
  backToHistory.addEventListener('click', showChatHistory);
  elements.chatMessages.append(backToHistory);

  app.chatMessages.forEach(({ role, content }) => {
    const message = document.createElement('article');
    message.className = `chat-message chat-message--${role}`;

    const label = document.createElement('span');
    label.className = 'chat-message__label';
    label.textContent = role === 'user' ? 'You' : 'Lex';

    const text = document.createElement('p');
    text.className = 'chat-message__text';
    text.lang = app.language;
    text.dir = 'auto';
    const pieces = content.split(/([\p{L}]+(?:['’-][\p{L}]+)*)/gu);
    pieces.forEach((piece) => {
      if (/^[\p{L}]+(?:['’-][\p{L}]+)*$/u.test(piece)) {
        const word = document.createElement('button');
        word.type = 'button';
        word.className = 'reading-word';
        word.textContent = piece;
        word.dataset.word = piece.toLocaleLowerCase(app.language);
        word.setAttribute('aria-label', `Translate ${piece}`);
        word.setAttribute('aria-pressed', 'false');
        word.addEventListener('click', () => selectWord(piece, word, content));
        text.append(word);
      } else {
        text.append(document.createTextNode(piece));
      }
    });
    message.append(label, text);
    elements.chatMessages.append(message);
  });
  elements.chatMessages.scrollTop = elements.chatMessages.scrollHeight;
}

async function sendChatMessage(event) {
  event.preventDefault();
  const content = elements.chatInput.value.trim();
  if (!content || elements.chatSubmit.disabled) return;
  if (!app.apiKey) {
    elements.chatFeedback.textContent = 'Add your OpenRouter API key in AI settings to start chatting.';
    openSettings();
    return;
  }

  app.chatMessages.push({ role: 'user', content });
  app.chatBusy = true;
  saveCurrentChat();
  renderChatMessages();
  elements.chatInput.value = '';
  elements.chatInput.disabled = true;
  elements.chatSubmit.disabled = true;
  elements.chatFeedback.textContent = 'Lex is thinking…';

  try {
    const language = stories[app.language].language;
    const systemPrompt = `You are Lex, a warm, curious conversation partner. The learner is practicing ${language}, and their other language is ${languageNames[app.sourceLanguage]}. Have a natural, everyday conversation in ${language}. Always reply in ${language}, even if the learner writes in another language, unless they explicitly ask you to switch languages or translate something. Follow what the learner says and respond to their meaning, tone, and interests as a real person would. Use common, natural expressions and vocabulary appropriate to a CEFR ${app.proficiency} learner, without making the conversation feel simplified or scripted. Do not teach, explain grammar, translate, praise language ability, or correct mistakes unless the learner asks. If they make a mistake, understand them and keep the conversation flowing without calling it out. Keep replies concise and conversational, and ask a natural follow-up only when it fits.`;
    const answer = await askOpenRouter(systemPrompt, '', app.chatMessages);
    app.chatMessages.push({ role: 'assistant', content: answer });
    saveCurrentChat();
    renderChatMessages();
    elements.chatFeedback.textContent = '';
  } catch (error) {
    elements.chatFeedback.textContent = error.message;
  } finally {
    app.chatBusy = false;
    elements.chatInput.disabled = false;
    elements.chatSubmit.disabled = false;
    renderChatMessages();
    elements.chatInput.focus();
  }
}

async function translateSelectedWord() {
  const selectedWord = app.selectedWord;
  const sourceLanguage = app.sourceLanguage;
  const targetLanguage = app.language;
  const proficiency = app.proficiency;
  try {
    const answer = await askOpenRouter(
      `For a CEFR ${proficiency} learner, provide a concise translation and a one-sentence definition in ${languageNames[sourceLanguage]}, using language appropriate to this level. Return exactly two lines: "Translation: ..." and "Definition: ...".`,
      `Translate and define the ${stories[targetLanguage].language} word "${selectedWord}" in this context: "${app.selectedSentence || getSentenceForWord(selectedWord)}"`,
    );
    const lines = answer.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
    const translation = lines.find((line) => /^Translation:/i.test(line));
    const definition = lines.find((line) => /^Definition:/i.test(line));
    if (!translation || !definition) {
      throw new Error('AI response did not include both a translation and definition. Please try again.');
    }
    if (
      app.selectedWord !== selectedWord
      || app.sourceLanguage !== sourceLanguage
      || app.language !== targetLanguage
      || app.proficiency !== proficiency
    ) return;
    const savedTranslation = translation.replace(/^Translation:\s*/i, '');
    saveWordTranslation(selectedWord, savedTranslation, targetLanguage, sourceLanguage);
    elements.wordTranslation.textContent = savedTranslation;
    elements.wordDefinition.textContent = definition.replace(/^Definition:\s*/i, '');
    elements.wordDefinitionRow.hidden = false;
    refreshWordsView();
  } catch (error) {
    if (
      app.selectedWord === selectedWord
      && app.sourceLanguage === sourceLanguage
      && app.language === targetLanguage
      && app.proficiency === proficiency
    ) {
      elements.wordTranslation.textContent = error.message;
      elements.wordDefinitionRow.hidden = true;
      if (!app.apiKey && !elements.settingsDialog.open) elements.settingsDialog.showModal();
    }
  }
}

function getSentenceForWord(word) {
  const paragraphs = currentReading ? currentReading.paragraphs : stories[app.language].paragraphs;
  const paragraph = paragraphs.find((text) =>
    text.toLocaleLowerCase(app.language).includes(word),
  );
  return paragraph || paragraphs[0];
}

function openSettings() {
  elements.apiKey.value = app.apiKey;
  elements.apiKey.placeholder = app.apiKey ? 'Key saved in this browser' : 'sk-or-…';
  elements.proficiencySelect.value = app.proficiency;
  elements.modelInput.value = app.model;
  elements.settingsFeedback.textContent = '';
  elements.settingsDialog.showModal();
}

const flagArtwork = {
  en: '<rect width="60" height="40" fill="#23416b"/><path d="M0 0 60 40M60 0 0 40" stroke="white" stroke-width="10"/><path d="M0 0 60 40M60 0 0 40" stroke="#c83b4b" stroke-width="4"/><path d="M30 0v40M0 20h60" stroke="white" stroke-width="14"/><path d="M30 0v40M0 20h60" stroke="#c83b4b" stroke-width="7"/>',
  zh: '<rect width="60" height="40" fill="#de2910"/><path d="m14 6 2.1 6.2 6.5.1-5.2 3.8 1.9 6.2-5.3-3.7-5.3 3.7 1.9-6.2-5.2-3.8 6.5-.1z" fill="#ffde00"/>',
  hi: '<rect width="60" height="13.34" fill="#ff9933"/><rect y="13.33" width="60" height="13.34" fill="white"/><rect y="26.66" width="60" height="13.34" fill="#138808"/><circle cx="30" cy="20" r="5.2" fill="none" stroke="#000080" stroke-width="1.4"/><circle cx="30" cy="20" r="1.2" fill="#000080"/>',
  'es-ES': '<rect width="60" height="40" fill="#aa151b"/><rect y="10" width="60" height="20" fill="#f1bf00"/>',
  'es-MX': '<rect width="20" height="40" fill="#006847"/><rect x="20" width="20" height="40" fill="white"/><rect x="40" width="20" height="40" fill="#ce1126"/><circle cx="30" cy="20" r="3" fill="#856b3d"/>',
  ar: '<rect width="60" height="40" fill="#006c35"/><path d="M12 27h36" stroke="white" stroke-width="2.4"/><path d="M13 25h34" stroke="white" stroke-width="1"/>',
  fr: '<rect width="20" height="40" fill="#0055a4"/><rect x="20" width="20" height="40" fill="white"/><rect x="40" width="20" height="40" fill="#ef4135"/>',
  bn: '<rect width="60" height="40" fill="#006a4e"/><circle cx="27" cy="20" r="10" fill="#f42a41"/>',
  'pt-BR': '<rect width="60" height="40" fill="#009b3a"/><path d="m30 4 25 16-25 16L5 20z" fill="#ffdf00"/><circle cx="30" cy="20" r="9" fill="#002776"/>',
  ru: '<rect width="60" height="13.34" fill="white"/><rect y="13.33" width="60" height="13.34" fill="#0039a6"/><rect y="26.66" width="60" height="13.34" fill="#d52b1e"/>',
  id: '<rect width="60" height="20" fill="#ce1126"/><rect y="20" width="60" height="20" fill="white"/>',
  de: '<rect width="60" height="13.34" fill="#111"/><rect y="13.33" width="60" height="13.34" fill="#d00"/><rect y="26.66" width="60" height="13.34" fill="#ffce00"/>',
};

function renderLanguageFlag(element, languageCode) {
  const flag = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  flag.setAttribute('viewBox', '0 0 60 40');
  flag.setAttribute('aria-hidden', 'true');
  flag.innerHTML = flagArtwork[languageCode] || flagArtwork.en;
  element.replaceChildren(flag);
}

function renderLanguageMenu(menu, select) {
  const selectedCode = select.value;
  const disabledCode = select === elements.sourceLanguageSelect ? app.language : app.sourceLanguage;
  menu.replaceChildren();
  languageOptions.forEach((code) => {
    const option = document.createElement('button');
    option.type = 'button';
    option.className = 'language-menu__option';
    option.setAttribute('role', 'option');
    option.setAttribute('aria-selected', String(code === selectedCode));
    option.disabled = code === disabledCode;
    const flag = document.createElement('span');
    flag.className = 'language-menu__flag';
    flag.setAttribute('aria-hidden', 'true');
    renderLanguageFlag(flag, code);
    const label = document.createElement('span');
    label.className = 'language-menu__name';
    label.textContent = languageNames[code];
    const check = document.createElement('span');
    check.className = 'language-menu__check';
    check.setAttribute('aria-hidden', 'true');
    check.textContent = code === selectedCode ? '✓' : '';
    option.append(flag, label, check);
    option.addEventListener('click', () => {
      select.value = code;
      select.dispatchEvent(new Event('change', { bubbles: true }));
      closeLanguageMenus();
    });
    menu.append(option);
  });
}

function closeLanguageMenus() {
  [
    [elements.sourceLanguageTrigger, elements.sourceLanguageMenu],
    [elements.languageTrigger, elements.languageMenu],
  ].forEach(([trigger, menu]) => {
    trigger.setAttribute('aria-expanded', 'false');
    menu.hidden = true;
  });
}

function openLanguageMenu(trigger, menu) {
  closeLanguageMenus();
  trigger.setAttribute('aria-expanded', 'true');
  menu.hidden = false;
  menu.querySelector('[aria-selected="true"]:not(:disabled)')?.focus();
}

function setupLanguageMenu(trigger, menu, select) {
  trigger.setAttribute('aria-controls', menu.id);
  trigger.addEventListener('click', () => {
    if (menu.hidden) openLanguageMenu(trigger, menu);
    else closeLanguageMenus();
  });
  menu.addEventListener('keydown', (event) => {
    const options = Array.from(menu.querySelectorAll('[role="option"]:not(:disabled)'));
    const currentIndex = options.indexOf(document.activeElement);
    if (event.key === 'Escape') {
      event.preventDefault();
      closeLanguageMenus();
      trigger.focus();
      return;
    }
    const direction = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0;
    if (direction) {
      event.preventDefault();
      const nextIndex = currentIndex < 0
        ? (direction > 0 ? 0 : options.length - 1)
        : (currentIndex + direction + options.length) % options.length;
      options[nextIndex]?.focus();
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      (event.key === 'Home' ? options[0] : options[options.length - 1])?.focus();
    } else if (event.key === 'Tab') {
      closeLanguageMenus();
    }
  });
}

function updateLanguagePair() {
  for (const select of [elements.sourceLanguageSelect, elements.settingsSourceLanguageSelect]) {
    select.value = app.sourceLanguage;
    select.querySelectorAll('option').forEach((option) => {
      option.disabled = option.value === app.language;
    });
  }
  for (const select of [elements.languageSelect, elements.settingsTargetLanguageSelect]) {
    select.value = app.language;
    select.querySelectorAll('option').forEach((option) => {
      option.disabled = option.value === app.sourceLanguage;
    });
  }
  renderLanguageFlag(elements.sourceLanguageFlag, app.sourceLanguage);
  renderLanguageFlag(elements.languageFlag, app.language);
  elements.chatLanguage.textContent = languageNames[app.language];
  elements.sourceLanguageLabel.textContent = languageNames[app.sourceLanguage];
  elements.languageLabel.textContent = languageNames[app.language];
  renderLanguageMenu(elements.sourceLanguageMenu, elements.sourceLanguageSelect);
  renderLanguageMenu(elements.languageMenu, elements.languageSelect);
}

function saveLanguagePair() {
  try {
    localStorage.setItem(
      LANGUAGE_PAIR_STORAGE_KEY,
      JSON.stringify({ sourceLanguage: app.sourceLanguage, language: app.language }),
    );
  } catch (error) {
    console.error('Could not save the selected languages.', error);
    elements.storageWarning.textContent = 'Language selection changed for this session but could not be saved in this browser.';
    elements.storageWarning.hidden = false;
  }
}

for (const select of [elements.sourceLanguageSelect, elements.settingsSourceLanguageSelect]) {
  select.addEventListener('change', (event) => {
    app.sourceLanguage = event.target.value;
    updateLanguagePair();
    saveLanguagePair();
    if (app.selectedWord) {
      selectWord(app.selectedWord);
    } else if (app.activeTab === 'words') {
      renderWords();
    }
    if (app.activeTab === 'study') {
      studyQuiz.word = '';
      void startStudyQuestion();
    }
  });
}

for (const select of [elements.languageSelect, elements.settingsTargetLanguageSelect]) {
  select.addEventListener('change', (event) => {
    app.language = event.target.value;
    updateLanguagePair();
    saveLanguagePair();
    elements.readingGeneratorFeedback.hidden = true;
    elements.readingGeneratorFeedback.textContent = '';
    resetReadingFeed();
    if (app.activeTab === 'study') {
      studyQuiz.word = '';
      void startStudyQuestion();
    }
  });
}

elements.readingTypeButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const section = readingMaterialTypes[button.dataset.readingType];
    if (!section) return;
    app.readingType = button.dataset.readingType;
    app.readingCategory = section.categories[0].value;
    updateReadingCategories();
    saveReadingSelection();
    elements.readingGeneratorFeedback.hidden = true;
    elements.readingGeneratorFeedback.textContent = '';
    continueReadingIfNearEnd();
  });
});

elements.readingCategory.addEventListener('change', () => {
  app.readingCategory = elements.readingCategory.value;
  saveReadingSelection();
  elements.readingGeneratorFeedback.hidden = true;
  elements.readingGeneratorFeedback.textContent = '';
  continueReadingIfNearEnd();
});

elements.newsCountry.addEventListener('change', () => {
  app.newsCountry = elements.newsCountry.value;
  saveReadingSelection();
  elements.readingGeneratorFeedback.hidden = true;
  elements.readingGeneratorFeedback.textContent = '';
  continueReadingIfNearEnd();
});

elements.bookPrompt.addEventListener('change', continueReadingIfNearEnd);

function switchTab(tab) {
  if (!['read', 'chat'].includes(tab) && !elements.wordCard.hidden) closeWordPopover();
  app.activeTab = tab;
  document.querySelectorAll('.tab-button').forEach((button) => {
    const selected = button.dataset.tab === tab;
    button.setAttribute('aria-selected', String(selected));
    button.tabIndex = selected ? 0 : -1;
    document.querySelector(`#${button.getAttribute('aria-controls')}`).hidden = !selected;
  });
  if (tab === 'words') renderWords();
  if (tab === 'chat') renderChatMessages();
  if (tab === 'test') renderPlacementQuestion();
  if (tab === 'study') {
    renderStudyStats();
    if (!studyQuiz.word) void startStudyQuestion();
    else renderStudyQuiz();
  }
}

function renderPlacementQuestion() {
  const skill = PLACEMENT_SKILLS[placement.index];
  document.querySelector('#placementQuiz').hidden = false;
  document.querySelector('#placementResult').hidden = true;
  document.querySelector('#placementProgress').textContent = `Question ${placement.index + 1} of ${PLACEMENT_SKILLS.length}`;
  document.querySelector('#placementQuestion').textContent = skill.prompt;
  const choices = document.querySelector('#placementChoices');
  choices.replaceChildren();
  skill.options.forEach((label, score) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'placement-choice';
    button.textContent = `${PROFICIENCY_LEVELS[score]} · ${label}`;
    button.setAttribute('aria-pressed', String(placement.answers[placement.index] === score));
    button.addEventListener('click', () => {
      placement.answers[placement.index] = score;
      renderPlacementQuestion();
    });
    choices.append(button);
  });
  document.querySelector('#placementBack').hidden = placement.index === 0;
  const next = document.querySelector('#placementNext');
  next.disabled = placement.answers[placement.index] === null;
  next.textContent = placement.index === PLACEMENT_SKILLS.length - 1 ? 'See my result' : 'Next';
}

function showPlacementResult() {
  const scores = placement.answers;
  const average = scores.reduce((sum, score) => sum + score, 0) / scores.length;
  const levelIndex = Math.round(average);
  const level = PROFICIENCY_LEVELS[levelIndex];
  const gaps = PLACEMENT_SKILLS.map((skill, index) => ({ name: skill.name, score: scores[index] }))
    .filter((item) => item.score < levelIndex - 0.5);
  try { localStorage.setItem(PLACEMENT_STORAGE_KEY, JSON.stringify({ language: app.language, level, scores, gaps: gaps.map((item) => item.name) })); } catch (error) { console.error('Could not save placement results.', error); }
  const result = document.querySelector('#placementResult');
  result.replaceChildren();
  const eyebrow = document.createElement('p'); eyebrow.className = 'eyebrow'; eyebrow.textContent = 'YOUR STARTING ESTIMATE'; result.append(eyebrow);
  const heading = document.createElement('h2'); heading.textContent = `${level} · ${PROFICIENCY_LABELS[level]}`; result.append(heading);
  const description = document.createElement('p'); description.textContent = `Based on your answers about ${languageNames[app.language]}, this is an informal estimate. Assign this level in settings if it feels right.`; result.append(description);
  const title = document.createElement('h3'); title.textContent = 'Areas to work on'; result.append(title);
  const list = document.createElement('ul');
  (gaps.length ? gaps : [{ name: 'Keep building confidence across all skills', score: levelIndex }]).forEach((gap) => { const item = document.createElement('li'); item.textContent = gap.name; list.append(item); });
  result.append(list);
  const actions = document.createElement('div'); actions.className = 'placement-actions';
  const assign = document.createElement('button'); assign.type = 'button'; assign.className = 'button button--primary'; assign.textContent = 'Assign level in settings'; assign.addEventListener('click', () => { openSettings(); elements.proficiencySelect.value = level; }); actions.append(assign);
  const restart = document.createElement('button'); restart.type = 'button'; restart.className = 'button'; restart.textContent = 'Take it again'; restart.addEventListener('click', () => { placement.answers.fill(null); placement.index = 0; renderPlacementQuestion(); }); actions.append(restart);
  result.append(actions);
  document.querySelector('#placementQuiz').hidden = true;
  result.hidden = false;
}

document.querySelector('#placementNext').addEventListener('click', () => {
  if (placement.answers[placement.index] === null) return;
  if (placement.index === PLACEMENT_SKILLS.length - 1) showPlacementResult();
  else { placement.index += 1; renderPlacementQuestion(); }
});
document.querySelector('#placementBack').addEventListener('click', () => { placement.index = Math.max(0, placement.index - 1); renderPlacementQuestion(); });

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

elements.chatForm.addEventListener('submit', sendChatMessage);
elements.studyNext.addEventListener('click', () => {
  studyQuiz.word = '';
  studyQuiz.error = '';
  void startStudyQuestion();
});
elements.chatInput.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' || event.shiftKey || event.isComposing) return;
  event.preventDefault();
  if (!elements.chatInput.disabled) elements.chatForm.requestSubmit();
});

document.querySelector('#openSettings').addEventListener('click', openSettings);
elements.themeToggle.addEventListener('click', toggleTheme);

document.querySelector('#closeSettings').addEventListener('click', () => {
  elements.settingsDialog.close();
});

elements.settingsDialog.addEventListener('click', (event) => {
  if (event.target === elements.settingsDialog) elements.settingsDialog.close();
});

elements.settingsForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const key = elements.apiKey.value.trim();
  app.model = elements.modelInput.value.trim();
  if (!app.model) {
    elements.settingsFeedback.textContent = 'Enter a model name to continue.';
    return;
  }
  try {
    localStorage.setItem(MODEL_STORAGE_KEY, app.model);
  } catch (error) {
    console.error('Could not save the OpenRouter model.', error);
    elements.storageWarning.textContent = 'Model changed for this session but could not be saved in this browser.';
    elements.storageWarning.hidden = false;
  }
  const proficiency = elements.proficiencySelect.value;
  if (!PROFICIENCY_LEVELS.includes(proficiency)) {
    elements.settingsFeedback.textContent = 'Choose a CEFR proficiency level.';
    return;
  }
  app.proficiency = proficiency;
  try {
    localStorage.setItem(PROFICIENCY_STORAGE_KEY, app.proficiency);
  } catch (error) {
    console.error('Could not save the language proficiency.', error);
    elements.storageWarning.textContent = 'Proficiency changed for this session but could not be saved in this browser.';
    elements.storageWarning.hidden = false;
  }
  if (key) {
    app.apiKey = key;
    try {
      localStorage.setItem(API_KEY_STORAGE_KEY, key);
    } catch (error) {
      console.error('Could not save the OpenRouter API key locally.', error);
      elements.storageWarning.textContent = 'Key is active for this tab but could not be saved locally.';
      elements.storageWarning.hidden = false;
    }
  } else if (app.apiKey) {
    app.apiKey = '';
    try {
      localStorage.removeItem(API_KEY_STORAGE_KEY);
    } catch (error) {
      console.error('Could not remove the saved OpenRouter API key.', error);
      elements.storageWarning.textContent = 'Key cleared for this session but could not be removed from browser storage.';
      elements.storageWarning.hidden = false;
    }
  }
  elements.settingsFeedback.textContent = '';
  elements.apiKey.placeholder = app.apiKey ? 'Key saved in this browser' : 'sk-or-…';
  elements.apiKey.value = app.apiKey;
  elements.settingsDialog.close();
  if (app.selectedWord && app.apiKey) void translateSelectedWord();
  if (app.activeTab === 'read' && app.apiKey) maybeLoadMoreReading();
});

setupLanguageMenu(elements.sourceLanguageTrigger, elements.sourceLanguageMenu, elements.sourceLanguageSelect);
setupLanguageMenu(elements.languageTrigger, elements.languageMenu, elements.languageSelect);
document.addEventListener('pointerdown', (event) => {
  if (!(event.target instanceof Element) || !event.target.closest('.language-select-wrap')) closeLanguageMenus();
});

updateLanguagePair();
updateReadingCategories();
applyTheme();
switchTab(app.activeTab);
renderStory();
renderChatMessages();
if ('IntersectionObserver' in window) {
  observeReadingProgress();
} else {
  window.addEventListener('scroll', () => {
    if (elements.readingSentinel.getBoundingClientRect().top < window.innerHeight + 280) maybeLoadMoreReading();
  });
}

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch((error) => {
    console.error('Could not register the Lex service worker.', error);
  });
}
