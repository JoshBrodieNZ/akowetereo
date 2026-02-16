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
    longDef = longDef.replace(/[ \t]{3,}/g, ' ');
    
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
      if (element.content && typeof element.content === 'string' && 
          (element.type === 'text' || element.type === 'explanation' || element.type === 'note' || element.type === 'stub')) {
        // Format content fields in text, explanation, note, and stub elements
        let content = element.content;
        
        // 1. Replace triple spaces (used for line breaks)
        content = content.replace(/[ \t]{3,}/g, ' ');
        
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
    longDef = longDef.replace(/[ \t]{3,}/g, ' ');
    longDef = longDef.replace(/^-\s+/gm, '* ');
    longDef = longDef.replace(/^(\d+)\.\s+/gm, '$1. ');
    longDef = longDef.replace(/\n\n\n+/g, '\n\n');
    processedTerm.longDefinition = longDef;
  } else if (processedTerm.elements) {
    // New format with elements - format each element's content
    processedTerm.elements = processedTerm.elements.map(element => {
      if (element.content && typeof element.content === 'string') {
        let content = element.content;
        content = content.replace(/[ \t]{3,}/g, ' ');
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
      longDef = longDef.replace(/[ \t]{3,}/g, ' ');
      longDef = longDef.replace(/^-\s+/gm, '* ');
      longDef = longDef.replace(/^(\d+)\.\s+/gm, '$1. ');
      longDef = longDef.replace(/\n\n\n+/g, '\n\n');
      processedTerm.longDefinition = longDef;
    } else if (processedTerm.elements) {
      processedTerm.elements = processedTerm.elements.map(element => {
        if (element.content && typeof element.content === 'string') {
          let content = element.content;
          content = content.replace(/[ \t]{3,}/g, ' ');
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

/**
 * Formats the combined glossary structure (hierarchy + content) to JSON
 * 
 * @param {Array} terms - The terms array
 * @param {Object} hierarchy - The hierarchy object
 * @returns {string} Formatted JSON string
 */
export const formatCombinedGlossaryToJson = (terms, hierarchy) => {
  if (!terms || !hierarchy) return '{}';
  
  // Format the terms content first (using existing logic to clean properties)
  const content = JSON.parse(formatAllGrammarTermsToJson(terms));
  
  return formatObjectToJson({
    hierarchy,
    content
  });
};

/**
 * Escapes pipes in custom link syntax [[type|display|id]] to explicit \|
 * This is crucial for Markdown tables where pipes are cell delimiters.
 */
const escapeCustomMarkdownLinks = (text) => {
  if (!text) return '';
  
  // Match the full custom link pattern [[type|...|...]]
  return text.replace(/\[\[\s*(ref|vocab|word|resource).*?\]\]/g, (match) => {
    // First, unescape any existing escaped pipes to normalize
    const unescaped = match
      .replace(/\\\|/g, '|')
      .replace(/&#124;/g, '|');
      
    // Then, escape all pipes to backslash format
    return unescaped.replace(/\|/g, '\\|');
  });
};

/**
 * Formats a grammar term into a Markdown string for documentation purposes
 * 
 * @param {Object} term - The grammar term object to format
 * @param {number} headerLevel - The heading level for the term title (default: 1)
 * @returns {string} Formatted Markdown string
 */
export const formatGrammarTermToMarkdown = (term, headerLevel = 1) => {
  if (!term) return '';
  
  // Ensure header level is valid (1-6)
  const hLevel = Math.min(Math.max(1, headerLevel), 6);
  const heading = '#'.repeat(hLevel);
  
  let md = `${heading} ${term.term}`;
  if (term.maoriTerm) {
    md += ` (${term.maoriTerm})`;
  }
  md += '\n\n';
  
  if (term.shortDefinition) {
    md += `**Definition:** ${escapeCustomMarkdownLinks(term.shortDefinition)}\n\n`;
  }
  
  // Handle Legacy Format
  if (term.longDefinition && !term.elements) {
    md += escapeCustomMarkdownLinks(term.longDefinition);
    return md;
  }
  
  // Handle New Elements Format
  if (term.elements && Array.isArray(term.elements)) {
    term.elements.forEach(element => {
      switch (element.type) {
        case 'text':
          md += `${escapeCustomMarkdownLinks(element.content)}\n\n`;
          break;
          
        case 'explanation':
          if (element.title) {
            // Sub-sections should be 2 levels deeper than the main term title
            // e.g. Term is H1, Explanation Title is H3
            const subHeadingLevel = Math.min(hLevel + 2, 6);
            md += `${'#'.repeat(subHeadingLevel)} ${escapeCustomMarkdownLinks(element.title)}\n\n`;
          }
          md += `${escapeCustomMarkdownLinks(element.content)}\n\n`;
          break;
          
        case 'stub':
          md += `> **Stub:**\n> *${escapeCustomMarkdownLinks(element.content).replace(/\n/g, '\n> ')}*\n\n`;
          break;
          
        case 'note':
          md += `> **Note:**\n> ${escapeCustomMarkdownLinks(element.content).replace(/\n/g, '\n> ')}\n\n`;
          break;

        case 'research':
          md += `> **Research Required:**\n> ${escapeCustomMarkdownLinks(element.content).replace(/\n/g, '\n> ')}\n> \n> [Submit Clarification / Issue](https://github.com/JoshBrodieNZ/akowetereo_data/issues)\n\n`;
          break;
          
        case 'example':
          md += `> **Example:**\n`;
          const maoriText = element.maori || element.sentence || element.text;
          const englishText = element.english || element.translation || element.meaning;
          
          if (maoriText) md += `> *${escapeCustomMarkdownLinks(maoriText)}*\n`;
          if (englishText) md += `> ${escapeCustomMarkdownLinks(englishText)}\n`;
          if (element.explanation) md += `> \n> ${escapeCustomMarkdownLinks(element.explanation)}\n`;
          
          // Placeholder for breakdown if it exists
          if (element.breakdown) {
             md += `> \n> *[Interactive Component: Sentence Analyzer]*\n`;
          }
          md += '\n';
          break;
          
        case 'interactive-sentence':
        case 'interactive-grammar':
        case 'interactive-graph':
        case 'interactive-exercise':
          md += `\n---
**[Interactive Component: ${element.type}]**

*This section contains interactive content that cannot be rendered in static markdown.*

`;
          if (element.sentence) md += `**Sentence:** ${escapeCustomMarkdownLinks(element.sentence)}\n`;
          if (element.translation) md += `**Translation:** ${escapeCustomMarkdownLinks(element.translation)}\n`;
          if (element.question) md += `**Question:** ${escapeCustomMarkdownLinks(element.question)}\n`;
          
          md += '---\n\n';
          break;
          
        default:
          // Fallback for unknown types
          md += `\n*[Unknown Element Type: ${element.type}]*\n\n`;
      }
    });
  }
  
  return md;
};

/**
 * Formats the entire grammar hierarchy into a single Markdown document
 * preserving the structure through heading levels.
 * 
 * @param {Array} terms - All grammar terms
 * @param {Object} hierarchy - The hierarchy structure
 * @returns {string} Combined Markdown string
 */
export const formatFullHierarchyToMarkdown = (terms, hierarchy) => {
  if (!terms || !hierarchy) return '';
  
  let fullMarkdown = '# Full Grammar Glossary\n\n';
  
  // 1. Identify "True Roots" (keys not present as children in any other array)
  const allChildIds = new Set(Object.values(hierarchy).flat());
  const allKeys = Object.keys(hierarchy);
  
  // Roots are keys that are not children of any other key
  // We also include terms that might be "orphans" (no parent, not in hierarchy as key) 
  // but usually we care about the structured content.
  const trueRootKeys = allKeys.filter(key => !allChildIds.has(key));
  
  // Recursive function to process nodes
  const processNode = (termId, level) => {
    const term = terms.find(t => t.id === termId);
    if (!term) return '';
    
    // Format the current term
    let output = formatGrammarTermToMarkdown(term, level);
    output += '\n---\n\n'; // Separator between sections
    
    // Check if it has children
    if (hierarchy[termId] && hierarchy[termId].length > 0) {
      hierarchy[termId].forEach(childId => {
        output += processNode(childId, level + 1);
      });
    }
    
    return output;
  };
  
  // Process each root
  trueRootKeys.forEach(rootId => {
    fullMarkdown += processNode(rootId, 1); // Start roots at H1
  });
  
  return fullMarkdown;
};