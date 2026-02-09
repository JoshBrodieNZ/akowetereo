
const processCustomLinks = (markdown) => {
    if (!markdown || typeof markdown !== 'string') return '';
    
    // Pattern 1: [[ref|display text|term-id]] or [[vocab|display text|vocab-id]] or [[word|display text|word-id]]
    
    let processed = markdown;

    // Handle Māori text highlighting {{text}} -> [text](#maori)
    processed = processed.replace(/\{\{(.*?)\}\}/g, (match, text) => {
      return `[${text}](#maori)`;
    });

    // Handle glossary/vocab/word/resource links
    // Support standard pipes |, escaped pipes \|, and HTML entity pipes &#124;
    const linkPattern = /\[\[(ref|vocab|word|resource)(?:\\?\||&#124;)(.*?)(?:\\?\||&#124;)(.*?)\]\]/g;
    processed = processed.replace(linkPattern, (match, type, display, id) => {
      // Create an identifier that includes both the type and ID
      return `[${display}](#${type}:${id})`;
    });

    return processed;
};

// Test cases
const tests = [
  "[[ref|Term|id]]",           // Standard pipes
  "[[ref\\|Term\\|id]]",       // Escaped pipes (literal \ followed by | - double backslash in JS string)
  "[[ref&#124;Term&#124;id]]", // HTML entity
  "| [[ref|Term|id]] |",       // Inside table unescaped
  "| [[ref\\|Term\\|id]] |",   // Inside table escaped
  "[[ref| Ter m | id ]]",      // Spaces around
];

tests.forEach(test => {
  console.log(`Input: ${test}`);
  console.log(`Output: ${processCustomLinks(test)}`);
  console.log('---');
});
