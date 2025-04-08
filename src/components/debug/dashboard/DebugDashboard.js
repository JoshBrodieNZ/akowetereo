import React from 'react';
import { useNavigate } from 'react-router-dom';
import './DebugDashboard.css';

const DebugDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="debug-dashboard">
      <h2 className="page-title">Debug Tools</h2>
      
      <div className="debug-warning">
        <p><strong>Note:</strong> These tools are for development purposes only. Changes made here 
        will not be saved to the application. You must copy the exported code and manually update 
        the appropriate files in the codebase.</p>
      </div>
      
      <div className="debug-tools-grid">
        <div 
          className="debug-tool-card" 
          onClick={() => navigate('/debug/vocabulary')}
        >
          <h3>Vocabulary Editor</h3>
          <p>Edit vocabulary lists and words</p>
          <ul>
            <li>Manage vocabulary lists</li>
            <li>Add, edit, or remove words</li>
            <li>Validate vocabulary entries</li>
            <li>Generate exportable code</li>
          </ul>
        </div>
        
        <div 
          className="debug-tool-card" 
          onClick={() => navigate('/debug/lessons')}
        >
          <h3>Lesson Editor</h3>
          <p>Edit lessons, slides, and sentence breakdowns</p>
          <ul>
            <li>Manage lesson content and slides</li>
            <li>Edit example sentences</li>
            <li>Create sentence breakdowns</li>
            <li>Generate exportable code</li>
          </ul>
        </div>
        
        <div 
          className="debug-tool-card" 
          onClick={() => navigate('/debug/streams')}
        >
          <h3>Stream Editor</h3>
          <p>Manage lesson streams and progression</p>
          <ul>
            <li>Create and edit streams</li>
            <li>Organize lessons into streams</li>
            <li>Edit stream wrap-up content</li>
            <li>Manage level progression</li>
          </ul>
        </div>
        
        <div 
          className="debug-tool-card" 
          onClick={() => navigate('/debug/exercises')}
        >
          <h3>Exercise Editor</h3>
          <p>Create and edit learning exercises</p>
          <ul>
            <li>Create different exercise types</li>
            <li>Edit multiple choice questions</li>
            <li>Create matching and word arrangement activities</li>
            <li>Generate exportable code</li>
          </ul>
        </div>
        
        <div 
          className="debug-tool-card" 
          onClick={() => navigate('/debug/grammar')}
        >
          <h3>Grammar Editor</h3>
          <p>Edit grammar terms and hierarchies</p>
          <ul>
            <li>Manage grammar term definitions</li>
            <li>Edit parent/child relationships</li>
            <li>Manage related terms</li>
            <li>Generate exportable code</li>
          </ul>
        </div>
        
        <div 
          className="debug-tool-card" 
          onClick={() => navigate('/debug/markdown-test')}
        >
          <h3>Markdown Parser Test</h3>
          <p>Test new React-friendly Markdown implementation</p>
          <ul>
            <li>View custom glossary link parsing</li>
            <li>Test vocabulary list references</li>
            <li>Verify table and formatting support</li>
            <li>Compare with original component</li>
          </ul>
        </div>
        
        <div 
          className="debug-tool-card" 
          onClick={() => navigate('/debug/resource-editor')}
        >
          <h3>Resource Editor</h3>
          <p>Edit further reading materials</p>
          <ul>
            <li>Manage external learning resources</li>
            <li>Add books and online references</li>
            <li>Categorize resources by type</li>
            <li>Generate exportable code</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DebugDashboard;