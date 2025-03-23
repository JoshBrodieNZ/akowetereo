# Vocabulary Feature Architecture

## Overview

The vocabulary feature has been redesigned to address the issue of duplicate words across different vocabulary lists. The new architecture separates word data from word lists, ensuring consistent progress tracking regardless of which list a user is practicing from.

## Key Components

### 1. Central Word Database

All vocabulary words are now stored in a central database, organized by category:

- **Path**: `/src/data/vocabulary/words/`
- **Files**:
  - `index.js` - Exports centralized word access functions
  - `verbs.js` - Verb vocabulary
  - `common.js` - Common words and particles
  - `colors.js` - Color terms
  - `family.js` - Family relationship terms

Each word has a unique ID prefixed with `w-` that is consistent across all vocabulary lists.

### 2. Vocabulary Lists

Vocabulary lists now simply reference word IDs instead of containing the full word data:

- **Path**: `/src/data/vocabulary/lists.js`
- **Structure**:
  ```javascript
  {
    id: 'vocab-verbs',
    title: 'Common Verbs',
    description: 'Essential verbs for everyday conversation',
    category: 'core',
    wordIds: ['w-korero', 'w-haere', ...]
  }
  ```

### 3. Migration Utility

A migration utility has been implemented to handle the transition from the old data structure to the new one:

- **Path**: `/src/utils/vocabularyMigration.js`
- **Purpose**: Convert old word IDs to new ones and merge progress data for words that appeared in multiple lists

## User Progress Handling

Progress is now tracked at the word level rather than the list level:

1. When a user marks a word as "known" or "learning", this status is applied globally
2. Progress metrics for lists are calculated based on the overlap between the list's wordIds and the user's known/learning words
3. The same word appearing in multiple lists is counted only once in the user's progress data

## Adding New Words and Lists

### To add a new word:

1. Add the word to the appropriate category file in `/src/data/vocabulary/words/`
2. Ensure the word has a unique ID prefixed with `w-`
3. Include all required properties (id, maori, english, example, exampleTranslation)
4. Add optional properties as needed (note, relatedGlossaryTerms)

### To add a new vocabulary list:

1. Add a new list object to the `vocabularyLists` array in `/src/data/vocabulary/lists.js`
2. Include the required properties (id, title, description, category)
3. Add an array of word IDs to the `wordIds` property, referencing existing words from the central database

## Benefits of the New Architecture

1. **Consistent Progress Tracking**: Words are tracked once, regardless of which list they appear in
2. **Reduced Data Duplication**: Word data is defined once and referenced from multiple lists
3. **Simpler Maintenance**: Adding or updating a word automatically updates all lists that reference it
4. **Better Performance**: Less data processing required to manage user progress

## Implementation Details

### Key Functions

- `getWordById(id)`: Get a single word by its ID
- `getWordsByIds(ids)`: Get multiple words by their IDs
- `getWordsForList(listId)`: Get all words for a specific vocabulary list
- `getWordsForPractice(listId, includeKnown, count, vocabularyProgress)`: Get a filtered set of words for practice

### Data Flow

1. Component requests words for a specific list or practice session
2. Word IDs are retrieved from the list definition
3. Full word objects are retrieved from the central word database using these IDs
4. Progress information is applied based on the user's known/learning words
5. Words are displayed to the user with their progress status