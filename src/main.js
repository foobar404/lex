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
  socialPlatform: savedReadingSelection.socialPlatform,
  socialContentType: savedReadingSelection.socialContentType,
  theme: loadTheme(),
  proficiency: loadProficiency(),
  progress: loadProgress(),
  selectedWord: '',
  selectedWordElement: null,
  apiKey: loadApiKey(),
  model: loadModel(),
  chatMessages: [],
};
let currentReading = null;

const elements = {
  sourceLanguageSelect: document.querySelector('#sourceLanguageSelect'),
  settingsSourceLanguageSelect: document.querySelector('#settingsSourceLanguageSelect'),
  sourceLanguageFlag: document.querySelector('#sourceLanguageFlag'),
  languageSelect: document.querySelector('#languageSelect'),
  settingsTargetLanguageSelect: document.querySelector('#settingsTargetLanguageSelect'),
  languageFlag: document.querySelector('#languageFlag'),
  storyLevel: document.querySelector('#storyLevel'),
  storyTypeLabel: document.querySelector('#storyTypeLabel'),
  storyTitle: document.querySelector('#storyTitle'),
  storySubtitle: document.querySelector('#storySubtitle'),
  readingTime: document.querySelector('#readingTime'),
  storyCopy: document.querySelector('#storyCopy'),
  readingTypeButtons: document.querySelectorAll('.reading-type-button'),
  bookPromptField: document.querySelector('#bookPromptField'),
  bookPrompt: document.querySelector('#bookPrompt'),
  readingCategory: document.querySelector('#readingCategory'),
  readingCategoryLabel: document.querySelector('#readingCategoryLabel'),
  newsCountryField: document.querySelector('#newsCountryField'),
  newsCountry: document.querySelector('#newsCountry'),
  socialPlatformField: document.querySelector('#socialPlatformField'),
  socialPlatform: document.querySelector('#socialPlatform'),
  socialContentTypeField: document.querySelector('#socialContentTypeField'),
  socialContentType: document.querySelector('#socialContentType'),
  createReadingButton: document.querySelector('#createReading'),
  readingSearchNotice: document.querySelector('#readingSearchNotice'),
  readingGeneratorFeedback: document.querySelector('#readingGeneratorFeedback'),
  readingSources: document.querySelector('#readingSources'),
  readingSourceList: document.querySelector('#readingSourceList'),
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
        socialPlatform: readingMaterialTypes.social.platforms.some((platform) => platform.value === saved.socialPlatform)
          ? saved.socialPlatform
          : 'reddit',
        socialContentType: readingMaterialTypes.social.contentTypes.some((contentType) => contentType.value === saved.socialContentType)
          ? saved.socialContentType
          : 'tips',
      };
    }
  } catch (error) {
    console.error('Could not read the saved reading selection.', error);
  }
  return {
    type: 'books',
    category: readingMaterialTypes.books.categories[0].value,
    newsCountry: 'US',
    socialPlatform: 'reddit',
    socialContentType: 'tips',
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

function renderStory(story = stories[app.language], label = 'TODAY’S STORY') {
  currentReading = story;
  elements.storyTypeLabel.textContent = label;
  elements.languageFlag.textContent = story.flag || languageFlags[app.language];
  elements.storyCopy.lang = app.language;
  elements.storyLevel.textContent = story.level;
  elements.storyTitle.textContent = story.title;
  elements.storySubtitle.textContent = story.subtitle;
  elements.readingTime.textContent = story.readingTime || '◷ 3 min';
  elements.readingSourceList.replaceChildren();
  const sources = Array.isArray(story.sources) ? story.sources : [];
  sources.forEach((source) => {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = source.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = source.title || new URL(source.url).hostname;
    item.append(link);
    elements.readingSourceList.append(item);
  });
  elements.readingSources.hidden = sources.length === 0;
  elements.storyCopy.replaceChildren();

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
  elements.socialPlatformField.hidden = app.readingType !== 'social';
  elements.socialContentTypeField.hidden = app.readingType !== 'social';
  elements.readingSearchNotice.hidden = app.readingType === 'books';
  elements.readingCategoryLabel.textContent = app.readingType === 'books' ? 'Genre' : 'Topic';
  elements.createReadingButton.textContent = app.readingType === 'books'
    ? 'Create story'
    : app.readingType === 'news'
      ? 'Fetch recent news'
      : 'Fetch social posts';
  elements.readingCategory.replaceChildren();
  section.categories.forEach(({ value, label }) => {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = label;
    elements.readingCategory.append(option);
  });
  elements.readingCategory.value = app.readingCategory;
  populateReadingSelect(elements.newsCountry, readingMaterialTypes.news.countries, app.newsCountry);
  populateReadingSelect(elements.socialPlatform, readingMaterialTypes.social.platforms, app.socialPlatform);
  populateReadingSelect(elements.socialContentType, readingMaterialTypes.social.contentTypes, app.socialContentType);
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
        socialPlatform: app.socialPlatform,
        socialContentType: app.socialContentType,
      }),
    );
  } catch (error) {
    console.error('Could not save the reading selection.', error);
    elements.storageWarning.textContent = 'Reading selection changed for this session but could not be saved in this browser.';
    elements.storageWarning.hidden = false;
  }
}

async function createReading() {
  const type = app.readingType;
  const category = app.readingCategory;
  const targetLanguage = app.language;
  const proficiency = app.proficiency;
  const storyIdea = type === 'books' ? elements.bookPrompt.value.trim() : '';
  const newsCountry = app.newsCountry;
  const socialPlatform = app.socialPlatform;
  const socialContentType = app.socialContentType;
  const isCurrentSelection = () => (
    app.readingType === type
    && app.readingCategory === category
    && app.language === targetLanguage
    && app.proficiency === proficiency
    && (type !== 'books' || elements.bookPrompt.value.trim() === storyIdea)
    && (type !== 'news' || app.newsCountry === newsCountry)
    && (type !== 'social' || (
      app.socialPlatform === socialPlatform
      && app.socialContentType === socialContentType
    ))
  );

  elements.readingGeneratorFeedback.hidden = false;
  elements.readingGeneratorFeedback.textContent = 'Creating reading…';
  elements.createReadingButton.disabled = true;
  elements.readingTypeButtons.forEach((button) => {
    button.disabled = true;
  });
  elements.bookPrompt.disabled = true;
  elements.readingCategory.disabled = true;
  elements.newsCountry.disabled = true;
  elements.socialPlatform.disabled = true;
  elements.socialContentType.disabled = true;

  try {
    const material = await createReadingMaterial({
      ask: (systemPrompt, userPrompt, searchOptions) => (
        askOpenRouter(systemPrompt, userPrompt, [], searchOptions)
      ),
      type,
      category,
      storyIdea,
      country: newsCountry,
      platform: socialPlatform,
      contentType: socialContentType,
      language: languageNames[targetLanguage],
      proficiency,
    });
    if (!isCurrentSelection()) {
      elements.readingGeneratorFeedback.textContent = 'Your reading settings changed. Create the reading again.';
      return;
    }

    const wordCount = material.paragraphs.join(' ').trim().split(/\s+/).length;
    renderStory({
      ...material,
      flag: languageFlags[targetLanguage],
      level: `${proficiency} · ${PROFICIENCY_LABELS[proficiency]}`,
      readingTime: `◷ ${Math.max(1, Math.ceil(wordCount / 180))} min`,
    }, readingMaterialTypes[type].badge);
    elements.readingGeneratorFeedback.textContent = 'Reading created. Select any word to translate and define it.';
  } catch (error) {
    if (isCurrentSelection()) {
      elements.readingGeneratorFeedback.textContent = error.message;
      if (!app.apiKey && !elements.settingsDialog.open) elements.settingsDialog.showModal();
    }
  } finally {
    elements.createReadingButton.disabled = false;
    elements.readingTypeButtons.forEach((button) => {
      button.disabled = false;
    });
    elements.bookPrompt.disabled = false;
    elements.readingCategory.disabled = false;
    elements.newsCountry.disabled = false;
    elements.socialPlatform.disabled = false;
    elements.socialContentType.disabled = false;
    if (elements.readingGeneratorFeedback.textContent === 'Creating reading…') {
      elements.readingGeneratorFeedback.textContent = 'Your reading settings changed. Create the reading again.';
    }
  }
}

function selectWord(word, anchor = app.selectedWordElement) {
  app.selectedWord = word.toLocaleLowerCase(app.language);
  app.selectedWordElement = anchor;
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
    requestBody.plugins = [{
      id: 'web',
      engine: 'exa',
      max_results: 5,
      search_prompt: `A web search was conducted on ${new Date().toISOString().slice(0, 10)}. Use only these retrieved sources for factual claims. Their verified links will be displayed separately.`,
      ...(searchOptions.includeDomains ? { include_domains: searchOptions.includeDomains } : {}),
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
  const answer = message?.content;
  if (typeof answer !== 'string' || !answer.trim()) {
    throw new Error('OpenRouter returned an empty response.');
  }
  if (searchOptions.webSearch) {
    const sources = [];
    const sourceUrls = new Set();
    const annotations = Array.isArray(message.annotations) ? message.annotations : [];
    annotations.forEach((annotation) => {
      if (annotation.type !== 'url_citation' || typeof annotation.url_citation?.url !== 'string') return;
      try {
        const url = new URL(annotation.url_citation.url);
        if (url.protocol !== 'https:' || sourceUrls.has(url.href)) return;
        sourceUrls.add(url.href);
        sources.push({
          title: typeof annotation.url_citation.title === 'string' ? annotation.url_citation.title : '',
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
    const emptyState = document.createElement('p');
    emptyState.className = 'chat-empty';
    emptyState.textContent = 'Your conversation will appear here. Ask Lex anything about language learning.';
    elements.chatMessages.append(emptyState);
    return;
  }

  app.chatMessages.forEach(({ role, content }) => {
    const message = document.createElement('article');
    message.className = `chat-message chat-message--${role}`;

    const label = document.createElement('span');
    label.className = 'chat-message__label';
    label.textContent = role === 'user' ? 'You' : 'Lex';

    const text = document.createElement('p');
    text.className = 'chat-message__text';
    text.textContent = content;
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
  renderChatMessages();
  elements.chatInput.value = '';
  elements.chatInput.disabled = true;
  elements.chatSubmit.disabled = true;
  elements.chatFeedback.textContent = 'Lex is thinking…';

  try {
    const language = stories[app.language].language;
    const systemPrompt = `You are Lex, a friendly language-learning tutor. The learner speaks ${languageNames[app.sourceLanguage]} and is learning ${language} at CEFR level ${app.proficiency}. Reply in ${languageNames[app.sourceLanguage]} unless they ask for another language. Keep answers concise and supportive, adjust vocabulary and explanations to their level, and include ${language} examples with translations when useful.`;
    const answer = await askOpenRouter(systemPrompt, '', app.chatMessages);
    app.chatMessages.push({ role: 'assistant', content: answer });
    renderChatMessages();
    elements.chatFeedback.textContent = '';
  } catch (error) {
    elements.chatFeedback.textContent = error.message;
  } finally {
    elements.chatInput.disabled = false;
    elements.chatSubmit.disabled = false;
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
      `Translate and define the ${stories[targetLanguage].language} word "${selectedWord}" in this sentence: "${getSentenceForWord(selectedWord)}"`,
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
    elements.wordTranslation.textContent = translation.replace(/^Translation:\s*/i, '');
    elements.wordDefinition.textContent = definition.replace(/^Definition:\s*/i, '');
    elements.wordDefinitionRow.hidden = false;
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
  elements.sourceLanguageFlag.textContent = languageFlags[app.sourceLanguage];
  elements.languageFlag.textContent = languageFlags[app.language];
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
  });
}

for (const select of [elements.languageSelect, elements.settingsTargetLanguageSelect]) {
  select.addEventListener('change', (event) => {
    app.language = event.target.value;
    updateLanguagePair();
    saveLanguagePair();
    elements.readingGeneratorFeedback.hidden = true;
    elements.readingGeneratorFeedback.textContent = '';
    renderStory();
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
  });
});

elements.readingCategory.addEventListener('change', () => {
  app.readingCategory = elements.readingCategory.value;
  saveReadingSelection();
  elements.readingGeneratorFeedback.hidden = true;
  elements.readingGeneratorFeedback.textContent = '';
});

elements.newsCountry.addEventListener('change', () => {
  app.newsCountry = elements.newsCountry.value;
  saveReadingSelection();
  elements.readingGeneratorFeedback.hidden = true;
  elements.readingGeneratorFeedback.textContent = '';
});

elements.socialPlatform.addEventListener('change', () => {
  app.socialPlatform = elements.socialPlatform.value;
  saveReadingSelection();
  elements.readingGeneratorFeedback.hidden = true;
  elements.readingGeneratorFeedback.textContent = '';
});

elements.socialContentType.addEventListener('change', () => {
  app.socialContentType = elements.socialContentType.value;
  saveReadingSelection();
  elements.readingGeneratorFeedback.hidden = true;
  elements.readingGeneratorFeedback.textContent = '';
});

elements.createReadingButton.addEventListener('click', createReading);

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
  if (tab === 'chat') renderChatMessages();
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

elements.chatForm.addEventListener('submit', sendChatMessage);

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
  } else if (app.apiKey) {
    app.apiKey = '';
    try {
      localStorage.removeItem(API_KEY_STORAGE_KEY);
      saveMessage = 'Saved API key removed from this browser.';
    } catch (error) {
      console.error('Could not remove the saved OpenRouter API key.', error);
      saveMessage = 'Key cleared for this session but could not be removed from browser storage.';
    }
  }
  elements.settingsFeedback.textContent = saveMessage;
  elements.apiKey.placeholder = app.apiKey ? 'Key saved in this browser' : 'sk-or-…';
  elements.apiKey.value = app.apiKey;
  if (app.selectedWord && app.apiKey) void translateSelectedWord();
});

updateLanguagePair();
updateReadingCategories();
applyTheme();
switchTab(app.activeTab);
renderStory();

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch((error) => {
    console.error('Could not register the Lex service worker.', error);
  });
}
