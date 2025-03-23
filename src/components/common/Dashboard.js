import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ProgressContext } from '../../contexts/ProgressContext';
import './Dashboard.css';

const Dashboard = () => {
  const { progress } = useContext(ProgressContext);
  
  return (
    <div className="dashboard">
      <div className="welcome-card card">
        <h2>Kia ora!</h2>
        <p>Welcome to your te reo Māori grammar learning journey.</p>
        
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
              style={{ width: `${(progress.completedLessons.length / 10) * 100}%` }}
            ></div>
          </div>
          <p>{progress.completedLessons.length} of 10 lessons completed</p>
        </div>
        
        <div className="stat-card card">
          <h3>Score</h3>
          <div className="score-circle">
            <span className="score-number">{progress.score}</span>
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