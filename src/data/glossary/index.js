// This file dynamically imports all glossary term modules and exports them as an array

// Import existing glossary terms with Māori filenames
import verbMarker from './terms/tohu-mahi';
import nounPhrase from './terms/kianga-tuingoa';
import verbPhrase from './terms/kianga-tumahi';
import prepositionalPhrase from './terms/kianga-puhono';
import sentenceStructure from './terms/hanganga-rerenga';
import verbalSentence from './terms/rerenga-mahi';
import nominalSentence from './terms/rerenga-ingoa';

// Import new grammatical terms
import tumu from './terms/tumu';
import punga from './terms/punga';
import tuingoa from './terms/tuingoa';
import tuwahi from './terms/tuwahi';
import tukapi from './terms/tukapi';
import tukapiRiro from './terms/tukapi-riro';
import tumahi from './terms/tumahi';
import tumahiAhua from './terms/tumahi-ahua';
import tumahiPoro from './terms/tumahi-poro';
import tumahiOti from './terms/tumahi-oti';
import verbClassification from './terms/verb-classification';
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
import putohu from './terms/putohu';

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
import demonstratives from './terms/demonstratives';
/**
 * Glossary terms hierarchy structure
 * 
 * This structure defines the nesting relationships between grammatical terms.
 * Each entry in the object represents a parent term with an array of child terms.
 * The hierarchy is used to generate the breadcrumbs, determine parent/child relationships,
 * and display the hierarchy in the grammar reference.
 *
 * Format: { [parentId]: [childId1, childId2, ...] }
 */
export const termsHierarchy = {
  // Top-level grammatical categories
  'tumu': ['tuingoa', 'tumahi', 'tuahua', 'tupatai', 'tuwahi', 'putohu'],
  'pumahi': ['pumahi-tamAi'],
  'kianga': ['kianga-tuingoa', 'kianga-tumahi', 'kianga-puhono'],
  'rerenga': ['rerenga-mahi', 'rerenga-ingoa'],
  'sentence-components': [
    'aho', 
    'predicate-subject-comment',
    'reremama',
    'rerepuhui',
    'rerehaoho',
    'rerehanga',
    'rerepātai',
    'rerewhakahau'
  ],
  
  // Second-level categories
  'tuingoa': ['punga'],
  'tumahi': [
    'tumahi-whiti', 
    'tumahi-poro', 
    'tumahi-ahua', 
    'tumahi-oti',
    'verb-classification'
  ],
  'aho': ['aho-motuhake', 'aho-whakawhirinaki', 'aho-tuingoa', 'aho-tuke', 'aho-whakamahuki'],
  'puhono': ['puriro'],
  'puinga': ['pumau']
};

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
  verbPhrase,
  prepositionalPhrase,
  sentenceStructure,
  verbalSentence,
  nominalSentence,
  
  // New grammatical terms
  tumu,
  punga,
  tuingoa,
  tuwahi,
  tukapi,
  tukapiRiro,
  tumahi,
  tumahiAhua,
  tumahiPoro,
  tumahiOti,
  verbClassification,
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
  putohu,
  puriro,
  pumahiTamAi,
  aOCategories,
  kianga,
  rerenga,
  demonstratives,
  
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
 * Search for terms based on query string, including all nested terms
 * This approach ignores the hierarchy for matching but preserves it for display
 * @param {string} query - The search query
 * @returns {Array} - Array of matching term objects, including relevant context terms
 */
export const searchTerms = (query) => {
  if (!query) return [];
  
  // Convert to lowercase for case-insensitive matching
  const lowerQuery = query.toLowerCase().trim();
  
  // Lists to track terms by match type
  const nameMatches = []; // Terms with matching names (highest priority)
  const contentMatches = []; // Terms with matching content (lower priority)
  const ancestorTerms = new Set(); // Parent/ancestor terms for context (lowest priority)
  
  // Step 1: Find all direct matches, separating by priority
  glossaryData.forEach(term => {
    // Check for name match (highest priority)
    if (term.term && term.term.toLowerCase().includes(lowerQuery)) {
      nameMatches.push(term);
    }
    // Check for content match if not already added as a name match
    else if (isContentMatch(term, lowerQuery)) {
      contentMatches.push(term);
    }
  });
  
  // Step 2: Add ancestors (parent terms and their parents) for context
  [...nameMatches, ...contentMatches].forEach(term => {
    if (term.breadcrumbPath && term.breadcrumbPath.length > 0) {
      // Add all ancestors in the breadcrumb path
      term.breadcrumbPath.forEach(ancestorId => {
        const ancestor = findTermById(ancestorId);
        if (ancestor) {
          ancestorTerms.add(ancestor);
        }
      });
    }
    
    // Also add direct parent
    if (term.parentTerm) {
      const parent = findTermById(term.parentTerm);
      if (parent) {
        ancestorTerms.add(parent);
      }
    }
  });
  
  // Combine matches with ancestors in priority order
  // 1. Name matches first
  // 2. Content matches next
  // 3. Context/ancestor terms last
  const results = [
    ...nameMatches,
    ...contentMatches,
    ...Array.from(ancestorTerms).filter(term => 
      !nameMatches.includes(term) && !contentMatches.includes(term)
    )
  ];
  
  return results;
};

/**
 * Helper function to check if a term has content that matches the search query
 * (excluding the term name which is checked separately for priority ordering)
 */
function isContentMatch(term, query) {
  if (!term) return false;
  
  // Check Māori term
  if (term.maoriTerm && term.maoriTerm.toLowerCase().includes(query)) return true;
  
  // Check short definition
  if (term.shortDefinition && term.shortDefinition.toLowerCase().includes(query)) return true;
  
  // Check long definition
  if (term.longDefinition && term.longDefinition.toLowerCase().includes(query)) return true;
  
  // Check examples
  if (term.examples && term.examples.length > 0) {
    for (const example of term.examples) {
      if ((example.maori && example.maori.toLowerCase().includes(query)) ||
          (example.english && example.english.toLowerCase().includes(query)) ||
          (example.explanation && example.explanation.toLowerCase().includes(query))) {
        return true;
      }
    }
  }
  
  // Check related terms (ids)
  if (term.relatedTerms && term.relatedTerms.length > 0) {
    if (term.relatedTerms.some(id => id.toLowerCase().includes(query))) {
      return true;
    }
  }
  
  return false;
}