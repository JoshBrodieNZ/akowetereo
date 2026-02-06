/**
 * Utility functions for formatting and encoding JavaScript code in debug tools
 */

/**
 * Converts a JavaScript object to a formatted JavaScript code string
 * that can be used directly in code (not JSON).
 * 
 * @param {Object} obj - The object to convert
 * @param {Object} options - Formatting options
 * @param {boolean} options.exportDefault - Whether to wrap in export default
 * @param {string} options.comment - Optional comment to add at the top
 * @param {number} options.indent - Indentation level (number of spaces)
 * @returns {string} Formatted JavaScript code
 */
export const formatObjectToJsCode = (obj, options = {}) => {
  const { 
    exportDefault = false, 
    comment = null,
    indent = 2
  } = options;
  
  // First convert to JSON with proper spacing
  const jsonStr = JSON.stringify(obj, null, indent);
  
  // Convert JSON to JS object syntax (remove quotes from valid JS identifier property names)
  // Only remove quotes from property names that are valid JavaScript identifiers
  let jsCode = jsonStr.replace(/"([a-zA-Z_$][a-zA-Z0-9_$]*)":/g, '$1:');
  
  // Properly format string values with appropriate quote style and escaping
  jsCode = formatStringValues(jsCode);
  
  // Wrap with export default if requested
  if (exportDefault) {
    jsCode = `export default ${jsCode};`;
  }
  
  // Add comment if provided
  if (comment) {
    jsCode = `// ${comment}\n${jsCode}`;
  }
  
  return jsCode;
};

/**
 * Formats string values in JavaScript code, ensuring proper escaping of quotes
 * and using appropriate quote style (backticks for multiline, quotes for single line)
 * 
 * @param {string} jsCode - JavaScript code to format
 * @returns {string} Formatted JavaScript code
 */
export const formatStringValues = (jsCode) => {
  // Use a more robust and simpler approach to string formatting
  // by replacing each string value individually
  
  // Pattern to match JSON string values (including possible escaped characters)
  const stringPattern = /"((?:\\.|[^"\\])*?)"/g;
  
  return jsCode.replace(stringPattern, (match, capturedStr) => {
    // Unescape the JSON string to get the actual content
    const unescapedStr = JSON.parse(`"${capturedStr}"`);
    
    if (unescapedStr.includes('\n')) {
      // For multiline strings, format to ensure proper Markdown rendering
      // 1. Replace any trailing spaces at the end of lines
      let formattedStr = unescapedStr.replace(/[ \t]+$/gm, '');
      
      // 2. Ensure consistent indentation for lists
      formattedStr = formattedStr.replace(/^(\s*)-\s+/gm, '$1* ');
      
      // 3. Ensure proper spacing for markdown lists
      formattedStr = formattedStr.replace(/^(\d+)\.\s+/gm, '$1. ');
      
      // 4. Ensure double newlines between paragraphs and list items
      formattedStr = formattedStr.replace(/\n\n\n+/g, '\n\n');
      
      // 5. Use backticks and preserve the newlines
      return `\`${formattedStr.replace(/`/g, '\\`')}\``;
    } else if (unescapedStr.includes("'") && !unescapedStr.includes('"')) {
      // If string contains single quotes but not double quotes, use double quotes
      return `"${unescapedStr.replace(/"/g, '\\"')}"`;
    } else {
      // Default to single quotes for regular strings
      return `'${unescapedStr.replace(/'/g, "\\'")}'`;
    }
  });
};

/**
 * Specialized formatter for exercises which have a specific structure
 * 
 * @param {Object} exercise - The exercise object to format
 * @returns {string} Formatted JavaScript code
 */
export const formatExerciseToJsCode = (exercise) => {
  if (!exercise) return '';
  
  return formatObjectToJsCode(exercise, {
    comment: `Exercise: ${exercise.title}`,
    exportDefault: true
  });
};

/**
 * Specialized formatter for lessons which have a specific structure
 * 
 * @param {Object} lesson - The lesson object to format
 * @returns {string} Formatted JavaScript code
 */
export const formatLessonToJsCode = (lesson) => {
  if (!lesson) return '';
  
  return formatObjectToJsCode(lesson, {
    comment: `Lesson: ${lesson.title}`,
    exportDefault: true
  });
};

/**
 * Specialized formatter for grammar terms which have a specific structure
 * 
 * @param {Object} term - The grammar term object to format
 * @returns {string} Formatted JavaScript code
 */
export const formatGrammarTermToJsCode = (term) => {
  if (!term) return '';
  
  // Ensure maoriTerm and shortDefinition are properly set to prevent confusion
  const processedTerm = {...term};
  processedTerm.maoriTerm = processedTerm.maoriTerm || '';
  processedTerm.shortDefinition = processedTerm.shortDefinition || '';
  
  // We already made a copy above with maoriTerm and shortDefinition fixes
  
  // Remove hierarchy-related properties that are now derived from the central hierarchy
  delete processedTerm.isParent;
  delete processedTerm.childTerms;
  delete processedTerm.hierarchyLevel;
  delete processedTerm.breadcrumbPath;
  delete processedTerm.parentTerm;
  delete processedTerm.categoryTitle; // This property is used for display but not needed for hierarchy
  
  // Handle both old and new format terms
  if (processedTerm.longDefinition && !processedTerm.elements) {
    // Old format with longDefinition - normalize formatting
    let longDef = processedTerm.longDefinition;
    
    // 1. Replace triple spaces (used for line breaks)
    longDef = longDef.replace(/\s{3,}/g, ' ');
    
    // 2. Normalize list formatting
    longDef = longDef.replace(/^-\s+/gm, '* ');
    longDef = longDef.replace(/^(\d+)\.\s+/gm, '$1. ');
    
    // 3. Ensure proper spacing for markdown lists and paragraphs
    longDef = longDef.replace(/\n\n\n+/g, '\n\n');
    
    // Update the term with fixed longDefinition
    processedTerm.longDefinition = longDef;
  } else if (processedTerm.elements) {
    // New format with elements - format each element's content
    processedTerm.elements = processedTerm.elements.map(element => {
      if (element.content && typeof element.content === 'string') {
        // Format content fields in text, explanation, and note elements
        let content = element.content;
        
        // 1. Replace triple spaces (used for line breaks)
        content = content.replace(/\s{3,}/g, ' ');
        
        // 2. Normalize list formatting
        content = content.replace(/^-\s+/gm, '* ');
        content = content.replace(/^(\d+)\.\s+/gm, '$1. ');
        
        // 3. Ensure proper spacing for markdown lists and paragraphs
        content = content.replace(/\n\n\n+/g, '\n\n');
        
        return { ...element, content };
      }
      return element;
    });
  }
  
  return formatObjectToJsCode(processedTerm, {
    comment: `${term.term}${term.maoriTerm ? ` (${term.maoriTerm})` : ''} glossary term`,
    exportDefault: true
  });
};

/**
 * Specialized formatter for vocabulary lists which have a specific structure
 * 
 * @param {Object} vocabList - The vocabulary list object to format
 * @returns {string} Formatted JavaScript code
 */
export const formatVocabListToJsCode = (vocabList) => {
  if (!vocabList) return '';
  
  return formatObjectToJsCode(vocabList, {
    comment: `Vocabulary List: ${vocabList.title}`,
    exportDefault: true
  });
};

/**
 * Specialized formatter for vocabulary words which have a specific structure
 * 
 * @param {Object} word - The vocabulary word object to format
 * @returns {string} Formatted JavaScript code
 */
export const formatVocabWordToJsCode = (word) => {
  if (!word) return '';
  
  return formatObjectToJsCode(word, {
    comment: `Word: ${word.maori} - ${word.english}`,
    exportDefault: true
  });
};

/**
 * Converts a JavaScript object to a formatted JSON string
 * 
 * @param {Object} obj - The object to convert
 * @returns {string} Formatted JSON string
 */
export const formatObjectToJson = (obj) => {
  return JSON.stringify(obj, null, 2);
};

/**
 * Specialized JSON formatter for exercises
 * 
 * @param {Object} exercise - The exercise object to format
 * @returns {string} Formatted JSON string
 */
export const formatExerciseToJson = (exercise) => {
  if (!exercise) return '';
  return formatObjectToJson(exercise);
};

/**
 * Specialized JSON formatter for lessons
 * 
 * @param {Object} lesson - The lesson object to format
 * @returns {string} Formatted JSON string
 */
export const formatLessonToJson = (lesson) => {
  if (!lesson) return '';
  return formatObjectToJson(lesson);
};

/**
 * Specialized JSON formatter for grammar terms
 * 
 * @param {Object} term - The grammar term object to format
 * @returns {string} Formatted JSON string
 */
export const formatGrammarTermToJson = (term) => {
  if (!term) return '';
  
  // Ensure maoriTerm and shortDefinition are properly set to prevent confusion
  const processedTerm = {...term};
  processedTerm.maoriTerm = processedTerm.maoriTerm || '';
  processedTerm.shortDefinition = processedTerm.shortDefinition || '';
  
  // Remove hierarchy-related properties that are now derived from the central hierarchy
  delete processedTerm.isParent;
  delete processedTerm.childTerms;
  delete processedTerm.hierarchyLevel;
  delete processedTerm.breadcrumbPath;
  delete processedTerm.parentTerm;
  delete processedTerm.categoryTitle; 
  
  // Handle both old and new format terms
  if (processedTerm.longDefinition && !processedTerm.elements) {
    // Old format with longDefinition - normalize formatting
    let longDef = processedTerm.longDefinition;
    longDef = longDef.replace(/\s{3,}/g, ' ');
    longDef = longDef.replace(/^-\s+/gm, '* ');
    longDef = longDef.replace(/^(\d+)\.\s+/gm, '$1. ');
    longDef = longDef.replace(/\n\n\n+/g, '\n\n');
    processedTerm.longDefinition = longDef;
  } else if (processedTerm.elements) {
    // New format with elements - format each element's content
    processedTerm.elements = processedTerm.elements.map(element => {
      if (element.content && typeof element.content === 'string') {
        let content = element.content;
        content = content.replace(/\s{3,}/g, ' ');
        content = content.replace(/^-\s+/gm, '* ');
        content = content.replace(/^(\d+)\.\s+/gm, '$1. ');
        content = content.replace(/\n\n\n+/g, '\n\n');
        return { ...element, content };
      }
      return element;
    });
  }
  
  return formatObjectToJson(processedTerm);
};

/**
 * Specialized JSON formatter for ALL grammar terms
 * 
 * @param {Array} terms - The array of grammar term objects to format
 * @returns {string} Formatted JSON string
 */
export const formatAllGrammarTermsToJson = (terms) => {
  if (!terms || !Array.isArray(terms)) return '[]';
  
  const processedTerms = terms.map(term => {
    // specific cleaning logic for each term
    const processedTerm = {...term};
    processedTerm.maoriTerm = processedTerm.maoriTerm || '';
    processedTerm.shortDefinition = processedTerm.shortDefinition || '';
    
    // Remove hierarchy-related properties
    delete processedTerm.isParent;
    delete processedTerm.childTerms;
    delete processedTerm.hierarchyLevel;
    delete processedTerm.breadcrumbPath;
    delete processedTerm.parentTerm;
    delete processedTerm.categoryTitle; 
    
    // Handle markdown formatting normalization
    if (processedTerm.longDefinition && !processedTerm.elements) {
      let longDef = processedTerm.longDefinition;
      longDef = longDef.replace(/\s{3,}/g, ' ');
      longDef = longDef.replace(/^-\s+/gm, '* ');
      longDef = longDef.replace(/^(\d+)\.\s+/gm, '$1. ');
      longDef = longDef.replace(/\n\n\n+/g, '\n\n');
      processedTerm.longDefinition = longDef;
    } else if (processedTerm.elements) {
      processedTerm.elements = processedTerm.elements.map(element => {
        if (element.content && typeof element.content === 'string') {
          let content = element.content;
          content = content.replace(/\s{3,}/g, ' ');
          content = content.replace(/^-\s+/gm, '* ');
          content = content.replace(/^(\d+)\.\s+/gm, '$1. ');
          content = content.replace(/\n\n\n+/g, '\n\n');
          return { ...element, content };
        }
        return element;
      });
    }
    return processedTerm;
  });
  
  return formatObjectToJson(processedTerms);
};

/**
 * Specialized JSON formatter for vocabulary lists
 * 
 * @param {Object} vocabList - The vocabulary list object to format
 * @returns {string} Formatted JSON string
 */
export const formatVocabListToJson = (vocabList) => {
  if (!vocabList) return '';
  return formatObjectToJson(vocabList);
};

/**
 * Specialized JSON formatter for vocabulary words map
 * 
 * @param {Object} wordsMap - The vocabulary words object map to format
 * @returns {string} Formatted JSON string
 */
export const formatVocabWordsMapToJson = (wordsMap) => {
  if (!wordsMap) return '';
  
  // Sort keys alphabetically to ensure consistent output order
  // This constructs a new object with keys inserted in alphabetical order
  const sortedKeys = Object.keys(wordsMap).sort();
  const sortedMap = {};
  
  sortedKeys.forEach(key => {
    sortedMap[key] = wordsMap[key];
  });
  
  return formatObjectToJson(sortedMap);
};