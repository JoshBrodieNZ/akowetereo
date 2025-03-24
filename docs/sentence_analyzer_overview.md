# Sentence Analyzer Components Overview

## Dual Implementation Pattern

The application contains **two implementations** of the sentence analyzer functionality that should be kept in sync:

1. **Primary Implementation:** `SentenceHighlighter.js` 
   - Used in the main lesson content
   - React-based component with state management
   - Located at: `/src/components/lessons/SentenceHighlighter.js`

2. **Secondary Implementation:** Custom DOM-based version in `GlossaryTermDetail.js`
   - Used in glossary term examples via modal
   - Direct DOM manipulation with inline scripts
   - Located within the `openAnalyzerModal` function in `/src/components/glossary/GlossaryTermDetail.js`

## Why Two Implementations?

The dual implementation exists due to technical constraints encountered when attempting to reuse the React-based SentenceHighlighter within dynamically created modals from the glossary context. To maintain functionality while avoiding component mounting issues, a simplified but feature-equivalent version was created specifically for the glossary context.

## Important: Keeping Implementations in Sync

**When modifying the sentence analyzer functionality, both implementations must be updated to maintain consistency.**

### Changes that require dual updates:

1. **Visual Design:** Any changes to the appearance (colors, spacing, layout)
2. **Interaction Patterns:** How users select levels or elements
3. **Feature Additions:** New capabilities or analysis options
4. **Data Interpretation:** How breakdown data is presented to users
5. **Terminology:** Labels, button text, instructions

## Implementation Details

### Primary Implementation (React)

The React-based implementation uses:
- React state and effects for managing UI state
- CSS classes for styling
- Component lifecycle methods
- Props for data passing

```jsx
// Example from SentenceHighlighter.js
const [selectedLevel, setSelectedLevel] = useState(null);
// ...other state and effects

return (
  <div className="sentence-highlighter expanded">
    {/* Component JSX structure */}
  </div>
);
```

### Secondary Implementation (DOM-based)

The DOM-based implementation uses:
- Direct DOM creation and manipulation
- Inline style attributes
- String templates for HTML generation
- Event listeners attached directly to elements

```jsx
// Example from GlossaryTermDetail.js
<div className="analyzer-custom-container">
  {/* Custom DOM-based implementation */}
  <script dangerouslySetInnerHTML={{__html: `
    setTimeout(function() {
      // DOM manipulation code
    }, 100);
  `}} />
</div>
```

## Breakdown Data Structure

Both implementations rely on the same data structure for sentence breakdowns:

```javascript
breakdown: {
  sentence: [
    { 
      text: "Full sentence",
      explanation: "Explanation of the full sentence",
      translation: "English translation"
    }
  ],
  clause: [ /* clause level breakdown items */ ],
  phrase: [ /* phrase level breakdown items */ ],
  word: [ /* word level breakdown items */ ]
}
```

## Shared Behaviors

Both implementations should maintain the following behaviors:

1. **Automatic First Selection:**
   - On initialization, automatically select the first available level (e.g., sentence)
   - Automatically select the first element in that level
   - Show the explanation for that element without requiring user interaction
   - Only select automatically on first render, not on subsequent renders

2. **Level Navigation:**
   - Allow users to switch between available levels (sentence, clause, phrase, word)
   - When selecting a new level, auto-select the first element in that level
   - This auto-selection only happens when explicitly changing levels

3. **Element Selection:**
   - Allow users to click on elements to see their explanations
   - Highlight the currently selected element
   - Show translation and detailed explanation for the selected element

## Common Modification Scenarios

### 1. Adding a New Analysis Level

If adding a new analysis level (e.g., "morpheme"):

```javascript
// 1. Update in SentenceHighlighter.js
const allLevels = [
  { id: 'sentence', label: 'Sentence' },
  { id: 'clause', label: 'Clause' },
  { id: 'phrase', label: 'Phrase' },
  { id: 'word', label: 'Word' },
  { id: 'morpheme', label: 'Morpheme' } // New level
];

// 2. Update in GlossaryTermDetail.js
{['sentence', 'clause', 'phrase', 'word', 'morpheme'].filter(level => 
  example.breakdown[level] && example.breakdown[level].length > 0
).map(level => (
  // Level button rendering
))}
```

### 2. Changing Visual Style

```css
/* 1. Update in SentenceHighlighter.css */
.element.selected {
  background-color: rgba(76, 175, 80, 0.3);
  /* other styles */
}

/* 2. Update in GlossaryTermDetail.css or inline styles */
.analyzer-custom-container .element.selected {
  background-color: rgba(76, 175, 80, 0.3);
  /* same styles */
}
```

## Testing Recommendations

When modifying either implementation, be sure to test:

1. The main lesson context sentence analyzer
2. The glossary modal sentence analyzer
3. Different screen sizes for both implementations
4. Various breakdown data structures, especially edge cases

## Future Enhancement Opportunities

Potential future improvements to consider:
- Unifying the implementations (requires resolving component mounting issues)
- Creating a shared utilities file for common functions
- Building a more modular analyzer that can be used in different contexts

## Conclusion

Maintaining consistency between these two implementations is essential for providing a cohesive user experience. Any updates to one should be carefully mirrored in the other to ensure users get the same functionality and visual experience regardless of which context they're using the sentence analyzer in.