# Architecture

This document outlines the technical architecture of the Te Reo Māori Learning Platform.

## Overview

The application is a client-side web application built using React, TypeScript, and Vite. It follows a component-based architecture, emphasizing modularity and reusability. Data management relies heavily on React's Context API for global state and local state within specific feature domains.

## Core Technologies

*   **React:** The core UI library for building components and managing the view layer.
*   **TypeScript:** Provides static typing, improving code reliability and developer experience.
*   **Vite:** A modern frontend build tool providing fast development server startup and optimized builds.
*   **React Router:** Handles client-side routing and navigation within the single-page application.
*   **SCORM API Wrapper:** Implements SCORM 1.2 communication for reporting lesson completion and scores to compatible Learning Management Systems (LMS). (Located in `src/scorm/`)
*   **CSS Modules:** Used for styling components with locally scoped CSS class names, preventing style conflicts. Base styles and variables are defined globally.

## Application Structure

```
/public         # Static assets and index.html
/src
|-- assets/       # Images, fonts, etc.
|-- components/   # Shared UI components (buttons, modals, etc.)
|   |-- common/     # General-purpose components
|   |-- lessons/    # Components specific to lesson display
|   |-- exercises/  # Components specific to exercises
|   |-- glossary/   # Components for glossary functionality
|   |-- ...         # Other domain-specific components
|-- contexts/     # React Context providers (e.g., AuthContext, ProgressContext)
|-- data/         # Default data (lessons, vocab, etc.) - Often edited via debug tools
|-- hooks/        # Custom React Hooks (e.g., useAuth, useProgress)
|-- pages/        # Top-level route components (e.g., HomePage, LessonPage)
|-- scorm/        # SCORM API wrapper and integration logic
|-- styles/       # Global styles, variables, base configurations
|-- types/        # TypeScript type definitions
|-- utils/        # Utility functions
|-- App.tsx       # Main application component, routing setup
|-- main.tsx      # Application entry point
|-- vite-env.d.ts # Vite environment variable definitions
# ... other configuration files (tsconfig.json, vite.config.ts, etc.)
```

## State Management

*   **React Context API:** Used extensively for managing global and feature-specific state. Key contexts include:
    *   `ProgressContext`: Manages user progress, lesson completion status, and scores. Persisted in `localStorage`.
    *   `SettingsContext`: Manages user preferences (e.g., themes, font sizes).
    *   `LessonContext`, `VocabContext`, `ResourceContext`, `GrammarContext`, `ExerciseContext`, `StreamContext`: Manage the data for lessons, vocabulary, resources, grammar, exercises, and streams respectively. These often load initial data from `src/data/*.js` but can be modified *temporarily* in development environments via debug tools.
*   **Component Local State:** Used for UI-specific state management within individual components (e.g., form inputs, modal visibility).

## Data Flow & Content Editing

1.  **Initial Load:** On application startup, contexts like `LessonContext`, `VocabContext`, etc., load their initial data primarily from the JavaScript files within the `src/data/` directory (e.g., `src/data/lessons.js`). These files export data structures (often arrays of objects).
2.  **Runtime State:** The loaded data resides in the application's state, managed by the respective contexts. Components subscribe to these contexts to read and display data.
3.  **Debug Editing:** Specialized debug pages (e.g., `/debug/lessons`) allow developers to modify the data *within the running application's state*. These changes are **temporary** and do **not** automatically update the source files in `src/data/`.
4.  **Code Generation:** The debug pages provide functionality (e.g., "Generate Code" buttons) to export the current state of the data (including modifications) as formatted JavaScript or JSON code.
5.  **Manual Update:** The developer **must manually copy** the generated code.
6.  **Source File Update:** The developer then **pastes this copied code** into the corresponding source file (e.g., `src/data/lessons.js`), replacing the old content.
7.  **Version Control:** The updated source file is then committed to the version control system (e.g., Git).

This workflow allows for rapid prototyping and content editing within the browser environment while ensuring that the canonical data source (the `src/data/` files) remains the single source of truth for version control and deployment.

## Routing

React Router (`react-router-dom`) is used for client-side routing. Routes are defined in `App.tsx` or a dedicated routing configuration file, mapping URL paths to specific page components (e.g., `/lessons` maps to `LessonListPage`).

## Styling

Styling primarily uses **CSS Modules** (`*.module.css`). This approach ensures that styles are locally scoped to their respective components, preventing naming collisions and improving maintainability. A global stylesheet (`src/styles/index.css` or similar) defines base styles, variables (CSS Custom Properties), and resets.

## Build Process

Vite handles the build process. During development (`npm run dev`), it provides a fast development server with Hot Module Replacement (HMR). For production (`npm run build`), Vite performs optimizations like code splitting, minification, and tree-shaking to create an efficient build output in the `dist` directory.

## Key Component Interactions

*   **`App.tsx`:** Sets up the main routing structure and context providers.
*   **`LessonPage.tsx` / `LessonDetail.tsx`:** Renders individual lesson content. It uses `useParams` to get the lesson ID and `useLessons` context hook to fetch lesson data. It dynamically renders `SlideElement` components based on the lesson structure.
*   **`SlideElement.tsx`:** A generic component responsible for rendering different types of content within a lesson slide (e.g., text, images, exercises). It receives element data as props and conditionally renders the appropriate UI. For `exercise-ref` types, it often includes logic to load and display the corresponding exercise component (`ExerciseViewer.tsx`).
*   **`ExerciseViewer.tsx`:** Displays and handles interactions for a specific exercise type. It receives exercise data and potentially callbacks (`onComplete`, `onContinue`) from its parent component (usually `SlideElement`).
*   **`GlossaryLink.tsx`:** A component that renders links within text content (`MarkdownWithGlossary`). When clicked, it likely triggers displaying the definition of the term in a modal or sidebar (`GlossaryTerm.tsx`).
*   **`MarkdownWithGlossary.tsx`:** Renders Markdown content while automatically detecting and linking glossary terms using `GlossaryLink`.
