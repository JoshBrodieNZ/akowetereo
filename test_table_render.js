
const processCustomLinks = (markdown) => {
    if (!markdown || typeof markdown !== 'string') return '';
    
    // Exact copy of the regex from MarkdownWithGlossary.js
    const linkPattern = /\[\[\s*(ref|vocab|word|resource)\s*(?:\\?\||&#124;)\s*(.*?)\s*(?:\\?\||&#124;)\s*(.*?)\s*\]\]/g;
    
    let processed = markdown.replace(linkPattern, (match, type, display, id) => {
      return `[${display}](#${type}:${id.trim()})`;
    });

    return processed;
};

// Simulate a markdown table
const input = `
| Term | Description |
|---|---|
| [[ref|Noun|kupu-ingoa]] | A naming word |
| [[ref\\|Verb\\|kupu-mahi]] | A doing word |
| [[ ref | Adjective | kupu-ahua ]] | A describing word |
`;

console.log("Original Input:");
console.log(input);

const processed = processCustomLinks(input);
console.log("\nProcessed Output:");
console.log(processed);

// Simple check if pipes were removed from the links
const lines = processed.trim().split('\n');
const row1 = lines[2]; // | [Noun](#ref:kupu-ingoa) | A naming word |
const pipesInRow1 = (row1.match(/\|/g) || []).length;

console.log(`\nRow 1: ${row1}`);
console.log(`Pipes in Row 1: ${pipesInRow1} (Expected 3: start, middle, end)`);

const row2 = lines[3];
console.log(`Row 2: ${row2}`);
const pipesInRow2 = (row2.match(/\|/g) || []).length;
console.log(`Pipes in Row 2: ${pipesInRow2}`);

const row3 = lines[4];
console.log(`Row 3: ${row3}`);
const pipesInRow3 = (row3.match(/\|/g) || []).length;
console.log(`Pipes in Row 3: ${pipesInRow3}`);
