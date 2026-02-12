import React, { useState, useContext } from 'react';
import { ProgressContext } from '../../contexts/ProgressContext';
import { useSettings } from '../../contexts/settings/SettingsContext';
import './Settings.css';

const Settings = () => {
  const { progress, resetProgress, exportProgress, importProgress, toggleUnlockAllLessons } = useContext(ProgressContext);
  const { settings, updateSetting } = useSettings();
  const [importCode, setImportCode] = useState('');
  const [exportCode, setExportCode] = useState('');
  const [message, setMessage] = useState({ text: '', type: '' });
  
  // Track active settings tab
  const [activeTab, setActiveTab] = useState('general');
  
  const handleExportProgress = () => {
    const code = exportProgress();
    setExportCode(code);
    setMessage({ text: 'Progress exported successfully! Copy the code below.', type: 'success' });
    setTimeout(() => setMessage({ text: '', type: '' }), 5000);
  };
  
  const handleImportProgress = () => {
    if (!importCode.trim()) {
      setMessage({ text: 'Please enter an import code.', type: 'error' });
      return;
    }
    
    const success = importProgress(importCode);
    
    if (success) {
      setMessage({ text: 'Progress imported successfully! Reloading application...', type: 'success' });
      setImportCode('');
      
      // Reload the page to ensure all contexts (especially VocabContext) pick up the new data
      setTimeout(() => {
        window.location.reload();
      }, 1500);
    } else {
      setMessage({ text: 'Invalid import code. Please try again.', type: 'error' });
    }
    
    setTimeout(() => setMessage({ text: '', type: '' }), 5000);
  };
  
  const handleResetProgress = () => {
    if (window.confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
      resetProgress();
      setMessage({ text: 'Progress has been reset (including custom lists). Reloading...', type: 'success' });
      setTimeout(() => {
        window.location.reload();
      }, 1500);
    }
  };
  
  const handleToggleUnlockAllLessons = () => {
    toggleUnlockAllLessons();
    setMessage({ 
      text: progress.unlockAllLessons 
        ? 'Lessons will now follow the recommended order.' 
        : 'All lessons are now available to access in any order.', 
      type: 'success' 
    });
    setTimeout(() => setMessage({ text: '', type: '' }), 3000);
  };
  
  const copyToClipboard = () => {
    navigator.clipboard.writeText(exportCode)
      .then(() => {
        setMessage({ text: 'Code copied to clipboard!', type: 'success' });
        setTimeout(() => setMessage({ text: '', type: '' }), 3000);
      })
      .catch(err => {
        setMessage({ text: 'Failed to copy code. Please copy manually.', type: 'error' });
        setTimeout(() => setMessage({ text: '', type: '' }), 3000);
      });
  };
  
  // Removed system settings handlers
  
  return (
    <div className="settings">
      <h2>Settings</h2>
      
      {message.text && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}
      
      <div className="settings-tabs">
        <button 
          className={`tab-button ${activeTab === 'general' ? 'active' : ''}`}
          onClick={() => setActiveTab('general')}
        >
          General
        </button>
        <button 
          className={`tab-button ${activeTab === 'learning' ? 'active' : ''}`}
          onClick={() => setActiveTab('learning')}
        >
          Learning
        </button>
        <button 
          className={`tab-button ${activeTab === 'progress' ? 'active' : ''}`}
          onClick={() => setActiveTab('progress')}
        >
          Progress
        </button>
      </div>
      
      {/* General Settings */}
      {activeTab === 'general' && (
        <div className="settings-section card">
          <h3>General Settings</h3>
          <p className="setting-description">
            Glossary terms are always highlighted in content.
          </p>
          
          <div className="setting-option">
            <label className="toggle-label">
              <span>Auto-expand Sidebar</span>
              <div className="toggle-switch">
                <input 
                  type="checkbox" 
                  checked={settings.autoExpandSidebar} 
                  onChange={() => updateSetting('autoExpandSidebar', !settings.autoExpandSidebar)}
                />
                <span className="toggle-slider"></span>
              </div>
            </label>
            <p className="setting-description">
              {settings.autoExpandSidebar 
                ? "Glossary sidebar automatically expands when a term is clicked" 
                : "Glossary sidebar opens in compact mode first"}
            </p>
          </div>
        </div>
      )}
      
      {/* Appearance Settings section removed */}
      
      {/* Learning Settings */}
      {activeTab === 'learning' && (
        <div className="settings-section card">
          <h3>Learning Options</h3>
          <div className="setting-option">
            <label className="toggle-label">
              <span>Unlock All Lessons</span>
              <div className="toggle-switch">
                <input 
                  type="checkbox" 
                  checked={progress.unlockAllLessons} 
                  onChange={handleToggleUnlockAllLessons}
                />
                <span className="toggle-slider"></span>
              </div>
            </label>
            <p className="setting-description">
              {progress.unlockAllLessons 
                ? "All lessons are currently available regardless of completion order." 
                : "Lessons follow the recommended learning sequence."}
            </p>
          </div>
          
          <div className="setting-option">
            <label className="toggle-label">
              <span>Show Part of Speech Hint on Unrevealed Flashcards</span>
              <div className="toggle-switch">
                <input 
                  type="checkbox" 
                  checked={settings.vocabListDefault.showTypeLabelOnUnrevealedCard} 
                  onChange={() => updateSetting('vocabListDefault', {
                    ...settings.vocabListDefault,
                    showTypeLabelOnUnrevealedCard: !settings.vocabListDefault.showTypeLabelOnUnrevealedCard
                  })}
                />
                <span className="toggle-slider"></span>
              </div>
            </label>
            <p className="setting-description">
              {settings.vocabListDefault.showTypeLabelOnUnrevealedCard
                ? "Part of speech hints (e.g., 'Noun', 'Verb') are shown on the front of flashcards before revealing." 
                : "Part of speech hints are only shown after revealing the flashcard."}
            </p>
          </div>
          
          {/* Other learning options removed as they're already features in the vocab section by default */}
        </div>
      )}
      
      {/* System Settings section removed */}
      
      {/* Progress Management */}
      {activeTab === 'progress' && (
        <>
          <div className="settings-section card">
            <h3>Export Progress</h3>
            <p>Export your learning progress to use on another device or to save as a backup.</p>
            <button onClick={handleExportProgress} className="primary-btn">Export Progress</button>
            
            {exportCode && (
              <div className="export-code-container">
                <textarea 
                  className="export-code" 
                  value={exportCode} 
                  readOnly 
                />
                <button onClick={copyToClipboard} className="secondary-btn">Copy Code</button>
              </div>
            )}
          </div>
          
          <div className="settings-section card">
            <h3>Import Progress</h3>
            <p>Import your learning progress from another device or from a backup.</p>
            <textarea 
              className="import-code" 
              value={importCode}
              onChange={(e) => setImportCode(e.target.value)}
              placeholder="Paste your import code here..."
            />
            <button onClick={handleImportProgress} className="primary-btn">Import Progress</button>
          </div>
          
          <div className="settings-section card danger-zone">
            <h3>Reset Progress</h3>
            <p>This will reset all your learning progress. This action cannot be undone.</p>
            <button onClick={handleResetProgress} className="danger-btn">Reset All Progress</button>
          </div>
        </>
      )}
    </div>
  );
};

export default Settings;