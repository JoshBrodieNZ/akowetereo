// This file dynamically imports all glossary term modules and exports them as an array

// Import existing glossary terms with Māori filenames
import nounPhrase from './terms/kianga-tuingoa';
import verbPhrase from './terms/kianga-tumahi';
import prepositionalPhrase from './terms/kianga-puhono';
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
import pumahiTamAi from './terms/ai';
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
import sentenceConstituents from './terms/sentence-constituents';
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
import demonstrativeDeterminers from './terms/demonstrative-determiners';
import demonstrativePronouns from './terms/demonstrative-pronouns';
import aneiAnaAra from './terms/anei-ana-ara';
import koneiKonaKora from './terms/konei-kona-kora';
import adverbialParticles from './terms/adverbial-particles';
import adverbialManner from './terms/adverbial-manner';
import adverbialMannerKe from './terms/ke';
import adverbialMannerKau from './terms/kau';
import adverbialMannerNoa from './terms/noa';
import adverbialMannerRawa from './terms/rawa';
import adverbialMannerTonu from './terms/tonu';
import adverbialDirectional from './terms/adverbial-directional';
import adverbialDirectionalMai from './terms/mai';
import adverbialDirectionalAtu from './terms/atu';
import adverbialDirectionalAke from './terms/ake';
import adverbialDirectionalIho from './terms/iho';
import adverbialEmphatic from './terms/adverbial-emphatic';
import adverbialEmphaticAno from './terms/ano';
import adverbialEmphaticHoki from './terms/hoki';
import adverbialEmphaticKoia from './terms/koia';
import adverbialEmphaticKoa from './terms/koa';
import adverbialEmphaticRapea from './terms/rapea';
/**
 * Glossary terms hierarchy structure
 * 
 * This structure defines the nesting relationships between grammatical terms.
 * Each entry in the object represents a parent term with an array of child terms.
 * The hierarchy is used to generate the breadcrumbs, determine parent/child relationships,
 * and display the hierarchy in the grammar reference.
 *
 * Format: { [parentId]: [childId1, childId2, ...] }
 *
 * IMPORTANT: This hierarchy is defined as a tree where:
 * - Level 0: Root terms with no parent (tumu, sentence-structure, punga) 
 * - Level 1: Direct children of root terms
 * - Level 2+: Subsequent levels of nesting
 */
export const termsHierarchy = {
  // Root level categories (Level 0 - top of hierarchy) 
  'tumu': ['tuingoa', 'tumahi', 'tuahua', 'tupatai'],
  'sentence-constituents': ['aho', 'kianga', 'rerenga'],
  'punga': ['puingoa', 'pumahi', 'puhono', 'puwahi', 'adverbial-particles', 'puhea', 'puriro'],
  
  // Level 1 categories (children of root terms)
  'tuingoa': ['tuwahi','tukapi'],
  'tumahi': ['tumahi-whiti', 'tumahi-poro', 'tumahi-ahua', 'tumahi-oti', 'verb-classification'],
  'tuahua': [], // Has no child terms currently
  'tupatai': [], // Has no child terms currently
  'tukapi': ['tukapi-riro', 'demonstrative-pronouns'], // Has tukapi-riro as a child term
  
  'kianga': ['kianga-tuingoa', 'kianga-tumahi', 'kianga-puhono', 'kianga-tuke', 'kianga-tuahua'],
  'rerenga': [
    'verbal-sentence', 'nominal-sentence', // Direct mappings
    'reremama', 'rerepuhui', 'rerehaoho', 'rerehanga', 'rerepātai', 'rerewhakahau', 'rerepatai'
  ],
  'aho': ['aho-motuhake', 'aho-whakawhirinaki', 'predicate-subject-comment'],
  'sentence-components': [],
  
  // Children of punga (particles) - Level 1
  'puingoa': ['pumau'],
  'pumahi': ['ai'],
  'puwahi': [], 
  'puanga': [], // No longer used - replaced by adverbial-directional
  'adverbial-particles': ['adverbial-manner', 'adverbial-directional', 'adverbial-emphatic'],
  'adverbial-manner': ['ke', 'kau', 'noa', 'rawa', 'tonu'],
  'adverbial-directional': ['mai', 'atu', 'ake', 'iho'],
  'adverbial-emphatic': ['ano', 'hoki', 'koia', 'koa', 'rapea'],
  'puhea': [], 
  'puhono': ['puriro'],
  'puriro': [],
  
  
  
  // Level 2 categories (grandchildren of root terms)
  // Children of aho (level 1 under sentence-structure)
  'aho-whakawhirinaki': ['aho-tuingoa', 'aho-tuke', 'aho-whakamahuki'],
  
  // Children of puingoa (level 1 under punga)
  'pumau': ['demonstrative-determiners', 'putohu'],
  
  // Additional relationships based on term files
  'verbal-sentence': [], // rerenga-mahi
  'nominal-sentence': [], // rerenga-ingoa
  'kianga-tuingoa': [], // Noun phrases
  'kianga-tumahi': [], // Verb phrases
  'kianga-puhono': [] // Prepositional phrases
};

/**
 * ID mapping for terms where the variable name doesn't match the term ID
 * This helps the system understand which terms correspond to which IDs in the hierarchy
 */
const termIdMapping = {
  // Map imported variable names to their actual term IDs
  nounPhrase: 'kianga-tuingoa',
  verbPhrase: 'kianga-tumahi',
  prepositionalPhrase: 'kianga-puhono',
  sentenceConstituents: 'sentence-constituents',
  verbalSentence: 'verbal-sentence',
  nominalSentence: 'nominal-sentence',
  tukapiRiro: 'tukapi-riro',
  tumahiAhua: 'tumahi-ahua',
  tumahiPoro: 'tumahi-poro',
  tumahiOti: 'tumahi-oti',
  verbClassification: 'verb-classification',
  tumahiWhiti: 'tumahi-whiti',
  ai: 'ai',
  aOCategories: 'a-o-categories',
  ahoMotuhake: 'aho-motuhake',
  ahoWhakawhirinaki: 'aho-whakawhirinaki',
  ahoTuingoa: 'aho-tuingoa',
  ahoTuke: 'aho-tuke',
  ahoWhakamahuki: 'aho-whakamahuki',
  predicateSubjectComment: 'predicate-subject-comment',
  reremama: 'reremama',
  rerepuhui: 'rerepuhui',
  rerehaoho: 'rerehaoho',
  rerehanga: 'rerehanga',
  rerepātai: 'rerepātai',
  rerewhakahau: 'rerewhakahau',
  demonstrativePronouns: 'demonstrative-pronouns',
  aneiAnaAra: 'anei-ana-ara',
  koneiKonaKora: 'konei-kona,kora',
  adverbialParticles: 'adverbial-particles',
  adverbialManner: 'adverbial-manner',
  adverbialMannerKe: 'ke',
  adverbialMannerKau: 'kau',
  adverbialMannerNoa: 'noa',
  adverbialMannerRawa: 'rawa',
  adverbialMannerTonu: 'tonu',
  adverbialDirectional: 'adverbial-directional',
  adverbialDirectionalMai: 'mai',
  adverbialDirectionalAtu: 'atu',
  adverbialDirectionalAke: 'ake',
  adverbialDirectionalIho: 'iho',
  adverbialEmphatic: 'adverbial-emphatic',
  adverbialEmphaticAno: 'ano',
  adverbialEmphaticHoki: 'hoki',
  adverbialEmphaticKoia: 'koia',
  adverbialEmphaticKoa: 'koa',
  adverbialEmphaticRapea: 'rapea',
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
  nounPhrase,
  verbPhrase,
  prepositionalPhrase,
  verbalSentence,
  nominalSentence,
  sentenceConstituents,
  
  // New grammatical terms
  tumu,
  punga,
  tuingoa,
  tuwahi,
  tukapi,
  tukapiRiro,
  demonstrativePronouns,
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
  demonstrativeDeterminers,
  
  // Sentence structure hierarchy terms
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
  rerewhakahau,
  aneiAnaAra,
  koneiKonaKora,
  adverbialParticles,
  adverbialManner,
  adverbialMannerKe,
  adverbialMannerKau,
  adverbialMannerNoa,
  adverbialMannerRawa,
  adverbialMannerTonu,
  adverbialDirectional,
  adverbialDirectionalMai,
  adverbialDirectionalAtu,
  adverbialDirectionalAke,
  adverbialDirectionalIho,
  adverbialEmphatic,
  adverbialEmphaticAno,
  adverbialEmphaticHoki,
  adverbialEmphaticKoia,
  adverbialEmphaticKoa,
  adverbialEmphaticRapea,
];
/**
 * Find a term by ID
 * @param {string} id - The term ID to find
 * @returns {Object|undefined} - The term object if found, undefined otherwise
 */
export const findTermById = (id) => {
  if (!id) return undefined;
  return glossaryData.find(term => term.id === id);
};

/**
 * Check if a term is a parent term according to the hierarchy
 * @param {string} termId - The term ID to check
 * @returns {boolean} - True if the term is a parent in the hierarchy
 */
export const isParentTerm = (termId) => {
  return !!termsHierarchy[termId] && termsHierarchy[termId].length > 0;
};

/**
 * Get all child IDs for a parent term from the hierarchy
 * @param {string} parentId - The parent term ID
 * @returns {Array} - Array of child term IDs
 */
export const getChildIds = (parentId) => {
  if (!parentId) return [];
  return termsHierarchy[parentId] || [];
};

/**
 * Get all child terms for a parent term
 * @param {string} parentId - The parent term ID
 * @returns {Array} - Array of child term objects
 */
export const getChildTerms = (parentId) => {
  const childIds = getChildIds(parentId);
  return glossaryData.filter(term => childIds.includes(term.id));
};

/**
 * Find the parent ID of a term from the hierarchy
 * @param {string} childId - The child term ID
 * @returns {string|null} - Parent term ID or null if no parent
 */
export const findParentId = (childId) => {
  if (!childId) return null;
  // First check if we need to map the ID (for terms with different import names vs IDs)
  const idToCheck = childId;
  
  for (const [parentId, children] of Object.entries(termsHierarchy)) {
    if (children.includes(idToCheck)) {
      return parentId;
    }
  }
  return null;
};

/**
 * Get the parent term for a child term
 * @param {string} childId - The child term ID
 * @returns {Object|null} - The parent term object if found, null otherwise
 */
export const getParentTerm = (childId) => {
  const parentId = findParentId(childId);
  return parentId ? findTermById(parentId) : null;
};

/**
 * Get all ancestor IDs for a term (the full path from root to the term)
 * @param {string} termId - The term ID
 * @returns {Array} - Array of ancestor term IDs in order from top to bottom
 */
export const getAncestorIds = (termId) => {
  const result = [];
  let currentId = termId;
  
  // Prevent infinite loops
  const maxDepth = 10;
  let depth = 0;
  
  while (depth < maxDepth) {
    const parentId = findParentId(currentId);
    if (!parentId) break;
    
    result.unshift(parentId); // Add to beginning of array
    currentId = parentId;
    depth++;
  }
  
  return result;
};

/**
 * Get the full ancestor path for a term
 * @param {string} termId - The term ID to find ancestors for
 * @returns {Array} - Array of ancestor term objects in order from top to bottom
 */
export const getAncestorPath = (termId) => {
  const ancestorIds = getAncestorIds(termId);
  return ancestorIds.map(id => findTermById(id));
};

/**
 * Get all descendant terms for a parent term at any level
 * @param {string} parentId - The parent term ID
 * @returns {Array} - Array of all descendant term objects
 */
export const getAllDescendants = (parentId) => {
  if (!parentId || !termsHierarchy[parentId]) return [];
  
  // Get immediate children  
  const childIds = termsHierarchy[parentId] || [];
  const descendants = [...childIds];
  
  // Get descendants of each child recursively
  childIds.forEach(childId => {
    if (childId) {
      const childDescendants = getAllDescendants(childId);
      descendants.push(...childDescendants);
    }
  });
  
  // Return unique descendants as term objects
  return [...new Set(descendants)].map(id => findTermById(id)).filter(Boolean);
};

/**
 * Calculate the hierarchy level for a term based on its position in the hierarchy
 * @param {string} termId - The term ID
 * @returns {number} - The hierarchy level (0 = root level with no parents)
 */
export const getHierarchyLevel = (termId) => {
  // The number of ancestors determines the level
  // Level 0: Root terms (like tumu, sentence-structure) - no ancestors
  // Level 1: Direct children of root terms - 1 ancestor
  // Level 2+: Further nested terms - 2+ ancestors
  return getAncestorIds(termId).length;
};

/**
 * Group terms by hierarchy level
 * @returns {Object} - Object with keys for each level containing arrays of terms
 */
export const getTermsByHierarchyLevel = () => {
  const result = {};
  
  glossaryData.forEach(term => {
    const level = getHierarchyLevel(term.id);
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
    // Get ancestor IDs from the hierarchy
    const ancestorIds = getAncestorIds(term.id);
    
    // Add all ancestors
    ancestorIds.forEach(ancestorId => {
      const ancestor = findTermById(ancestorId);
      if (ancestor) {
        ancestorTerms.add(ancestor);
      }
    });
    
    // Also add direct parent
    const parentId = findParentId(term.id);
    if (parentId) {
      const parent = findTermById(parentId);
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
  
  // Check both formats: traditional longDefinition + examples or new flexible elements
  
  // Check old format fields
  if (term.longDefinition && term.longDefinition.toLowerCase().includes(query)) return true;
  
  // Check old format examples
  if (term.examples && term.examples.length > 0) {
    for (const example of term.examples) {
      if ((example.maori && example.maori.toLowerCase().includes(query)) ||
          (example.english && example.english.toLowerCase().includes(query)) ||
          (example.explanation && example.explanation.toLowerCase().includes(query))) {
        return true;
      }
    }
  }
  
  // Check new format elements array
  if (term.elements && term.elements.length > 0) {
    for (const element of term.elements) {
      // Check content in text, explanation, and note elements
      if (element.content && element.content.toLowerCase().includes(query)) {
        return true;
      }
      
      // Check fields in example elements
      if (element.type === 'example') {
        if ((element.maori && element.maori.toLowerCase().includes(query)) ||
            (element.english && element.english.toLowerCase().includes(query)) ||
            (element.explanation && element.explanation.toLowerCase().includes(query))) {
          return true;
        }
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