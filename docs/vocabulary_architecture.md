# Vocabulary System Architecture

## Overview

The vocabulary system is a key feature of the Te Reo Māori Grammar Learning Application, providing users with a spaced repetition learning experience for building their vocabulary. This document outlines the technical architecture of the vocabulary system.

## Data Structure

The vocabulary system uses a modular, normalized data structure with separate files for organization and maintainability:

### 1. Lists Definition

Lists are defined in `src/data/vocabulary/lists.js` and provide metadata about vocabulary categories:

```javascript
export const vocabularyLists = [
  {
    id: 'common-verbs',
    title: 'Common Verbs / Kupu Mahi',
    description: 'Frequently used verbs in te reo Māori',
    wordIds: ['verb-1', 'verb-2', 'verb-3'] // References to words in the word database
  },
  // More lists...
];
```

### 2. Word Database

Individual words are stored in `src/data/vocabulary/words.js` and accessed through a normalized map structure:

```javascript
const wordDatabase = {
  'verb-1': {
    id: 'verb-1',
    maori: 'haere',
    english: 'to go',
    example: 'Kei te haere au ki te kura.',
    exampleTranslation: 'I am going to school.',
    level: 'beginner'
  },
  // More words...
};
```

### 3. Word Source Files

For advanced organization, words can also be defined in separate files within the `src/data/vocabulary/words/` directory:

```javascript
// src/data/vocabulary/words/verbs.js
export default {
  'verb-1': {
    id: 'verb-1',
    maori: 'haere',
    english: 'to go',
    // ...
  },
  // More verbs...
};
```

## Component Architecture

The vocabulary system consists of several key components:

### 1. VocabularyDashboard.js

The main entry point for the vocabulary feature, displaying:
- Available vocabulary lists with descriptive cards
- Progress statistics for each list
- Navigation to individual list details

```jsx
// Component hierarchy
<VocabularyDashboard>
  <ListProgressCard> (for each vocabulary list)
</VocabularyDashboard>
```

### 2. VocabListDetail.js

Displays details for a specific vocabulary list:
- List metadata (title, description)
- Statistics about mastery level
- List of all words with translations
- Practice options and configuration

```jsx
// Component hierarchy
<VocabListDetail>
  <ListProgressStats>
  <PracticeConfigForm>
  <WordList>
    <WordItem> (for each word)
  </WordList>
</VocabListDetail>
```

### 3. FlashcardSession.js

Manages the active flashcard practice session:
- Loads and prioritizes words based on learning status
- Tracks responses and updates progress
- Displays session summary on completion

```jsx
// Component hierarchy
<FlashcardSession>
  <SessionProgressBar>
  <Flashcard> (current flashcard)
  <ResponseButtons>
  <SessionCompleteSummary> (conditionally at end)
</FlashcardSession>
```

### 4. Flashcard.js

The core interactive component for individual vocabulary words:
- Displays word in te reo Māori on front
- Shows translation and example on back
- Manages flip animation state

## State Management

### ProgressContext

The vocabulary system uses the main ProgressContext to track learning progress:

```javascript
// Key vocabulary-related state in ProgressContext
vocabularyProgress: {
  knownWords: [], // Array of word IDs that are "known"
  learningWords: [], // Array of word IDs currently being learned
  wordHistory: {}, // Object mapping wordId to {lastSeen, correctCount, incorrectCount}
  lastWordList: null // Last vocabulary list the user was working on
}
```

### Key Progress Operations

1. `markWordAsKnown(wordId)` - When a user correctly identifies a word
2. `markWordAsLearning(wordId)` - When a user is still learning a word
3. `setLastWordList(listId)` - Tracks the last list the user practiced

## Spaced Repetition Algorithm

The algorithm for prioritizing words during practice sessions:

```javascript
// Simplified version of the algorithm
function prioritizeWords(words, progress) {
  return words.sort((a, b) => {
    // Get history for both words
    const historyA = progress.wordHistory[a.id] || { lastSeen: 0, correctCount: 0, incorrectCount: 0 };
    const historyB = progress.wordHistory[b.id] || { lastSeen: 0, correctCount: 0, incorrectCount: 0 };
    
    // Calculate scores based on:
    // 1. Time since last seen (older = higher priority)
    // 2. Success rate (lower success = higher priority)
    // 3. Learning status (learning words > known words)
    
    const scoreA = calculatePriorityScore(historyA, progress.learningWords.includes(a.id));
    const scoreB = calculatePriorityScore(historyB, progress.learningWords.includes(b.id));
    
    return scoreB - scoreA; // Higher scores first
  });
}
```

## Debug Tools

The vocabulary system includes debugging tools for content creation:

### VocabDebugPage.js

Provides an interface for:
- Viewing and editing vocabulary lists
- Adding new words
- Detecting and resolving duplicate words
- Generating export code for updating source files

## Extension Points

The vocabulary system is designed for extension in the following ways:

1. **New Word Categories**: Add new list definitions in `lists.js`
2. **Additional Metadata**: Extend the word schema with new fields (e.g., part of speech, difficulty)
3. **Alternative Learning Algorithms**: Replace the prioritization algorithm
4. **Enhanced Interactive Elements**: Add audio pronunciation, images, or other media

## Related Documentation

- [Vocabulary Feature Overview](vocabulary_feature.md) - User-focused feature overview
- [Simplified Vocabulary Data Task](tasks/simplified_vocabulary_data.md) - Documentation of data structure improvements