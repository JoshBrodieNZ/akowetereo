import { useNavigate } from 'react-router-dom';
import { useVocab } from '../contexts/VocabContext';

/**
 * Custom hook for vocabulary navigation
 * Using React Router's navigation instead of window.open
 */
const useVocabulary = () => {
  const navigate = useNavigate();
  const { lists, getWordById } = useVocab();
  
  // Find a vocabulary list by ID from the loaded context data
  const getVocabListById = (id) => {
    return lists.find(list => list.id === id);
  };
  
  // Navigate to a vocabulary list by ID
  const navigateToVocabList = (vocabListId) => {
    const vocabList = getVocabListById(vocabListId);
    if (vocabList) {
      // Navigate using React Router
      navigate(`/vocabulary/${vocabListId}`);
    } else {
      console.warn(`Vocabulary list '${vocabListId}' not found`);
    }
  };
  
  return { navigateToVocabList, getVocabListById, getWordById };
};

export default useVocabulary;