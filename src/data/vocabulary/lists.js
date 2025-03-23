/**
 * Vocabulary lists definitions
 * 
 * Each list now simply references words by their IDs instead of containing
 * the full word data. This prevents duplicate progress tracking for words
 * that appear in multiple lists.
 */

export const vocabularyLists = [
  {
    id: 'vocab-top1000',
    title: 'Top 1000 Māori Words',
    description: 'The most frequently used words in te reo Māori',
    category: 'comprehensive',
    wordIds: [
      'w-te',
      'w-i',
      'w-he',
      'w-ki',
      'w-ka',
      'w-kei',
      'w-kia',
      'w-kua',
      'w-ko',
      'w-e',
      'w-au',
      'w-nga',
      'w-hoki', // Note this is also in the verbs list
      'w-to',
      'w-tenei'
    ]
  },
  {
    id: 'vocab-verbs',
    title: 'Common Verbs',
    description: 'Essential verbs for everyday conversation in te reo Māori',
    category: 'core',
    wordIds: [
      'w-korero',
      'w-haere',
      'w-kai',
      'w-mahi',
      'w-timata',
      'w-mutu',
      'w-titiro',
      'w-whakarongo',
      'w-ako',
      'w-hoki',
      'w-noho',
      'w-tu'
    ]
  },
  {
    id: 'vocab-colors',
    title: 'Colors / Tae',
    description: 'Common colors in te reo Māori',
    category: 'thematic',
    wordIds: [
      'w-whero',
      'w-kakariki',
      'w-kahurangi',
      'w-kowhai',
      'w-pango',
      'w-ma',
      'w-parauri',
      'w-karaka',
      'w-waiporoporo',
      'w-kikorangi'
    ]
  },
  {
    id: 'vocab-family',
    title: 'Family / Whānau',
    description: 'Terms for family members in te reo Māori',
    category: 'thematic',
    wordIds: [
      'w-whanau',
      'w-matua',
      'w-mama',
      'w-papa',
      'w-tamaiti',
      'w-tamariki',
      'w-tungane',
      'w-tuahine',
      'w-koka',
      'w-kuia',
      'w-koroua',
      'w-mokopuna'
    ]
  },
  {
    id: 'feelings',
    title: 'Feelings',
    description: 'Words to describe feelings and emotions',
    category: 'thematic',
    wordIds: [
      'w-pai',
      'w-ora',
      'w-mauiui',
      'w-hiakai',
      'w-hiainu',
      'w-hiamoe',
      'w-ngenge',
      'w-pukuriri',
      'w-hoha',
      'w-wera',
      'w-makariri',
      'w-harikoa',
      'w-pouri'
    ]
  }
];

/**
 * Find a vocabulary list by ID
 * @param {string} id - The list ID
 * @returns {Object|undefined} The vocabulary list or undefined if not found
 */
export const findVocabListById = (id) => {
  return vocabularyLists.find(list => list.id === id);
};

/**
 * Get statistics for a vocabulary list based on user progress
 * @param {string} listId - The vocabulary list ID
 * @param {Object} vocabularyProgress - The user's vocabulary progress from ProgressContext
 * @returns {Object} Statistics about the vocabulary list
 */
export const getVocabListStats = (listId, vocabularyProgress = {}) => {
  const list = findVocabListById(listId);
  if (!list) return null;
  
  // Handle case where vocabularyProgress might be undefined or missing properties
  const knownWords = Array.isArray(vocabularyProgress?.knownWords) ? vocabularyProgress.knownWords : [];
  const learningWords = Array.isArray(vocabularyProgress?.learningWords) ? vocabularyProgress.learningWords : [];
  
  const totalWords = list.wordIds.length;
  const knownCount = list.wordIds.filter(id => knownWords.includes(id)).length;
  const learningCount = list.wordIds.filter(id => learningWords.includes(id)).length;
  
  return {
    totalWords,
    knownCount,
    learningCount,
    masteryPercentage: totalWords > 0 ? Math.round((knownCount / totalWords) * 100) : 0
  };
};