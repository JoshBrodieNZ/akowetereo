/**
 * Utility functions to migrate existing vocabulary progress data
 * to the new word ID structure.
 */

// Mapping from old IDs to new IDs
const idMigrationMap = {
  // Verbs
  'verb-001': 'w-korero',
  'verb-002': 'w-haere',
  'verb-003': 'w-kai',
  'verb-004': 'w-mahi',
  'verb-005': 'w-timata',
  'verb-006': 'w-mutu',
  'verb-007': 'w-titiro',
  'verb-008': 'w-whakarongo',
  'verb-009': 'w-ako',
  'verb-010': 'w-hoki',
  'verb-011': 'w-noho',
  'verb-012': 'w-tu',
  
  // Top 1000
  'top-001': 'w-te',
  'top-002': 'w-i',
  'top-003': 'w-he',
  'top-004': 'w-ki',
  'top-005': 'w-ka',
  'top-006': 'w-kei',
  'top-007': 'w-kia',
  'top-008': 'w-kua',
  'top-009': 'w-ko',
  'top-010': 'w-e',
  'top-011': 'w-au',
  'top-012': 'w-nga',
  'top-013': 'w-hoki', // Note this is a duplicate of verb-010
  'top-014': 'w-to',
  'top-015': 'w-tenei',
  
  // Colors
  'color-001': 'w-whero',
  'color-002': 'w-kakariki',
  'color-003': 'w-kahurangi',
  'color-004': 'w-kowhai',
  'color-005': 'w-pango',
  'color-006': 'w-ma',
  'color-007': 'w-parauri',
  'color-008': 'w-karaka',
  'color-009': 'w-waiporoporo',
  'color-010': 'w-kikorangi',
  
  // Family
  'family-001': 'w-whanau',
  'family-002': 'w-matua',
  'family-003': 'w-mama',
  'family-004': 'w-papa',
  'family-005': 'w-tamaiti',
  'family-006': 'w-tamariki',
  'family-007': 'w-tungane',
  'family-008': 'w-tuahine',
  'family-009': 'w-koka',
  'family-010': 'w-kuia',
  'family-011': 'w-koroua',
  'family-012': 'w-mokopuna'
};

/**
 * Migrate an array of old word IDs to new ones
 * @param {string[]} oldIds - Array of old word IDs
 * @returns {string[]} Array of migrated word IDs
 */
export const migrateWordIds = (oldIds) => {
  if (!oldIds || !Array.isArray(oldIds)) {
    return [];
  }
  
  // For each old ID, find the new ID in the map
  // If it's not in the map, keep the old ID (for future compatibility)
  const newIds = oldIds.map(oldId => idMigrationMap[oldId] || oldId);
  
  // Remove any duplicates that might have been created (e.g., if verb-010 and top-013 were both in the array)
  return [...new Set(newIds)];
};

/**
 * Migrate vocabulary word history
 * @param {Object} oldWordHistory - Old word history object
 * @returns {Object} Migrated word history object
 */
export const migrateWordHistory = (oldWordHistory) => {
  if (!oldWordHistory || typeof oldWordHistory !== 'object') {
    return {};
  }
  
  const newWordHistory = {};
  
  // For each entry in the old word history, create an entry in the new word history with the migrated ID
  Object.entries(oldWordHistory).forEach(([oldId, historyEntry]) => {
    const newId = idMigrationMap[oldId] || oldId;
    
    // If this newId already has an entry (from another list), merge the data
    if (newWordHistory[newId]) {
      const existingEntry = newWordHistory[newId];
      newWordHistory[newId] = {
        lastSeen: Math.max(existingEntry.lastSeen, historyEntry.lastSeen),
        correctCount: existingEntry.correctCount + historyEntry.correctCount,
        incorrectCount: existingEntry.incorrectCount + historyEntry.incorrectCount
      };
    } else {
      newWordHistory[newId] = { ...historyEntry };
    }
  });
  
  return newWordHistory;
};

/**
 * Migrate the vocabulary progress section of the user's progress data
 * @param {Object} oldProgress - The user's progress object from ProgressContext
 * @returns {Object} Updated progress object with migrated vocabulary data
 */
export const migrateVocabularyProgress = (oldProgress) => {
  // If there's no progress or no vocabulary progress, return unchanged
  if (!oldProgress || !oldProgress.vocabularyProgress) {
    return oldProgress;
  }
  
  const { vocabularyProgress } = oldProgress;
  
  // Migrate the arrays of known and learning words
  const knownWords = migrateWordIds(vocabularyProgress.knownWords);
  const learningWords = migrateWordIds(vocabularyProgress.learningWords);
  
  // Migrate the word history object
  const wordHistory = migrateWordHistory(vocabularyProgress.wordHistory);
  
  // Return the updated progress object
  return {
    ...oldProgress,
    vocabularyProgress: {
      ...vocabularyProgress,
      knownWords,
      learningWords,
      wordHistory
    }
  };
};