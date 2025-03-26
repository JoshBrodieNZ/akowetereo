# Te Reo Māori Grammar Learning App - Project Summary

## Project Overview

This is a client-side React application designed for learning te reo Māori grammar. The app provides an interactive experience for learners to understand grammar concepts through sentence highlighting, interactive exercises, and vocabulary practice with spaced repetition learning.

## Key Features

- **Interactive Grammar Breakdowns**: The SentenceHighlighter component allows analysis of sentences at various levels (sentence, clause, phrase, word) with phrase structure visualization
- **Modular Lesson Structure**: Lessons are organized in modules with clear progression and interactive content
- **Exercises**: Interactive questions to test understanding with immediate feedback
- **Hierarchical Grammar Reference**: Comprehensive grammar term reference with hierarchical organization
- **Glossary Integration**: In-context access to grammar terms with interactive links
- **Vocabulary Flashcards**: Spaced repetition learning system for vocabulary with progress tracking
- **Progress Tracking**: Local storage-based progress tracking with import/export functionality
- **Markdown Support**: Rich text formatting in lessons and glossary, including tables and embedded links
- **Responsive Design**: Optimized for both desktop and mobile devices
- **Developer Tools**: Integrated debugging and content management tools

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

The application has a solid foundation with all core features implemented and refined:

- Modular lesson and exercise structure is in place and fully functional
- Interactive sentence analysis is working with multi-level breakdown support
- Vocabulary flashcards with spaced repetition implemented and optimized
- Hierarchical glossary with term linking in lesson content
- Comprehensive progress tracking for lessons and vocabulary
- Mobile-responsive design with optimized interfaces
- Developer tools for content management

Recent work has focused on:
- Enhancing the glossary search functionality across all views
- Adding sentence analyzer functionality to glossary examples
- Implementing phrase structure highlighting in the sentence analyzer
- Developing hierarchical organization for grammar references
- Improving mobile responsiveness and UI consistency
- Refining vocabulary debug tools and validation systems
- Implementing toast notifications for improved user feedback
- Fixing various UI issues and optimizing performance

## Development Workflow

This is a local Git repository without remote upstream. The workflow involves:
1. Creating branches for new work
2. Making and committing changes
3. Manually merging branches as needed (AI agent cannot perform git merges)

## Important Notes

1. **Content Guidelines**: When creating lesson or grammar content, do NOT invent or generate actual te reo Māori educational material. Only create boilerplate code with placeholders.

2. **Cultural Respect**: The application maintains focus on accurate representation of te reo Māori and culturally appropriate content.

3. **Interactive Focus**: The application prioritizes interactive learning experiences over passive content consumption.