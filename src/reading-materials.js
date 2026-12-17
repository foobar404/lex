export const readingMaterialTypes = {
  books: {
    label: 'Books',
    badge: 'ORIGINAL SHORT STORY',
    promptType: 'short original story',
    categories: [
      { value: 'mystery', label: 'Mystery' },
      { value: 'fantasy', label: 'Fantasy' },
      { value: 'adventure', label: 'Adventure' },
      { value: 'romance', label: 'Romance' },
      { value: 'science-fiction', label: 'Science fiction' },
      { value: 'slice-of-life', label: 'Everyday life' },
    ],
  },
  magazine: {
    label: 'Magazine',
    badge: 'MAGAZINE FEATURE',
    promptType: 'short original magazine feature article',
    categories: [
      { value: 'culture', label: 'Culture' },
      { value: 'travel', label: 'Travel' },
      { value: 'food', label: 'Food' },
      { value: 'wellbeing', label: 'Wellbeing' },
      { value: 'nature', label: 'Nature' },
      { value: 'technology', label: 'Technology' },
    ],
  },
  news: {
    label: 'News',
    badge: 'BASED ON RECENT NEWS',
    promptType: 'short reading based on current reporting',
    categories: [
      { value: 'business', label: 'Business and economy' },
      { value: 'climate', label: 'Climate and environment' },
      { value: 'culture', label: 'Culture and entertainment' },
      { value: 'education', label: 'Education' },
      { value: 'health', label: 'Health' },
      { value: 'politics', label: 'Politics' },
      { value: 'science', label: 'Science and technology' },
      { value: 'sports', label: 'Sports' },
      { value: 'world', label: 'World news' },
    ],
    countries: [
      { value: 'AU', label: 'Australia' },
      { value: 'BD', label: 'Bangladesh' },
      { value: 'BR', label: 'Brazil' },
      { value: 'CA', label: 'Canada' },
      { value: 'CN', label: 'China' },
      { value: 'FR', label: 'France' },
      { value: 'DE', label: 'Germany' },
      { value: 'IN', label: 'India' },
      { value: 'ID', label: 'Indonesia' },
      { value: 'MX', label: 'Mexico' },
      { value: 'NG', label: 'Nigeria' },
      { value: 'RU', label: 'Russia' },
      { value: 'ZA', label: 'South Africa' },
      { value: 'ES', label: 'Spain' },
      { value: 'GB', label: 'United Kingdom' },
      { value: 'US', label: 'United States' },
    ],
  },
  social: {
    label: 'X',
    badge: 'POSTS FROM X · TRANSLATED',
    promptType: 'short collection of translated public X posts',
    categories: [
      { value: 'technology', label: 'Technology' },
      { value: 'fitness', label: 'Fitness' },
      { value: 'education', label: 'Education' },
      { value: 'politics', label: 'Politics' },
      { value: 'food', label: 'Food and cooking' },
      { value: 'travel', label: 'Travel' },
      { value: 'gaming', label: 'Gaming' },
      { value: 'entertainment', label: 'Entertainment' },
      { value: 'wellbeing', label: 'Health and wellbeing' },
      { value: 'finance', label: 'Personal finance' },
      { value: 'environment', label: 'Environment' },
      { value: 'science', label: 'Science' },
    ],
    platforms: [
      { value: 'x', label: 'X / Twitter', domains: ['x.com', 'twitter.com'] },
    ],
  },
};

export async function createReadingMaterial({
  ask,
  type,
  category,
  storyIdea,
  country,
  platform,
  language,
  proficiency,
}) {
  const section = readingMaterialTypes[type];
  const selectedCategory = section?.categories.find((option) => option.value === category);
  if (!section || !selectedCategory) {
    throw new Error('Choose a valid reading category.');
  }

  const selectedCountry = readingMaterialTypes.news.countries.find((option) => option.value === country);
  const selectedPlatform = readingMaterialTypes.social.platforms.find((option) => option.value === platform);
  if (type === 'news' && !selectedCountry) {
    throw new Error('Choose a country for recent news.');
  }
  if (type === 'social' && !selectedPlatform) {
    throw new Error('Choose a social platform.');
  }

  const typeGuidance = {
    books: 'Make it a complete, self-contained story with an ending. Do not quote or imitate a published book or named author.',
    magazine: 'Write an original magazine feature with an inviting opening, useful details, and a clear takeaway. Do not present invented facts as real reporting or imitate a named publication or writer.',
    news: 'Use only facts supported by the retrieved news sources. Do not invent details, dates, quotes, or claims. Paraphrase rather than copy.',
    social: 'Use only real public posts found in the retrieved sources. Translate each short post faithfully into the requested learning language instead of summarizing or paraphrasing it. Keep each translation under 25 words and attribute it to the author’s public name. Never invent posts, authors, quotes, or details, and preserve opinions as opinions.',
  };
  const lengthGuidance = type === 'social'
    ? 'Write 3 short paragraphs, one per post, about 45 to 90 words total.'
    : 'Write three short paragraphs, about 120 to 180 words total.';
  const systemPrompt = `Create pleasant reading practice in ${language} for a CEFR ${proficiency} learner. Use vocabulary and sentence complexity appropriate to this level. ${lengthGuidance} ${typeGuidance[type]} Return only valid JSON with this shape: {"title":"...","subtitle":"...","paragraphs":["...","...","..."],"sources":[{"title":"...","url":"..."}]}. For social readings, include one exact original post URL from the retrieved search results for each paragraph. Never make up or infer source URLs.`;
  let userPrompt;
  let searchOptions;
  const today = new Date().toISOString().slice(0, 10);
  if (type === 'books') {
    const storySubject = storyIdea
      ? `Build the story around this idea: ${storyIdea}.`
      : 'Invent an engaging premise for the selected category.';
    userPrompt = `Create a ${section.promptType} in the ${selectedCategory.label} category. ${storySubject} Keep it engaging, relatable, and useful for a language learner.`;
  } else if (type === 'magazine') {
    userPrompt = `Create a ${section.promptType} about ${selectedCategory.label}. Give it the polished, accessible voice of a general-interest magazine. Include a useful perspective or practical details, and make the piece informative and enjoyable for a language learner.`;
  } else if (type === 'news') {
    const earliestNewsDate = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
    userPrompt = `Search for news published between ${earliestNewsDate} and ${today} about ${selectedCategory.label} in ${selectedCountry.label}. Write a ${section.promptType} based on one relevant, well-supported story from that country. Keep it engaging and useful for a language learner.`;
    searchOptions = { webSearch: true };
  } else {
    const earliestPostDate = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
    userPrompt = `Search ${selectedPlatform.label} for 3 original public posts of 25 words or fewer, dated between ${earliestPostDate} and ${today}, about ${selectedCategory.label}. Choose posts written by well-known public figures with identifiable official or established profiles. Translate the actual post text faithfully into ${language}; do not summarize it. Write one short paragraph per post, beginning with the author's public name and followed by the translated post. Preserve each post's original meaning and tone.`;
    searchOptions = {
      webSearch: true,
      includeDomains: selectedPlatform.domains,
    };
  }
  const response = await ask(systemPrompt, userPrompt, searchOptions);
  const answer = typeof response === 'string' ? response : response?.answer;
  let sources = typeof response === 'string' ? [] : response?.sources || [];
  if (typeof answer !== 'string' || !answer.trim()) {
    throw new Error('The reading could not be generated. Please try again.');
  }
  const fencedJson = answer.trim().match(/^```(?:json)?\s*([\s\S]*?)\s*```$/i);
  let material;
  try {
    material = JSON.parse(fencedJson ? fencedJson[1] : answer.trim());
  } catch {
    throw new Error('The generated reading could not be formatted. Please try again.');
  }

  const candidateSources = [
    ...sources,
    ...(Array.isArray(material?.sources) ? material.sources : []),
  ];
  const sourceUrls = new Set();
  sources = candidateSources.filter((source) => {
    if (typeof source?.url !== 'string') return false;
    try {
      const url = new URL(source.url);
      if (url.protocol !== 'https:' || sourceUrls.has(url.href)) return false;
      if (type === 'social') {
        const hostname = url.hostname.toLowerCase();
        const isAllowedHost = selectedPlatform.domains.some((domain) => hostname === domain || hostname.endsWith(`.${domain}`));
        const isPostPath = /\/(?:[^/]+\/status\/\d+|i\/web\/status\/\d+)/i.test(url.pathname);
        if (!isAllowedHost || !isPostPath) return false;
      }
      sourceUrls.add(url.href);
      return true;
    } catch {
      return false;
    }
  });
  if ((type === 'news' || type === 'social') && !sources.length) {
    throw new Error(`No recent ${type === 'news' ? 'news' : selectedPlatform.label} sources could be verified. Please try again.`);
  }

  const paragraphs = Array.isArray(material?.paragraphs)
    ? material.paragraphs.filter((paragraph) => typeof paragraph === 'string' && paragraph.trim())
      .map((paragraph) => paragraph.trim())
    : [];
  if (
    typeof material?.title !== 'string'
    || !material.title.trim()
    || typeof material.subtitle !== 'string'
    || !material.subtitle.trim()
    || paragraphs.length < 2
  ) {
    throw new Error('The generated reading is missing a title or paragraphs. Please try again.');
  }

  return {
    title: material.title.trim(),
    subtitle: material.subtitle.trim(),
    paragraphs,
    sources,
  };
}
