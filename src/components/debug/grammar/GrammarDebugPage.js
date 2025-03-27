import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { glossaryData, getTermsByHierarchyLevel } from '../../../data/glossary';
import GrammarSelector from './GrammarSelector';
import GrammarTermEditor from './GrammarTermEditor';
import Toast from '../../ui/Toast';
import './GrammarDebugPage.css';

const GrammarDebugPage = () => {
  const navigate = useNavigate();
  const [selectedTermId, setSelectedTermId] = useState(null);
  const [editedTerm, setEditedTerm] = useState(null);
  const [termExport, setTermExport] = useState('');
  const [showExport, setShowExport] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'info' });
  
  // Handle term selection
  const handleTermSelect = (termId) => {
    setSelectedTermId(termId);
    
    // Find the selected term and create a deep copy to edit
    const term = glossaryData.find(term => term.id === termId);
    if (term) {
      setEditedTerm(JSON.parse(JSON.stringify(term)));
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
      hierarchyLevel: 0,
      validated: false,
      examples: []};
    
    setSelectedTermId(newTerm.id);
    setEditedTerm(newTerm);
    setShowExport(false);
    
    setToast({
      show: true,
      message: 'New term created. Make sure to change the ID before exporting.',
      type: 'info'
    });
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
    
    // Convert to JSON with proper spacing
    const termJson = JSON.stringify(termForExport, null, 2);
    
    // Convert to JavaScript object syntax
    let jsObjectCode = termJson
      .replace(/"([^"]+)":/g, '$1:'); // Remove quotes from property names

    // String handling - always use backticks for text that contains newlines or apostrophes
    jsObjectCode = jsObjectCode
      // First handle all text that contains newlines or apostrophes with backticks (maintaining the newlines)
      .replace(/"((?:[^"]|\\")*?)\\n((?:[^"]|\\")*?)"/gs, '`$1\n$2`') // Replace \n with actual newlines
      .replace(/"((?:[^"]|\\")*?)'((?:[^"]|\\")*?)"/gs, '`$1\'$2`') // Preserve apostrophes
      // Handle remaining strings with backticks to ensure consistency
      .replace(/"([^"]+)"/g, '`$1`')
      // Fix empty strings
      .replace(/""/g, '``')
    
    const exportText = `// ${editedTerm.term} (${editedTerm.maoriTerm}) glossary term
export default ${jsObjectCode};`;
    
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
                <h3>Editing: {editedTerm.term} ({editedTerm.maoriTerm})</h3>
                <button 
                  onClick={() => {
                    generateTermExport(true);
                    setTimeout(() => {
                      if (termExport) {
                        copyToClipboard(termExport, 'Grammar term code copied to clipboard!');
                      }
                    }, 100);
                  }}
                  className="export-btn"
                >
                  Copy Code
                </button>
              </div>
              
              <GrammarTermEditor 
                term={editedTerm}
                onTermChange={handleTermChange}
                allTerms={glossaryData}
              />
              
              {/* Hidden textarea for copy operation */}
              <div className="hidden-export-content" style={{ display: 'none' }}>
                <textarea 
                  id="termExportArea"
                  value={termExport}
                  readOnly
                />
              </div>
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