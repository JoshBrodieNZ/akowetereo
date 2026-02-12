/**
 * Utility functions for working with glossary terms
 */
import { findTermById } from '../data/glossary';

/**
 * Convert vocabulary word IDs to glossary term IDs when needed
 * This helps bridge between the vocabulary system and glossary system
 * 
 * @param {string} id - The ID to normalize (could be vocabulary ID or glossary ID)
 * @returns {string|null} - The glossary term ID if it exists, or null if no matching term
 */
export const normalizeGlossaryTermId = (id) => {
  // First, check if the ID already exists in the glossary
  if (findTermById(id)) {
    return id;
  }
  
  // Check for special cases where vocabulary IDs map to glossary terms
  // For example, "w-korero" might map to a grammar term about verbs
  const mappings = {
    // Map vocabulary IDs to relevant grammar concepts
    'w-korero': 'tuumahi', // Word -> Verb
    'w-haere': 'tuumahi', // Word -> Verb
    'w-kai': 'tuumahi', // Word -> Verb
    'w-te': 'punga', // Word -> Particle
    'w-i': 'verb-marker', // Matches the verb-marker glossary term
    'w-ki': 'verb-marker', // Directional particle
    'w-ka': 'pumahi', // Tense marker -> Verb marker
    'w-kei': 'pumahi', // Tense marker -> Verb marker
    'w-kua': 'pumahi', // Tense marker -> Verb marker
    'w-nga': 'punga', // The (plural) -> Particle
  };
  
  if (mappings[id] && findTermById(mappings[id])) {
    return mappings[id];
  }
  
  // If no mapping exists, return null
  return null;
};

/**
 * Check if a string contains valid glossary link syntax and valid term IDs
 * 
 * @param {string} text - The text to process
 * @returns {string} - The processed text with invalid glossary links fixed
 */
export const validateGlossaryLinks = (text) => {
  if (!text) return text;
  
  // Find all glossary links with the [[term|id]] syntax
  return text.replace(/\[\[(.*?)\|(.*?)\]\]/g, (match, term, id) => {
    // Check if the ID corresponds to a valid glossary term
    const validId = normalizeGlossaryTermId(id);
    
    if (validId) {
      // Return the original syntax if the term exists
      return `[[${term}|${validId}]]`;
    } else {
      // Return just the term text without the link syntax if no matching term
      return term;
    }
  });
};