# Vocabulary Flashcard Feature

## Overview

The vocabulary flashcard feature is a comprehensive system designed to help users learn and retain te reo Māori vocabulary through spaced repetition practice. The system includes modular vocabulary lists, progress tracking, and an intuitive flashcard interface.

## Key Components

### Data Structure

The vocabulary system uses a modular data structure with:

- **Vocabulary Lists**: Collections of related words (e.g., common verbs, colors, family terms)
- **Word Objects**: Individual vocabulary items with translations, examples, and metadata
- **Progress Tracking**: User progress data stored in LocalStorage via ProgressContext

### User Interface Components

1. **VocabularyDashboard.js**: Main entry point showing all available vocabulary lists
2. **VocabListDetail.js**: Detailed view of a specific vocabulary list with practice options
3. **FlashcardSession.js**: The flashcard practice session with progress tracking
4. **Flashcard.js**: Individual flashcard component with front/back views
5. **SessionCompleteSummary.js**: Results screen after completing a flashcard session

### Integration with Existing Features

The vocabulary system integrates with:

- **ProgressContext**: For tracking vocabulary mastery and learning status
- **GlossaryContext**: For linking vocabulary words to relevant grammar concepts
- **App Routing**: For navigation between vocabulary lists and practice sessions

## User Flow

1. User navigates to the Vocabulary section from the main navigation
2. User selects a vocabulary list (e.g., "Common Verbs")
3. User views list details and can:
   - Browse all words in the list
   - Configure practice session (number of words, include/exclude known words)
   - Start a practice session
4. During practice session, user:
   - Views te reo Māori word
   - Reveals the translation
   - Marks whether they knew the word or are still learning it
5. After completing the session, user sees:
   - Summary of results
   - Progress statistics
   - Options to practice again or return to lists

## Spaced Repetition Implementation

The vocabulary system implements a basic spaced repetition algorithm where:

- Words marked as "known" appear less frequently in practice sessions
- Words marked as "still learning" appear more frequently
- The system tracks success rate and time since last practice for each word
- Practice sessions prioritize words with lower success rates and/or not seen recently

## Adding New Vocabulary Lists

To add a new vocabulary list:

1. Create a new file in `src/data/vocabulary/lists/` (e.g., `animals.js`)
2. Follow the established data structure pattern:

```javascript
export default {
  id: 'vocab-animals',
  title: 'Animals / Kararehe',
  description: 'Common animal names in te reo Māori',
  category: 'thematic',
  words: [
    {
      id: 'animal-001',
      maori: 'kuri',
      english: 'dog',
      example: 'He kuri pai taku kuri.',
      exampleTranslation: 'My dog is a good dog.',
      level: 'beginner'
    },
    // More words...
  ]
};
```

3. Import and add the new list to the `vocabularyLists` array in `src/data/vocabulary/index.js`

## Technical Considerations

- **Performance**: The system is designed to handle large vocabulary lists with lazy loading
- **Extensibility**: New vocabulary list categories can be added without changing the core components
- **Responsiveness**: The UI adapts to different screen sizes for mobile use
- **Accessibility**: Flashcard interactions work with keyboard navigation