import React from 'react';
import MarkdownWithGlossary from './MarkdownWithGlossary';
import Footnotes from './Footnotes';

/**
 * Test component for the new MarkdownWithGlossary implementation
 */
const MarkdownWithGlossaryTest = () => {
  // Test content with various link formats
  const testContent = `
# Testing Markdown with Glossary Links

This paragraph contains a [[ref|glossary term|kianga]] link and these vocabulary links: [[vocab|common verbs|vocab-verbs]] or [[vocab|colors|vocab-colors]]. Click any of these to see them in action.

Here's a term that doesn't exist: [[ref|non-existent term|nonexistent-term]].

## Māori Text Highlighting

This is regular text, but {{this is marked as Māori text}}. You can use it inline for things like {{te reo Māori}} or {{Aotearoa}}.

## Table Test

| Term | Explanation |
|------|-------------|
| [[ref|Verb|tuumahi]] | A word that describes an action |
| [[ref|Noun|tuuingoa]] | A word that names a person, place, or thing |
| [[ref|Adjective|tuahua]] | A word that describes a noun |

## Word Link Test

Here is a link to a specific word: [[word|kiore|w-kiore]]. Click it to see the popover details.

## Code Block Test

\`\`\`javascript
// This is a code block
function test() {
  console.log("Testing code blocks");
}
\`\`\`

## Blockquote Test

> This is a blockquote with a [[ref|glossary term|rerenga]] inside it.

## List Test

* Item 1 with [[ref|term|tuumahi]]
* Item 2 with [[vocab|vocabulary|vocab-colors]]
* Item 3 with regular text

## Citation Test

This is a sentence with a citation.[[cite|45|resource-9781775502036]] You can also have multiple citations in one sentence.[[cite|67|resource-9781775502036]][[cite|123|resource-9780473208738]]

Here's a citation to a non-existent resource.[[cite|99|nonexistent-resource]]
  `;

  return (
    <div className="test-container" style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>MarkdownWithGlossary Test</h1>
      <p>This component tests the new implementation of MarkdownWithGlossary that uses a React-friendly approach.</p>
      
      <div style={{ padding: '15px', backgroundColor: '#f0f8ff', borderRadius: '5px', marginBottom: '20px', border: '1px solid #add8e6' }}>
        <h3 style={{ marginTop: 0 }}>How to Use This Test:</h3>
        <ul>
          <li><strong>Glossary terms</strong> (with ⓘ icon) - Click to open the glossary sidebar</li>
          <li><strong>Vocabulary lists</strong> (with 📚 icon) - Click to navigate to that vocabulary list</li>
          <li><strong>Specific Words</strong> (with 📝 icon) - Click to see word details in a popover</li>
          <li>To return to this test page after viewing a vocabulary list, use the browser's back button</li>
        </ul>
      </div>
      
      <div className="test-card" style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px', marginTop: '20px' }}>
        <MarkdownWithGlossary text={testContent} />
      </div>
      
      {/* Footnotes section */}
      <Footnotes />
      
      <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#f5f5f5', borderRadius: '4px' }}>
        <h3>Original Markdown Source:</h3>
        <pre style={{ whiteSpace: 'pre-wrap', overflow: 'auto' }}>
          {testContent}
        </pre>
      </div>
    </div>
  );
};

export default MarkdownWithGlossaryTest;