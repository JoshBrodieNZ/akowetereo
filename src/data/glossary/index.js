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
import tumahiAhua from './terms/tumahi-ahua'
import pumahi from './terms/pumahi';
import tumahiWhiti from './terms/tumahi-whiti';
import aOCategories from './terms/a-o-categories';
import kianga from './terms/kianga';
import rerenga from './terms/rerenga';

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
  pumahi,
  tumahiWhiti,
  aOCategories,
  kianga,
  rerenga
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