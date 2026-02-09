const fs = require('fs');
const path = require('path');

const glossaryPath = path.join(process.cwd(), 'public/data/glossary.json');
const hierarchyPath = path.join(process.cwd(), 'public/data/glossary-hierarchy.json');
const backupPath = path.join(process.cwd(), 'public/data/glossary.backup.json');

try {
  // Backup existing glossary
  if (fs.existsSync(glossaryPath)) {
    fs.copyFileSync(glossaryPath, backupPath);
    console.log('Backed up glossary.json to glossary.backup.json');
  }

  const glossary = JSON.parse(fs.readFileSync(glossaryPath, 'utf8'));
  let hierarchy = {};
  
  if (fs.existsSync(hierarchyPath)) {
    hierarchy = JSON.parse(fs.readFileSync(hierarchyPath, 'utf8'));
  } else {
    console.warn('glossary-hierarchy.json not found, using empty object');
  }

  // Check if glossary is already in new format
  if (!Array.isArray(glossary) && glossary.content && glossary.hierarchy) {
    console.log('Glossary is already in the combined format. Aborting merge.');
    process.exit(0);
  }

  const combined = {
    hierarchy: hierarchy,
    content: glossary
  };

  fs.writeFileSync(glossaryPath, JSON.stringify(combined, null, 2));
  console.log('Merged glossary files successfully into glossary.json.');
} catch (error) {
  console.error('Error merging files:', error);
  process.exit(1);
}
