import { useNavigate } from 'react-router-dom';
import { findVocabListById } from '../data/vocabulary';

/**
 * Custom hook for vocabulary navigation
 * Using React Router's navigation instead of window.open
 */
const useVocabulary = () => {
  const navigate = useNavigate();
  
  // Navigate to a vocabulary list by ID
  const navigateToVocabList = (vocabListId) => {
    const vocabList = findVocabListById(vocabListId);
    if (vocabList) {
      // Navigate using React Router
      navigate(`/vocabulary/${vocabListId}`);
    } else {
      console.warn(`Vocabulary list '${vocabListId}' not found`);
    }
  };
  
  return { navigateToVocabList };
};

export default useVocabulary;