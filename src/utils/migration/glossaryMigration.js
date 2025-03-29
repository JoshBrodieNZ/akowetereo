/**
 * Utility functions for migrating glossary terms from the old format to the new format with flexible elements
 */

/**
 * Migrates a glossary term from the old format to the new flexible elements format
 * 
 * @param {Object} oldTerm - The glossary term in the old format
 * @returns {Object} - The migrated term with the new flexible elements format
 */
export function migrateGlossaryTerm(oldTerm) {
  if (!oldTerm) return null;
  
  // Create a deep copy to avoid modifying the original
  const termCopy = JSON.parse(JSON.stringify(oldTerm));
  
  // Check if the term already has elements (already migrated)
  if (termCopy.elements) {
    console.log(`Term ${termCopy.id} already has elements array, no migration needed`);
    return termCopy;
  }
  
  const elements = [];
  
  // Migrate longDefinition to a text element
  if (termCopy.longDefinition) {
    elements.push({
      type: 'text',
      content: termCopy.longDefinition
    });
  }
  
  // Migrate examples to example elements
  if (termCopy.examples && termCopy.examples.length > 0) {
    termCopy.examples.forEach(example => {
      elements.push({
        type: 'example',
        maori: example.maori,
        english: example.english,
        explanation: example.explanation,
        breakdown: example.breakdown // Keep breakdown if it exists
      });
    });
  }
  
  // Create the new term object with elements
  const newTerm = {
    id: termCopy.id,
    term: termCopy.term,
    maoriTerm: termCopy.maoriTerm,
    shortDefinition: termCopy.shortDefinition,
    validated: termCopy.validated || false,
    elements: elements,
    relatedTerms: termCopy.relatedTerms || []
  };
  
  // Preserve additional fields that should be kept
  const fieldsToPreserve = [
    'categoryInfo',
    'categoryTitle',
    'breadcrumbPath',
    'parentTerm',
    'hierarchyLevel',
    'isParent',
    'childTerms'
  ];
  
  fieldsToPreserve.forEach(field => {
    if (termCopy[field] !== undefined) {
      newTerm[field] = termCopy[field];
    }
  });
  
  return newTerm;
}

/**
 * Migrates an array of glossary terms from the old format to the new flexible elements format
 * 
 * @param {Array} terms - Array of glossary terms in the old format
 * @returns {Array} - Array of migrated terms with the new flexible elements format
 */
export function migrateGlossaryTerms(terms) {
  if (!terms || !Array.isArray(terms)) return [];
  
  return terms.map(term => migrateGlossaryTerm(term));
}

/**
 * Detects if a glossary term is in the old format (without elements array)
 * 
 * @param {Object} term - The glossary term to check
 * @returns {boolean} - True if the term is in the old format
 */
export function isOldFormatTerm(term) {
  return term && !term.elements && !!term.longDefinition;
}

/**
 * Detects if an array of glossary terms contains any in the old format
 * 
 * @param {Array} terms - Array of glossary terms to check
 * @returns {boolean} - True if any term is in the old format
 */
export function hasOldFormatTerms(terms) {
  if (!terms || !Array.isArray(terms)) return false;
  
  return terms.some(term => isOldFormatTerm(term));
}