
const processCustomLinks = (markdown) => {
    if (!markdown || typeof markdown !== 'string') return '';
    
    // Pattern: [[ type | display | id ]]
    // support spaces, escaped pipes
    
    // Updated pattern
    const linkPattern = /\[\[\s*(ref|vocab|word|resource)\s*(?:\\?\||&#124;)\s*(.*?)\s*(?:\\?\||&#124;)\s*(.*?)\s*\]\]/g;
    
    return markdown.replace(linkPattern, (match, type, display, id) => {
      return `[${display}](#${type}:${id})`;
    });
};

const escapeCustomLinks = (markdown) => {
  if (!markdown) return '';
  
  // Updated pattern for finding links to escape
  return markdown.replace(/\[\[\s*(ref|vocab|word|resource).*?\]\]/g, (match) => {
    const unescaped = match
      .replace(/\\\|/g, '|')
      .replace(/&#124;/g, '|');
      
    // escape all pipes
    return unescaped.replace(/\|/g, '\\|');
  });
}

// Test cases
const tests = [
  "[[ref|Term|id]]", 
  "[[ ref | Term | id ]]",      // Spaces everywhere
  "[[ref\\|Term\\|id]]",        // Escaped
  "[[ ref \\| Term \\| id ]]",  // Escaped with spaces
  "| [[ ref | Term | id ]] |",  // Inside table
  "[[ref:Term:id]]",            // Invalid separator (should not match)
];

console.log("--- Process Links (Display) ---");
tests.forEach(test => {
  console.log(`Input: '${test}'`);
  console.log(`Output: '${processCustomLinks(test)}'`);
});

console.log("\n--- Escape Links (Editor) ---");
tests.forEach(test => {
  console.log(`Input: '${test}'`);
  console.log(`Output: '${escapeCustomLinks(test)}'`);
});
