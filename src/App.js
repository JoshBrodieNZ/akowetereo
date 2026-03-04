/**
 * Te Reo Māori Grammar Learning Application
 * 
 * This is the main application component that sets up:
 * - Context providers for state management
 * - Routing for navigation between different sections
 * - Core layout structure with header, main content, and footer
 * - Glossary sidebar for reference information
 */

import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import './styles/App.css';

// Contexts
import { ProgressProvider } from './contexts/ProgressContext';
import { GlossaryProvider } from './contexts/GlossaryContext';
import { SettingsProvider } from './contexts/settings/SettingsContext';
import { ResourcesProvider } from './contexts/ResourcesContext';
import { VocabProvider } from './contexts/VocabContext';
import { LessonProvider } from './contexts/LessonContext';
import { GrammarTermsProvider } from './contexts/GrammarTermsContext';
import { ExerciseProvider } from './contexts/ExerciseContext';
import { StreamProvider } from './contexts/StreamContext';
import { ModuleProvider } from './contexts/ModuleContext';
import { CitationProvider } from './contexts/CitationContext';
import useGlossary from './hooks/useGlossary';

// Scroll management
import ScrollToTop from './components/common/ScrollToTop';

// Glossary
import GlossarySidebar from './components/glossary/GlossarySidebar';

// Components
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import Dashboard from './components/common/Dashboard';
import ModuleLessonList from './components/lessons/ModuleLessonList';
import ModuleWrapUp from './components/lessons/ModuleWrapUp';
import LessonDetail from './components/lessons/LessonDetail';
import ExerciseView from './components/exercises/ExerciseView';
import Settings from './components/common/Settings';
import VocabularyDashboard from './components/vocabulary/VocabularyDashboard';
import CustomListCreator from './components/vocabulary/CustomListCreator';
import GrammarReference from './components/common/GrammarReference';
import VocabListDetail from './components/vocabulary/VocabListDetail';
import FlashcardSession from './components/vocabulary/FlashcardSession';
import AIPolicy from './components/policies/AIPolicy';
import TermsOfUse from './components/policies/TermsOfUse';
import PrivacyPolicy from './components/policies/PrivacyPolicy';
import Help from './components/help/Help';
import VocabDebugPage from './components/debug/VocabDebugPage';
import DebugDashboard from './components/debug/dashboard/DebugDashboard';
import LessonDebugPage from './components/debug/lessons/LessonDebugPage';
import ModuleDebugPage from './components/debug/streams/ModuleDebugPage';
import GrammarDebugPage from './components/debug/grammar/GrammarDebugPage';
import ExerciseDebugPage from './components/debug/exercises/ExerciseDebugPage';
import MarkdownWithGlossaryTest from './components/common/MarkdownWithGlossaryTest';
import ResourcesPage from './components/resources/ResourcesPage';
import ResourceDetail from './components/resources/ResourceDetail';
import ResourceEditor from './components/debug/ResourceEditor';

/**
 * Main application content component with routing configuration
 * This component has access to the context hooks and sets up the
 * application structure with responsive layout adjustments
 * 
 * @returns {React.ReactElement} The main application UI
 */
const AppContent = () => {
  // Access glossary state to adjust main content area when sidebar is open
  const { isOpen, isExpanded } = useGlossary();

  return (
    <Router>
      <ScrollToTop />
      <div className="app">
        <Header />
        <main className={`main-content ${isOpen ? (isExpanded ? 'with-expanded-sidebar' : 'with-compact-sidebar') : ''}`}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/lessons" element={<ModuleLessonList />} />
            <Route path="/lessons/:lessonId" element={<LessonDetail />} />
            <Route path="/modules/:moduleId/wrap-up" element={<ModuleWrapUp />} />
            <Route path="/exercises/:exerciseId" element={<ExerciseView />} />
            <Route path="/vocabulary" element={<VocabularyDashboard />} />
            <Route path="/vocabulary/custom/new" element={<CustomListCreator />} />
            <Route path="/vocabulary/custom/edit/:listId" element={<CustomListCreator />} />
            <Route path="/vocabulary/:listId" element={<VocabListDetail />} />
            <Route path="/vocabulary/:listId/practice" element={<FlashcardSession />} />
            <Route path="/grammar" element={<GrammarReference />} />
            <Route path="/grammar/:termId" element={<GrammarReference />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/policies/ai" element={<AIPolicy />} />
            <Route path="/policies/terms" element={<TermsOfUse />} />
            <Route path="/policies/privacy" element={<PrivacyPolicy />} />
            <Route path="/help" element={<Help />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/resources/:resourceId" element={<ResourceDetail />} />
            {(process.env.REACT_APP_DEBUG_MODE === 'true' || localStorage.getItem('APP_DEBUG_MODE_ENABLED') === 'true') && (
              <>
                <Route path="/debug" element={<DebugDashboard />} />
                <Route path="/debug/vocabulary" element={<VocabDebugPage />} />
                <Route path="/debug/lessons" element={<LessonDebugPage />} />
                <Route path="/debug/modules" element={<ModuleDebugPage />} />
                <Route path="/debug/grammar" element={<GrammarDebugPage />} />
                <Route path="/debug/exercises" element={<ExerciseDebugPage />} />
                <Route path="/debug/markdown-test" element={<MarkdownWithGlossaryTest />} />
                <Route path="/debug/resource-editor" element={<ResourceEditor />} />
              </>
            )}
          </Routes>
        </main>
        <Footer />
        <GlossarySidebar />
      </div>
    </Router>
  );
};

/**
 * Root App component that wraps the application with necessary context providers
 * The order of providers is important - providers needed by other providers
 * should be higher in the hierarchy
 * 
 * @returns {React.ReactElement} The application with all context providers
 */
function App() {
  return (
    <SettingsProvider>
      <ProgressProvider>
        <GrammarTermsProvider>
          <GlossaryProvider>
            <ResourcesProvider>
              <VocabProvider>
                <LessonProvider>
                  <ModuleProvider>
                    <StreamProvider>
                      <ExerciseProvider>
                        <CitationProvider>
                          <AppContent />
                        </CitationProvider>
                      </ExerciseProvider>
                    </StreamProvider>
                  </ModuleProvider>
                </LessonProvider>
              </VocabProvider>
            </ResourcesProvider>
          </GlossaryProvider>
        </GrammarTermsProvider>
      </ProgressProvider>
    </SettingsProvider>
  );
}

export default App;