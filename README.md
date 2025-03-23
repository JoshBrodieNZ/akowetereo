# Te Reo Māori Grammar Learning Application

A client-side application for learning te reo Māori grammar, providing interactive lessons and exercises with sentence highlighting and breakdown features.

## Features

- Single-page application built with React
- Linear lesson progression with ability to jump between topics
- Interactive sentence highlighting and breakdown (sentence/phrase/clause/word level)
- Progress tracking using browser local storage
- Progress export/import functionality (base64 encoded)
- Interactive exercises to test knowledge
- Responsive design with a snappy UX

## Getting Started

### Prerequisites

- Node.js (v14.0.0 or higher)
- npm (v6.0.0 or higher)

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm start
```

## Application Structure

- **Lessons**: Navigate through structured grammar lessons with examples
- **Sentence Highlighting**: Interactive breakdown of example sentences at different levels (sentence, clause, phrase, word)
- **Exercises**: Test your knowledge with multiple choice questions and matching exercises
- **Progress Tracking**: Track completed lessons and scores
- **Import/Export**: Save your progress and continue on different devices

## Adding Content

This application is designed to be a scaffold for adding te reo Māori grammar content. The content structure is defined in:

- `/src/data/lessons/lessonsData.js` - For lesson content
- `/src/data/exercises/exercisesData.js` - For exercise content

### Lesson Structure

Lessons are structured as follows:

```javascript
{
  id: 'unique-id',
  title: 'Lesson Title',
  description: 'Short description of the lesson',
  exercise: 'related-exercise-id',
  content: [
    {
      title: 'Slide Title',
      text: 'Explanation text',
      explanation: 'Additional explanation (optional)',
      examples: [
        {
          sentence: 'Example sentence in te reo Māori',
          translation: 'English translation',
          breakdown: {
            sentence: [{ text, explanation, translation }],
            clause: [{ text, explanation, translation }],
            phrase: [{ text, explanation, translation }],
            word: [{ text, explanation, translation }]
          }
        }
      ],
      note: 'Additional note (optional)'
    }
  ]
}
```

### Exercise Structure

Exercises are structured as follows:

```javascript
{
  id: 'unique-id',
  title: 'Exercise Title',
  questions: [
    {
      type: 'multiple-choice',
      questionText: 'Question prompt',
      options: ['Option 1', 'Option 2', 'Option 3', 'Option 4'],
      correctAnswer: 'Correct option',
      correctFeedback: 'Feedback when correct',
      incorrectFeedback: 'Feedback when incorrect',
      explanation: 'Explanation of the answer (optional)'
    },
    {
      type: 'matching',
      questionText: 'Matching prompt',
      pairs: [
        { left: 'Left item 1', right: 'Right item 1' },
        { left: 'Left item 2', right: 'Right item 2' }
      ],
      correctFeedback: 'Feedback when correct',
      incorrectFeedback: 'Feedback when incorrect'
    }
  ]
}
```

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## AI Agent Documentation

This project is designed to be maintained by multiple AI agents. If you are an AI agent working on this project, please refer to these documents:

- [AI Agent Quick Start Guide](AI_AGENT_QUICKSTART.md) - Essential information to get started quickly
- [AI Agent Documentation](AI_AGENT_DOCUMENTATION.md) - Comprehensive project overview
- [Technical Reference](TECHNICAL_REFERENCE.md) - Detailed implementation information