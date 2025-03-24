// This file dynamically imports all glossary term modules and exports them as an array

// Import existing glossary terms with Māori filenames
import verbMarker from './terms/tohu-mahi';
import nounPhrase from './terms/kianga-tuingoa';
import sentenceStructure from './terms/hanganga-rerenga';
import verbalSentence from './terms/rerenga-mahi';
import nominalSentence from './terms/rerenga-ingoa';

// Import new grammatical terms
import tumu from './terms/tumu';
import punga from './terms/punga';
import tuingoa from './terms/tuingoa';
import tuwahi from './terms/tuwahi';
import tukapi from './terms/tukapi';
import tumahi from './terms/tumahi';
import tumahiAhua from './terms/tumahi-ahua';
import tumahiPoro from './terms/tumahi-poro';
import tumahiOti from './terms/tumahi-oti';
import pumahi from './terms/pumahi';
import pumahiTamAi from './terms/pumahi-tamAi';
import tumahiWhiti from './terms/tumahi-whiti';
import tuahua from './terms/tuahua';
import tupatai from './terms/tupatai';
import puwahi from './terms/puwahi';
import puanga from './terms/puanga';
import puhea from './terms/puhea';
import puingoa from './terms/puingoa';
import pumau from './terms/pumau';
import puhono from './terms/puhono';
import puriro from './terms/puriro';
import aOCategories from './terms/a-o-categories';
import kianga from './terms/kianga';
import rerenga from './terms/rerenga';

// Import sentence structure hierarchy terms
import sentenceComponents from './terms/sentence-components';
import aho from './terms/aho';
import ahoMotuhake from './terms/aho-motuhake';
import ahoWhakawhirinaki from './terms/aho-whakawhirinaki';
import ahoTuingoa from './terms/aho-tuingoa';
import ahoTuke from './terms/aho-tuke';
import ahoWhakamahuki from './terms/aho-whakamahuki';
import predicateSubjectComment from './terms/predicate-subject-comment';
import reremama from './terms/reremama';
import rerepuhui from './terms/rerepuhui';
import rerehaoho from './terms/rerehaoho';
import rerehanga from './terms/rerehanga';
import rerepātai from './terms/rerepātai';
import rerewhakahau from './terms/rerewhakahau';

/**
 * All glossary terms array
 * To add a new term:
 * 1. Create a new file in the terms directory (e.g., new-term.js)
 * 2. Export the term object as default
 * 3. Import it here and add it to the glossaryData array
 */
export const glossaryData = [
  // Existing terms with Māori filenames
  verbMarker,
  nounPhrase,
  sentenceStructure,
  verbalSentence,
  nominalSentence,
  
  // New grammatical terms
  tumu,
  punga,
  tuingoa,
  tuwahi,
  tukapi,
  tumahi,
  tumahiAhua,
  tumahiPoro,
  tumahiOti,
  pumahi,
  tumahiWhiti,
  tuahua,
  tupatai,
  puwahi,
  puanga,
  puhea,
  puingoa,
  pumau,
  puhono,
  puriro,
  pumahiTamAi,
  aOCategories,
  kianga,
  rerenga,
  
  // Sentence structure hierarchy terms
  sentenceComponents,
  aho,
  ahoMotuhake,
  ahoWhakawhirinaki,
  ahoTuingoa,
  ahoTuke,
  ahoWhakamahuki,
  predicateSubjectComment,
  reremama,
  rerepuhui,
  rerehaoho,
  rerehanga,
  rerepātai,
  rerewhakahau
];

/**
 * Find a term by ID
 * @param {string} id - The term ID to find
 * @returns {Object|undefined} - The term object if found, undefined otherwise
 */
export const findTermById = (id) => {
  return glossaryData.find(term => term.id === id);
};

/**
 * Get all child terms for a parent term
 * @param {string} parentId - The parent term ID
 * @returns {Array} - Array of child term objects
 */
export const getChildTerms = (parentId) => {
  // First check if the parent term exists and has childTerms property
  const parentTerm = findTermById(parentId);
  if (!parentTerm || !parentTerm.childTerms) return [];
  
  // Return all terms whose IDs are in the parent's childTerms array
  return glossaryData.filter(term => parentTerm.childTerms.includes(term.id));
};

/**
 * Get all descendant terms for a parent term at any level
 * @param {string} parentId - The parent term ID
 * @returns {Array} - Array of all descendant term objects
 */
export const getAllDescendants = (parentId) => {
  const parentTerm = findTermById(parentId);
  if (!parentTerm || !parentTerm.childTerms) return [];
  
  // Get immediate children
  const children = getChildTerms(parentId);
  
  // Get descendants of each child
  const descendants = [];
  children.forEach(child => {
    descendants.push(child);
    
    // If this child is also a parent, get its descendants
    if (child.isParent) {
      const childDescendants = getAllDescendants(child.id);
      descendants.push(...childDescendants);
    }
  });
  
  return descendants;
};

/**
 * Get the parent term for a child term
 * @param {string} childId - The child term ID
 * @returns {Object|null} - The parent term object if found, null otherwise
 */
export const getParentTerm = (childId) => {
  const childTerm = findTermById(childId);
  if (!childTerm || !childTerm.parentTerm) return null;
  
  return findTermById(childTerm.parentTerm);
};

/**
 * Get the full ancestor path for a term
 * @param {string} termId - The term ID to find ancestors for
 * @returns {Array} - Array of ancestor term objects in order from top to bottom
 */
export const getAncestorPath = (termId) => {
  const term = findTermById(termId);
  if (!term || !term.breadcrumbPath) return [];
  
  // Return the ancestors in order
  return term.breadcrumbPath.map(ancestorId => findTermById(ancestorId));
};

/**
 * Group terms by hierarchy level
 * @returns {Object} - Object with keys for each level containing arrays of terms
 */
export const getTermsByHierarchyLevel = () => {
  const result = {};
  
  glossaryData.forEach(term => {
    const level = term.hierarchyLevel || 0;
    if (!result[level]) {
      result[level] = [];
    }
    result[level].push(term);
  });
  
  return result;
};

/**
 * Search for terms based on query string
 * @param {string} query - The search query
 * @returns {Array} - Array of matching term objects
 */
export const searchTerms = (query) => {
  if (!query) return [];
  
  const lowerQuery = query.toLowerCase();
  return glossaryData.filter(term => 
    term.term.toLowerCase().includes(lowerQuery) || 
    term.maoriTerm.toLowerCase().includes(lowerQuery) ||
    term.shortDefinition.toLowerCase().includes(lowerQuery)
  );
};