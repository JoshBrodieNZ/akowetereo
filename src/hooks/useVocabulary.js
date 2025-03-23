import { findVocabListById } from '../data/vocabulary';

/**
 * Custom hook for vocabulary navigation
 */
const useVocabulary = () => {
  // Navigate to a vocabulary list by ID in a new tab
  const navigateToVocabList = (vocabListId) => {
    const vocabList = findVocabListById(vocabListId);
    if (vocabList) {
      // Open in a new tab
      window.open(`/vocabulary/${vocabListId}`, '_blank', 'noopener,noreferrer');
    } else {
      console.warn(`Vocabulary list '${vocabListId}' not found`);
    }
  };
  
  return { navigateToVocabList };
};

export default useVocabulary;