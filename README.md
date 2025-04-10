# Te Reo Māori Learning Platform

This project aims to provide an interactive platform for learning the Māori language, focusing on grammatical concepts and vocabulary acquisition through structured lessons and exercises.

## Project Goals

*   **Structured Learning:** Provide a clear path for learners to progress through Māori grammar and vocabulary.
*   **Interactive Exercises:** Reinforce learning through engaging exercises with immediate feedback.
*   **Cultural Context:** Integrate cultural notes and context relevant to the Māori language.
*   **Accessibility:** Design the platform to be accessible and easy to use for beginners.
*   **Offline First:** Support offline access to learning materials once downloaded. (*Initial implementation focuses on online access, offline capability is a potential future enhancement.*)
*   **Modern Web Technologies:** Utilize current web technologies like React and TypeScript for a robust and maintainable platform.

## Project Structure

The project is organized as follows:

*   `src/`: Contains the main source code for the React application.
    *   `components/`: Reusable UI components (e.g., buttons, modals).
    *   `contexts/`: React Context providers for managing global state (e.g., user progress, lesson data).
    *   `data/`: Default data files for lessons, exercises, etc. (Note: These are primarily for initial setup; live data is managed via context and potentially modified through debug tools).
    *   `hooks/`: Custom React hooks for shared logic.
    *   `pages/`: Top-level route components corresponding to different routes.
    *   `styles/`: Global styles and base styling configurations.
    *   `types/`: TypeScript type definitions.
    *   `utils/`: Utility functions.
*   `public/`: Static assets and the main `index.html` file.
*   `docs/`: Project documentation, including this README, architecture details, and development guides.

## Key Features

*   **Interactive Lessons:** Step-by-step lessons covering Māori grammar and concepts. Lessons include various elements like text explanations, examples, images, and interactive exercises.
*   **Vocabulary Building:** Dedicated vocabulary sections with flashcard-style learning and quizzes.
*   **Grammar Reference:** A searchable reference guide for Māori grammar rules and concepts.
*   **Progress Tracking:** Users can track their progress through lessons and exercises. (Currently uses browser's Local Storage).
*   **SCORM Integration:** Basic SCORM 1.2 support for reporting lesson completion and scores to compatible Learning Management Systems (LMS).
*   **Content Editing Tools (Debug/Development):** Internal tools (`/debug` pages) allow developers/content creators to easily manage and update lesson content, exercises, and vocabulary directly within the browser. Changes made here need to be manually copied back into the `src/data` files to persist them in the codebase.

*More detailed technical documentation can be found in the `docs` directory.*

## Getting Started

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/your-repo-name.git
    cd your-repo-name
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    # or
    # yarn install
    ```
3.  **Run the development server:**
    ```bash
    npm start
    # or
    # yarn start
    ```
    This will start the app on `http://localhost:3000` (or the next available port).

4.  **Access the application:** Open your web browser and navigate to `http://localhost:3000` (or the port specified in the console).

## Content Editing Workflow

1.  **Navigate to Debug Pages:** Access the content editing tools via `/debug` routes (e.g., `/debug/lessons`, `/debug/exercises`).
2.  **Make Changes:** Use the UI to add, edit, or delete content (lessons, exercises, vocabulary, etc.).
3.  **Generate Code:** Use the "Generate Code" or similar buttons within the debug tools to get the updated data structure as JavaScript/JSON code.
4.  **Update Source Files:** Manually copy the generated code.
5.  **Paste into Data Files:** Open the relevant files in the `src/data/` directory (e.g., `src/data/lessons.js`, `src/data/exercises.js`) and replace the existing data structure with the copied code.
6.  **Save and Commit:** Save the changes and commit them to your version control system.

*Note: This workflow is crucial for persisting changes made through the debug tools.*

## Contributing

Please refer to `CONTRIBUTING.md` for guidelines on contributing to this project.

## License

This project is licensed under the [MIT License](LICENSE).
