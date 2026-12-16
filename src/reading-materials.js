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
  news: {
    label: 'News',
    badge: 'BASED ON RECENT NEWS',
    promptType: 'short reading based on current reporting',
    categories: [
      { value: 'community', label: 'Local community' },
      { value: 'culture', label: 'Arts and culture' },
      { value: 'science', label: 'Science and technology' },
      { value: 'environment', label: 'Environment' },
      { value: 'sports', label: 'Sports' },
    ],
    countries: [
      { value: 'US', label: 'United States' },
      { value: 'MX', label: 'Mexico' },
      { value: 'ES', label: 'Spain' },
      { value: 'GB', label: 'United Kingdom' },
      { value: 'CA', label: 'Canada' },
      { value: 'IN', label: 'India' },
      { value: 'BR', label: 'Brazil' },
      { value: 'FR', label: 'France' },
      { value: 'DE', label: 'Germany' },
      { value: 'CN', label: 'China' },
      { value: 'JP', label: 'Japan' },
      { value: 'ID', label: 'Indonesia' },
      { value: 'BD', label: 'Bangladesh' },
      { value: 'RU', label: 'Russia' },
      { value: 'NG', label: 'Nigeria' },
      { value: 'AU', label: 'Australia' },
      { value: 'ZA', label: 'South Africa' },
    ],
  },
  social: {
    label: 'Social posts',
    badge: 'BASED ON REAL SOCIAL POSTS',
    promptType: 'short reading adapted from real public social posts',
    categories: [
      { value: 'food', label: 'Food' },
      { value: 'travel', label: 'Travel' },
      { value: 'hobbies', label: 'Hobbies' },
      { value: 'daily-life', label: 'Daily life' },
      { value: 'humor', label: 'Humor' },
      { value: 'celebrations', label: 'Celebrations' },
    ],
    platforms: [
      { value: 'reddit', label: 'Reddit', domains: ['reddit.com'] },
      { value: 'x', label: 'X / Twitter', domains: ['x.com', 'twitter.com'] },
    ],
    contentTypes: [
      { value: 'questions', label: 'Questions and discussions', description: 'questions and open discussions' },
      { value: 'tips', label: 'Tips and advice', description: 'practical tips and advice' },
      { value: 'recommendations', label: 'Recommendations', description: 'personal recommendations' },
      { value: 'experiences', label: 'Personal experiences', description: 'personal stories and experiences' },
      { value: 'opinions', label: 'Opinions', description: 'people sharing their opinions' },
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
  contentType,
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
  const selectedContentType = readingMaterialTypes.social.contentTypes.find((option) => option.value === contentType);
  if (type === 'news' && !selectedCountry) {
    throw new Error('Choose a country for recent news.');
  }
  if (type === 'social' && (!selectedPlatform || !selectedContentType)) {
    throw new Error('Choose a social platform and content type.');
  }

  const typeGuidance = {
    books: 'Make it a complete, self-contained story with an ending. Do not quote or imitate a published book or named author.',
    news: 'Use only facts supported by the retrieved news sources. Do not invent details, dates, quotes, or claims. Paraphrase rather than copy.',
    social: 'Use only real public posts from the selected platform. Accurately paraphrase them; do not invent posts, usernames, quotes, or details. Make clear that opinions are opinions.',
  };
  const systemPrompt = `Create pleasant, original reading practice in ${language} for a CEFR ${proficiency} learner. Use vocabulary and sentence complexity appropriate to this level. Write three short paragraphs, about 120 to 180 words total. ${typeGuidance[type]} Return only valid JSON with this shape: {"title":"...","subtitle":"...","paragraphs":["...","...","..."]}.`;
  let userPrompt;
  let searchOptions;
  const today = new Date().toISOString().slice(0, 10);
  if (type === 'books') {
    const storySubject = storyIdea
      ? `Build the story around this idea: ${storyIdea}.`
      : 'Invent an engaging premise for the selected category.';
    userPrompt = `Create a ${section.promptType} in the ${selectedCategory.label} category. ${storySubject} Keep it engaging, relatable, and useful for a language learner.`;
  } else if (type === 'news') {
    const earliestNewsDate = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
    userPrompt = `Search for news published between ${earliestNewsDate} and ${today} about ${selectedCategory.label} in ${selectedCountry.label}. Write a ${section.promptType} based on one relevant, well-supported story from that country. Keep it engaging and useful for a language learner.`;
    searchOptions = { webSearch: true };
  } else {
    const earliestPostDate = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
    userPrompt = `Search ${selectedPlatform.label} for public posts dated between ${earliestPostDate} and ${today} about ${selectedCategory.label}, specifically ${selectedContentType.description}. Write a ${section.promptType} that accurately summarizes relevant real posts. Keep it engaging and useful for a language learner.`;
    searchOptions = { webSearch: true, includeDomains: selectedPlatform.domains };
  }
  const response = await ask(systemPrompt, userPrompt, searchOptions);
  const answer = typeof response === 'string' ? response : response?.answer;
  let sources = typeof response === 'string' ? [] : response?.sources || [];
  if (type === 'social' && selectedPlatform) {
    sources = sources.filter((source) => {
      try {
        const hostname = new URL(source.url).hostname.toLowerCase();
        return selectedPlatform.domains.some((domain) => hostname === domain || hostname.endsWith(`.${domain}`));
      } catch {
        return false;
      }
    });
  }
  if ((type === 'news' || type === 'social') && !sources.length) {
    throw new Error(`No recent ${type === 'news' ? 'news' : selectedPlatform.label} sources could be verified. Please try again.`);
  }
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
