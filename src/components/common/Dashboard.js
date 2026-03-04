import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ProgressContext } from '../../contexts/ProgressContext';
import { useLessons } from '../../contexts/LessonContext';
import { useVocab } from '../../contexts/VocabContext';
import { useStreams } from '../../contexts/StreamContext';
import { useModules } from '../../contexts/ModuleContext';
import './Dashboard.css';

const Dashboard = () => {
  const { progress } = useContext(ProgressContext);
  const { lessons, findNextLesson } = useLessons();
  const { streams, activeStream } = useStreams();
  const { modules } = useModules();
  const { lists } = useVocab();
  const totalLessons = lessons.length;
  
  // Logic for Lesson Action
  let lessonAction = null;
  const currentLessonId = progress.currentLesson;
  const currentLesson = currentLessonId ? lessons.find(l => l.id === currentLessonId) : null;
  const isLessonCompleted = currentLessonId && progress.completedLessons.includes(currentLessonId);

  if (currentLesson) {
    if (isLessonCompleted) {
      // If current lesson is done, try to find the next one
      const nextLesson = findNextLesson(currentLessonId);
      if (nextLesson) {
        lessonAction = {
          text: `Next Lesson: ${nextLesson.title}`,
          link: `/lessons/${nextLesson.id}`,
          primary: true
        };
      }
    } else {
      // Lesson in progress
      lessonAction = {
        text: `Continue Lesson: ${currentLesson.title}`,
        link: `/lessons/${currentLesson.id}`,
        primary: true
      };
    }
  } else if (activeStream && activeStream.modules && activeStream.modules.length > 0) {
    // If no progress, find the first lesson of the first module in the active stream
    const firstModuleId = activeStream.modules[0];
    const firstModule = modules.find(m => m.id === firstModuleId);
    
    if (firstModule && firstModule.lessons && firstModule.lessons.length > 0) {
      const firstLessonId = firstModule.lessons[0];
      const firstLesson = lessons.find(l => l.id === firstLessonId);
      
      if (firstLesson) {
        lessonAction = {
          text: "Start Lessons",
          subtext: `(${activeStream.title})`,
          link: `/lessons/${firstLesson.id}`,
          primary: true
        };
      }
    }
  }
  
  // Logic for Vocab Action
  let vocabAction = null;
  // Default config
  let vocabListId = progress.vocabularyProgress?.lastWordList;
  let wordCount = 10;
  let includeKnown = false;

  // Use first list if no last list found
  if (!vocabListId && lists.length > 0) {
    vocabListId = lists[0].id;
  }

  const targetVocabList = vocabListId ? lists.find(l => l.id === vocabListId) : null;

  if (targetVocabList) {
    vocabAction = {
      text: `New Vocab Session`,
      subtext: `(${targetVocabList.title})`,
      link: `/vocabulary/${targetVocabList.id}/practice?count=${wordCount}&includeKnown=${includeKnown}`,
      primary: true
    };
  }

  return (
    <div className="dashboard">
      <div className="welcome-card card">
        <h2>Kia ora!</h2>
        <p>Welcome to my language and grammar notes for studying te reo Māori.</p>
        <p>This site is currently under construction, so excuse the mess and keep in mind that much of the content will be placeholder material designed to test the site's features.</p>
        <p>The objective for this site is to fill a gap for learners who prefer an analytical and grammar-focused method of approaching language learning. The website is structured a bit like a language learning platform, but keep in mind that this isn't an authoritative source of information. These are just the personal study notes and tools of another student of te reo Māori (admittedly disguised as a language learning platform).</p>
        <p>All of your progress is saved in your browser, so if you want to retain it in between sessions/devices you should export your progress in Settings.</p>
      </div>
      
      <div className="stats-container">
        <div className="stat-card card">
          <h3>Lesson Progress</h3>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${totalLessons > 0 ? (progress.completedLessons.length / totalLessons) * 100 : 0}%` }}
            ></div>
          </div>
          <p>{progress.completedLessons.length} of {totalLessons} lessons completed</p>
        </div>

        <div className="stat-card card">
          <h3>Vocabulary Stats</h3>
          <div className="score-circle" style={{ width: '80px', height: '80px', margin: '0 auto 15px' }}>
            <span className="score-number" style={{ fontSize: '1.8rem' }}>
              {progress.vocabularyProgress?.knownWords?.length || 0}
            </span>
          </div>
          <p>Words Known</p>
        </div>
      </div>
      
      <div className="quick-actions card">
        <h3>Quick Actions</h3>
        <div className="dashboard-quick-actions">
          {lessonAction && (
            <Link to={lessonAction.link} className="dashboard-action-btn primary-btn">
              {lessonAction.text}
            </Link>
          )}
          
          {vocabAction && (
            <Link to={vocabAction.link} className="dashboard-action-btn primary-btn">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                <span>{vocabAction.text}</span>
                <span style={{ fontSize: '0.8em', opacity: 0.9 }}>{vocabAction.subtext}</span>
              </div>
            </Link>
          )}
          
          <Link to="/lessons" className="dashboard-action-btn secondary-btn">
            Browse Lessons
          </Link>
          
          <Link to="/vocabulary" className="dashboard-action-btn secondary-btn">
            Browse Vocabulary
          </Link>
          
          <Link to="/grammar" className="dashboard-action-btn secondary-btn">
            Grammar Reference
          </Link>
          
          <Link to="/settings" className="dashboard-action-btn secondary-btn">
            Settings
          </Link>
        </div>
      </div>
    </div>
  );
};


export default Dashboard;