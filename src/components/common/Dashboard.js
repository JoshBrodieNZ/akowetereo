import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ProgressContext } from '../../contexts/ProgressContext';
import { lessonsData } from '../../data/lessons';
import './Dashboard.css';

const Dashboard = () => {
  const { progress } = useContext(ProgressContext);
  const [totalLessons, setTotalLessons] = useState(0);
  
  useEffect(() => {
    // Get the total number of lessons dynamically
    setTotalLessons(lessonsData.length);
  }, []);
  
  return (
    <div className="dashboard">
      <div className="welcome-card card">
        <h2>Kia ora!</h2>
        <p>Welcome to my language and grammar notes for studying te reo Māori.</p>
        <p>This site is currently under construction, so excuse the mess and keep in mind that much of the content will be placeholder material designed to test the site's features.</p>
        <p>The objective for this site is to fill a gap for learners who prefer an analytical and grammar-focused method of approaching language learning. The website is structured a bit like a language learning platform, but keep in mind that this isn't an authoritative source of information. These are just the personal study notes and tools of another student of te reo Māori (admittedly disguised as a language learning platform).</p>
        <p>All of your progress is saved in your browser, so if you want to retain it in between sessions/devices you should export your progress in Settings.</p>
        
        {progress.currentLesson ? (
          <Link to={`/lessons/${progress.currentLesson}`} className="continue-btn primary-btn">
            Continue Learning
          </Link>
        ) : (
          <Link to="/lessons" className="start-btn primary-btn">
            Start Learning
          </Link>
        )}
      </div>
      
      <div className="stats-container">
        <div className="stat-card card">
          <h3>Progress</h3>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${totalLessons > 0 ? (progress.completedLessons.length / totalLessons) * 100 : 0}%` }}
            ></div>
          </div>
          <p>{progress.completedLessons.length} of {totalLessons} lessons completed</p>
        </div>
        
        <div className="stat-card card">
          <h3>Score</h3>
          <div className="score-circle">
            <span className="score-number">{typeof progress.score === 'number' ? progress.score : 0}</span>
          </div>
          <p>Keep practicing to increase your score!</p>
        </div>
      </div>
      
      <div className="quick-actions card">
        <h3>Quick Actions</h3>
        <div className="action-buttons">
          <Link to="/lessons" className="action-btn secondary-btn">
            Browse Lessons
          </Link>
          <Link to="/vocabulary" className="action-btn secondary-btn">
            Grammar Reference
          </Link>
          <Link to="/settings" className="action-btn secondary-btn">
            Settings
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;