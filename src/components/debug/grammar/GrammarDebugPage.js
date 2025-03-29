import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { glossaryData, getTermsByHierarchyLevel } from '../../../data/glossary';
import GrammarSelector from './GrammarSelector';
import GrammarTermEditor from './GrammarTermEditor';
import Toast from '../../ui/Toast';
import { formatGrammarTermToJsCode } from '../../../utils/debug/codeFormatter';
import { isOldFormatTerm, migrateGlossaryTerm } from '../../../utils/migration/glossaryMigration';
import './GrammarDebugPage.css';

const GrammarDebugPage = () => {
  const navigate = useNavigate();
  const [selectedTermId, setSelectedTermId] = useState(null);
  const [editedTerm, setEditedTerm] = useState(null);
  const [termExport, setTermExport] = useState('');
  const [showExport, setShowExport] = useState(false);
  const [showMigrationPrompt, setShowMigrationPrompt] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'info' });
  
  // Handle term selection
  const handleTermSelect = (termId) => {
    setSelectedTermId(termId);
    
    // Find the selected term and create a deep copy
    const term = glossaryData.find(term => term.id === termId);
    if (term) {
      const termCopy = JSON.parse(JSON.stringify(term));
      
      // Check if this is an old format term
      if (isOldFormatTerm(termCopy)) {
        // Automatically migrate to new format
        const migratedTerm = migrateGlossaryTerm(termCopy);
        setEditedTerm(migratedTerm);
        
        setToast({
          show: true,
          message: 'Term automatically migrated to the new flexible elements structure.',
          type: 'info'
        });
      } else {
        // New format or already migrated
        setEditedTerm(termCopy);
      }
      setShowMigrationPrompt(false);
      setShowExport(false);
    }
  };
  
  // Handle creating a new term
  const handleCreateTerm = () => {
    const newTerm = {
      id: 'new-term',
      term: 'New Term',
      maoriTerm: 'Kupu Hou',
      shortDefinition: 'Short definition for the new term',
      validated: false,
      // Use the new format with elements array
      elements: [
        {
          type: 'text',
          content: 'Enter the main definition and explanation here.'
        }
      ]
    };
    
    setSelectedTermId(newTerm.id);
    setEditedTerm(newTerm);
    setShowExport(false);
    setShowMigrationPrompt(false);
    
    setToast({
      show: true,
      message: 'New term created. Make sure to change the ID before exporting.',
      type: 'info'
    });
  };
  
  // Handle migration of term to new format
  const handleMigration = () => {
    const term = glossaryData.find(term => term.id === selectedTermId);
    if (!term) return;
    
    // Create a deep copy to edit
    const termCopy = JSON.parse(JSON.stringify(term));
    
    // Always migrate to the new format
    const migratedTerm = migrateGlossaryTerm(termCopy);
    setEditedTerm(migratedTerm);
    
    setToast({
      show: true,
      message: 'Term migrated to new format with flexible elements structure.',
      type: 'success'
    });
    
    setShowMigrationPrompt(false);
  };
  
  // Handle changes to the edited term
  const handleTermChange = (updatedTerm) => {
    setEditedTerm(updatedTerm);
    setShowExport(false);
  };
  
  // Generate code export
  const generateTermExport = (showWarnings = true) => {
    if (!editedTerm) {
      if (showWarnings) {
        setToast({
          show: true,
          message: 'No term to export. Please select a term first.',
          type: 'warning'
        });
      }
      return;
    }
    
    // Create a deep copy of the term to modify for export
    const termForExport = JSON.parse(JSON.stringify(editedTerm));
    
    // Use the centralized formatting utility
    const exportText = formatGrammarTermToJsCode(termForExport);
    
    setTermExport(exportText);
    setShowExport(true);
  };
  
  // Copy text to clipboard
  const copyToClipboard = (text, successMessage) => {
    navigator.clipboard.writeText(text)
      .then(() => {
        setToast({
          show: true,
          message: successMessage,
          type: 'success'
        });
      })
      .catch(err => {
        setToast({
          show: true,
          message: 'Failed to copy to clipboard: ' + err.message,
          type: 'error'
        });
      });
  };
  
  return (
    <div className="grammar-debug-page">
      {toast.show && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast({ ...toast, show: false })}
        />
      )}
      
      <div className="grammar-debug-header">
        <h2 className="page-title">Grammar Debug Tool</h2>
        <button 
          className="back-to-dashboard"
          onClick={() => navigate('/debug')}
        >
          Back to Debug Dashboard
        </button>
      </div>
      
      <div className="debug-warning">
        <p><strong>Note:</strong> This tool is for development purposes only. Changes made here 
        will not be saved to the application. You must copy the exported code and manually update 
        the appropriate files in the codebase.</p>
      </div>
      
      {/* Removed migration prompt as we now automatically migrate */}
      
      <div className="grammar-debug-container">
        <div className="grammar-selector-container">
          <div className="selector-header">
            <h3>Grammar Terms</h3>
            <button 
              className="create-term-btn"
              onClick={handleCreateTerm}
            >
              Create New Term
            </button>
          </div>
          
          <GrammarSelector 
            terms={glossaryData}
            selectedTermId={selectedTermId}
            onSelectTerm={handleTermSelect}
            termsByLevel={getTermsByHierarchyLevel()}
          />
        </div>
        
        <div className="grammar-editor-container">
          {editedTerm ? (
            <>
              <div className="term-actions">
                <h3>
                  Editing: {editedTerm.term} ({editedTerm.maoriTerm})
                  {isOldFormatTerm(editedTerm) && (
                    <span className="legacy-format-badge">Legacy Format</span>
                  )}
                </h3>
                <div className="action-buttons">
                  {/* Removed manual migration button as we now automatically migrate */}
                  <button 
                    onClick={() => {
                      // For the first click, just generate the export if needed
                      if (!showExport) {
                        generateTermExport(true);
                      } else {
                        // For subsequent clicks when export is already visible, copy it
                        copyToClipboard(termExport, 'Grammar term code copied to clipboard!');
                      }
                    }}
                    className="export-btn"
                  >
                    {showExport ? 'Copy Code' : 'Generate Code'}
                  </button>
                </div>
              </div>
              
              <GrammarTermEditor 
                key={selectedTermId} // Stable key prevents remounting when only content changes
                term={editedTerm}
                onTermChange={handleTermChange}
                allTerms={glossaryData}
              />
              
              {showExport && (
                <div className="export-container">
                  <h3>Generated Code</h3>
                  <pre className="code-preview">
                    {termExport}
                  </pre>
                  <button 
                    onClick={() => copyToClipboard(termExport, 'Grammar term code copied to clipboard!')}
                    className="copy-code-btn"
                  >
                    Copy Code
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="no-term-selected">
              <p>Select a grammar term from the left panel or create a new one.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GrammarDebugPage;