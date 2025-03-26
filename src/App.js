import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './styles/App.css';

// Contexts
import { ProgressProvider } from './contexts/ProgressContext';
import { GlossaryProvider } from './contexts/GlossaryContext';
import useGlossary from './hooks/useGlossary';

// Scroll management
import ScrollToTop from './components/common/ScrollToTop';

// Glossary
import GlossarySidebar from './components/glossary/GlossarySidebar';

// Components
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import Dashboard from './components/common/Dashboard';
import LessonList from './components/lessons/LessonList';
import LessonDetail from './components/lessons/LessonDetail';
import ExerciseView from './components/exercises/ExerciseView';
import Settings from './components/common/Settings';
import VocabularyDashboard from './components/vocabulary/VocabularyDashboard';
import GrammarReference from './components/common/GrammarReference';
import VocabListDetail from './components/vocabulary/VocabListDetail';
import FlashcardSession from './components/vocabulary/FlashcardSession';
import VocabDebugPage from './components/debug/VocabDebugPage';
import DebugDashboard from './components/debug/dashboard/DebugDashboard';
import LessonDebugPage from './components/debug/lessons/LessonDebugPage';
import GrammarDebugPage from './components/debug/grammar/GrammarDebugPage';
import ExerciseDebugPage from './components/debug/exercises/ExerciseDebugPage';

// Main app content with access to Glossary context
const AppContent = () => {
  const { isOpen, isExpanded } = useGlossary();
  
  return (
    <Router>
      <ScrollToTop />
      <div className="app">
        <Header />
        <main className={`main-content ${isOpen && isExpanded ? 'with-expanded-sidebar' : ''}`}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/lessons" element={<LessonList />} />
            <Route path="/lessons/:lessonId" element={<LessonDetail />} />
            <Route path="/exercises/:exerciseId" element={<ExerciseView />} />
            <Route path="/vocabulary" element={<VocabularyDashboard />} />
            <Route path="/vocabulary/:listId" element={<VocabListDetail />} />
            <Route path="/vocabulary/:listId/practice" element={<FlashcardSession />} />
            <Route path="/grammar" element={<GrammarReference />} />
            <Route path="/settings" element={<Settings />} />
            {process.env.REACT_APP_DEBUG_MODE === 'true' && (
              <>
                <Route path="/debug" element={<DebugDashboard />} />
                <Route path="/debug/vocabulary" element={<VocabDebugPage />} />
                <Route path="/debug/lessons" element={<LessonDebugPage />} />
                <Route path="/debug/grammar" element={<GrammarDebugPage />} />
                <Route path="/debug/exercises" element={<ExerciseDebugPage />} />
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

function App() {
  return (
    <ProgressProvider>
      <GlossaryProvider>
        <AppContent />
      </GlossaryProvider>
    </ProgressProvider>
  );
}

export default App;