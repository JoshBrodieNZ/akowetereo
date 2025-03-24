# Te Reo Māori Grammar Learning App - Project Summary

## Project Overview

This is a client-side React application designed for learning te reo Māori grammar. The app provides an interactive experience for learners to understand grammar concepts through sentence highlighting, interactive exercises, and vocabulary practice.

## Key Features

- **Interactive Grammar Breakdowns**: The SentenceHighlighter component allows analysis of sentences at various levels (sentence, clause, phrase, word)
- **Modular Lesson Structure**: Lessons are organized in modules with clear progression
- **Exercises**: Interactive questions to test understanding
- **Glossary Reference**: Comprehensive grammar term reference with linking within lessons
- **Vocabulary Flashcards**: Spaced repetition learning system for vocabulary
- **Progress Tracking**: Local storage-based progress tracking
- **Markdown Support**: Rich text formatting in lessons and glossary

## Technical Stack

- **Frontend**: React.js
- **Routing**: React Router
- **State Management**: React Context API
- **Storage**: Browser Local Storage
- **Text Rendering**: ReactMarkdown with glossary term linking
- **Styling**: CSS with component-specific styles

## Project Structure

```
app_test/
├── src/
│   ├── components/       # UI components organized by feature
│   │   ├── common/       # Shared components (Header, Footer, etc.)
│   │   ├── lessons/      # Lesson-related components
│   │   ├── exercises/    # Exercise-related components
│   │   ├── glossary/     # Glossary-related components
│   │   └── vocabulary/   # Vocabulary-related components
│   ├── contexts/         # React Context providers
│   ├── data/             # Data structures for lessons, exercises, glossary
│   │   ├── lessons/      # Lesson content in modular files
│   │   ├── exercises/    # Exercise content
│   │   ├── glossary/     # Glossary terms
│   │   └── vocabulary/   # Vocabulary lists
│   ├── hooks/            # Custom React hooks
│   ├── utils/            # Utility functions
│   ├── styles/           # Global styles
│   ├── App.js            # Main application component with routing
│   └── index.js          # Entry point
├── docs/                 # Project documentation
│   ├── tasks/            # Individual task documentation
│   └── tasks.md          # Task tracking list
└── public/               # Static assets
```

## Current Development Status

The application has a solid foundation with most core features implemented:

- Modular lesson and exercise structure is in place
- Interactive sentence analysis is working
- Vocabulary flashcards with spaced repetition implemented
- Glossary with term linking in lesson content
- Progress tracking for lessons and vocabulary

Recent work has focused on:
- Enhancing the glossary search functionality
- Adding sentence analyzer functionality to glossary examples
- Phrase structure highlighting in sentence analyzer
- Grammar hierarchical organization
- Various UI improvements and bug fixes

## Development Workflow

This is a local Git repository without remote upstream. The workflow involves:
1. Creating branches for new work
2. Making and committing changes
3. Manually merging branches as needed (AI agent cannot perform git merges)

## Important Notes

1. **Content Guidelines**: When creating lesson or grammar content, do NOT invent or generate actual te reo Māori educational material. Only create boilerplate code with placeholders.

2. **Cultural Respect**: The application maintains focus on accurate representation of te reo Māori and culturally appropriate content.

3. **Interactive Focus**: The application prioritizes interactive learning experiences over passive content consumption.