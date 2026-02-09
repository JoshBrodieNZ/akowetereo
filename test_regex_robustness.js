
const processCustomLinks = (markdown) => {
    if (!markdown || typeof markdown !== 'string') return '';
    
    // Pattern from current MarkdownWithGlossary.js
    const linkPattern = /\[\[\s*(ref|vocab|word|resource)\s*(?:\\?\||&#124;)\s*(.*?)\s*(?:\\?\||&#124;)\s*(.*?)\s*\]\]/g;
    
    let processed = markdown.replace(linkPattern, (match, type, display, id) => {
      return `[${display}](#${type}:${id.trim()})`;
    });

    return processed;
};

// Simulation of Tiptap breaking things
const inputs = [
  "| [[ref|Term|id]] | Normal |",
  "| \\[less\\[ref|Term|id\\]\\] | Escaped Brackets |",
  "| \\\\[\\\\[ref|Term|id\\\\]\\\\] | Double Escaped Brackets |"
];

console.log("Processing outputs:");
inputs.forEach(input => {
  const processed = processCustomLinks(input);
  // Count pipes in the processed string
  const pipeCount = (processed.match(/\|/g) || []).length;
  console.log(`\nInput: ${input}`);
  console.log(`Processed: ${processed}`);
  console.log(`Pipes: ${pipeCount} (Expected 3 for valid table)`);
  if (pipeCount > 3) console.log("FAILED: Too many pipes, table will break");
});
