# Te Reo Māori Grammar Learning Application

## Project Overview

This is a client-side application for learning te reo Māori grammar. The application provides lessons on different grammar topics with interactive examples and exercises.

## Key Features

- Single-page application (SPA) with React
- Linear lesson progression with ability to jump between topics
- Local storage for user progress
- Export/import functionality for user progress (base64 encoding)
- Interactive exercises for grammar practice
- Sentence highlighting and breakdown at different levels (sentence/phrase/clause/word)
- Vocabulary flashcards with spaced repetition learning
- Modular vocabulary lists by category (verbs, common words, etc.)
- Progress tracking for vocabulary mastery

## Technical Stack

- Frontend: React.js
- State Management: React Context API
- Styling: CSS Modules / Styled Components
- Storage: Browser Local Storage
- Build Tool: Create React App

## Project Structure

```
te-reo-grammar/
├── public/
│   ├── index.html
│   └── assets/
├── src/
│   ├── components/
│   │   ├── common/
│   │   ├── lessons/
│   │   ├── exercises/
│   │   ├── glossary/
│   │   └── vocabulary/
│   ├── contexts/
│   ├── data/
│   │   ├── lessons/
│   │   ├── exercises/
│   │   ├── glossary/
│   │   └── vocabulary/
│   ├── hooks/
│   ├── utils/
│   ├── App.js
│   └── index.js
└── docs/
```