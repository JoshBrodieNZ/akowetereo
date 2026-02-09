
const processCustomLinks = (markdown) => {
    if (!markdown || typeof markdown !== 'string') return '';
    
    // Improved pattern to handle escaped brackets
    // Matches [[ or \[\[ at start
    // Matches ]] or \]\] at end
    const linkPattern = /(?:\[\[|\\\[\\\[|\\\[)\s*(ref|vocab|word|resource)\s*(?:\\?\||&#124;)\s*(.*?)\s*(?:\\?\||&#124;)\s*(.*?)\s*(?:\]\]|\\\]\\\]|\\\])/g;
    
    let processed = markdown.replace(linkPattern, (match, type, display, id) => {
      return `[${display}](#${type}:${id.trim()})`;
    });

    return processed;
};

// Simulation of Tiptap breaking things
const inputs = [
  "| [[ref|Term|id]] | Normal |",
  "| \\[less\\[ref|Term|id\\]\\] | Escaped Brackets |",
  "| \\[ref|Term|id\\] | Single Escaped Brackets |",
  "| \\\\[\\\\[ref|Term|id\\\\]\\\\] | Double Escaped |"
];

console.log("Processing outputs:");
inputs.forEach(input => {
  const processed = processCustomLinks(input);
  // Count pipes (excluding the table borders, so we check if inner pipes are removed)
  // Original row has 2 border pipes + 2 inner pipes = 4 pipes.
  // Processed row should have 2 border pipes = 2 pipes.
  const pipeCount = (processed.match(/\|/g) || []).length;
  console.log(`\nInput: ${input}`);
  console.log(`Processed: ${processed}`);
  console.log(`Pipes: ${pipeCount} (Expected 2 for clean table row)`);
});
