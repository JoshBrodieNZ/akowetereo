import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { glossaryData, getTermsByHierarchyLevel } from '../../../data/glossary';
import { useGrammarTerms } from '../../../contexts/GrammarTermsContext';
import GrammarSelector from './GrammarSelector';
import GrammarTermEditor from './GrammarTermEditor';
import Toast from '../../ui/Toast';
import { formatGrammarTermToJsCode } from '../../../utils/debug/codeFormatter';
import { isOldFormatTerm, migrateGlossaryTerm } from '../../../utils/migration/glossaryMigration';
import './GrammarDebugPage.css';

const GrammarDebugPage = () => {
  const navigate = useNavigate();
  const { terms, addTerm, updateTerm, resetTerms, hasTemporaryChanges, generateTermCode } = useGrammarTerms();
  const [selectedTermId, setSelectedTermId] = useState(null);
  const [editedTerm, setEditedTerm] = useState(null);
  const [termExport, setTermExport] = useState('');
  const [showExport, setShowExport] = useState(false);
  const [showMigrationPrompt, setShowMigrationPrompt] = useState(false);
  const [showNewTermForm, setShowNewTermForm] = useState(false);
  const [newTermTab, setNewTermTab] = useState('basic');
  const [newTerm, setNewTerm] = useState({
    id: '',
    term: '',
    maoriTerm: '',
    shortDefinition: '',
    validated: false,
    elements: [
      {
        type: 'text',
        content: 'Enter the main definition and explanation here.'
      }
    ]
  });
  const [toast, setToast] = useState({ show: false, message: '', type: 'info' });
  
  // Handle term selection
  const handleTermSelect = (termId) => {
    setSelectedTermId(termId);
    
    // Find the selected term and create a deep copy
    const term = terms.find(term => term.id === termId);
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
  
  // Toggle the new term form
  const toggleNewTermForm = () => {
    const newState = !showNewTermForm;
    setShowNewTermForm(newState);
    
    if (newState) {
      // Reset the form when opening
      const timestamp = Date.now();
      setNewTerm({
        id: `new-term-${timestamp}`,
        term: '',
        maoriTerm: '',
        shortDefinition: '',
        validated: false,
        elements: [
          {
            type: 'text',
            content: 'Enter the main definition and explanation here.'
          }
        ]
      });
      
      // We only clear the selected term if we're showing the form
      // This allows us to return to editing the previously selected term when canceling
      if (selectedTermId) {
        // Save the current selection before clearing it
        localStorage.setItem('lastSelectedTermId', selectedTermId);
      }
    } else {
      // When closing the form, try to restore the previous selection
      const lastSelectedId = localStorage.getItem('lastSelectedTermId');
      if (lastSelectedId) {
        handleTermSelect(lastSelectedId);
        localStorage.removeItem('lastSelectedTermId'); // Clean up
      }
    }
  };
  
  // Handle changes to the new term form
  const handleNewTermChange = (field, value) => {
    setNewTerm(prev => ({
      ...prev,
      [field]: value
    }));
  };
  
  // Add a new element to the new term
  const handleAddNewTermElement = (type) => {
    let newElement = { type };
    
    // Initialize element based on type
    switch (type) {
      case 'text':
        newElement.content = '## New Text Content\n\nAdd your content here.';
        break;
      case 'explanation':
        newElement.content = 'Add explanation content here.';
        newElement.title = '';
        break;
      case 'note':
        newElement.content = 'Add a note here.';
        break;
      case 'example':
        newElement = {
          ...newElement,
          maori: 'Enter an example sentence in te reo Māori.',
          english: 'Enter the English translation.',
          explanation: 'Explain how this example demonstrates the concept.'
        };
        break;
      default:
        break;
    }
    
    // Add to elements array
    setNewTerm(prev => ({
      ...prev,
      elements: [...(prev.elements || []), newElement]
    }));
  };
  
  // Update an element in the new term
  const handleUpdateNewTermElement = (index, updatedElement) => {
    setNewTerm(prev => {
      const updatedElements = [...(prev.elements || [])];
      updatedElements[index] = updatedElement;
      
      return {
        ...prev,
        elements: updatedElements
      };
    });
  };
  
  // Remove an element from the new term
  const handleRemoveNewTermElement = (index) => {
    setNewTerm(prev => {
      const updatedElements = [...(prev.elements || [])];
      updatedElements.splice(index, 1);
      
      return {
        ...prev,
        elements: updatedElements
      };
    });
  };
  
  // Move an element up or down in the new term
  const handleMoveNewTermElement = (index, direction) => {
    if (direction !== 'up' && direction !== 'down') return;
    
    setNewTerm(prev => {
      const updatedElements = [...(prev.elements || [])];
      const newIndex = direction === 'up' ? index - 1 : index + 1;
      
      if (newIndex < 0 || newIndex >= updatedElements.length) return prev;
      
      const element = updatedElements[index];
      updatedElements.splice(index, 1);
      updatedElements.splice(newIndex, 0, element);
      
      return {
        ...prev,
        elements: updatedElements
      };
    });
  };
  
  // Handle creating a new term from the form data
  const handleCreateTerm = () => {
    // Basic validation
    if (!newTerm.id || !newTerm.term) {
      setToast({
        show: true,
        message: 'Term ID and English term are required',
        type: 'warning'
      });
      return;
    }
    
    // Make sure maoriTerm and shortDefinition are properly initialized
    // This prevents issues where shortDefinition might accidentally become maoriTerm
    const termToCreate = {
      ...newTerm,
      maoriTerm: newTerm.maoriTerm || '',
      shortDefinition: newTerm.shortDefinition || ''
    };
    
    // Check for duplicate ID
    const existingTerm = terms.find(term => term.id === newTerm.id);
    if (existingTerm) {
      setToast({
        show: true,
        message: `A term with ID "${newTerm.id}" already exists. Please choose a different ID.`,
        type: 'warning'
      });
      return;
    }
    
    // Use the prepared term data with properly initialized fields
    const createdTerm = termToCreate;
    
    // Add the term to the context
    addTerm(createdTerm);
    
    // Hide the form
    setShowNewTermForm(false);
    
    // We need a slight delay to ensure the form is fully hidden before showing the editor
    setTimeout(() => {
      // Set the new term as selected
      setSelectedTermId(createdTerm.id);
      setEditedTerm(createdTerm);
      setShowExport(false);
      setShowMigrationPrompt(false);
      
      // Clean up any saved selection
      localStorage.removeItem('lastSelectedTermId');
      
      setToast({
        show: true,
        message: 'New term created. Edit the content and generate code when finished.',
        type: 'success'
      });
    }, 50);
  };
  
  // Handle migration of term to new format
  const handleMigration = () => {
    const term = terms.find(term => term.id === selectedTermId);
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
    // Update term in the context
    updateTerm(updatedTerm);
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
      
      {hasTemporaryChanges && (
        <div className="temporary-changes-warning">
          <p>
            <strong>Note:</strong> Changes made here are temporary and will be lost on page refresh. 
            To make permanent changes, export the code and update the source files.
          </p>
        </div>
      )}
      
      {/* Removed migration prompt as we now automatically migrate */}
      
      <div className="grammar-debug-container">
        <div className="grammar-selector-container">
          <div className="selector-header">
            <h3>Grammar Terms</h3>
            <button 
              className="create-term-btn"
              onClick={toggleNewTermForm}
            >
              Create New Term
            </button>
          </div>
          
          <GrammarSelector 
            terms={terms}
            selectedTermId={selectedTermId}
            onSelectTerm={handleTermSelect}
            termsByLevel={getTermsByHierarchyLevel()}
          />
        </div>
        
        <div className="grammar-editor-container">
          {showNewTermForm ? (
            <>
              <div className="term-actions">
                <h3>Create New Grammar Term</h3>
                <div className="action-buttons">
                  <button 
                    onClick={toggleNewTermForm}
                    className="cancel-btn"
                  >
                    Cancel
                  </button>
                </div>
              </div>
              
              <div className="new-term-form">
                <div className="editor-tabs">
                <button 
                  className={`tab-btn ${newTermTab === 'basic' ? 'active' : ''}`}
                  onClick={() => setNewTermTab('basic')}
                >
                  Basic Information
                </button>
                <button 
                  className={`tab-btn ${newTermTab === 'elements' ? 'active' : ''}`}
                  onClick={() => setNewTermTab('elements')}
                >
                  Content Elements
                </button>
              </div>
                
                {newTermTab === 'basic' ? (
                  <div className="editor-tab basic-tab">
                    <div className="form-group">
                      <label>Term ID</label>
                      <input
                        type="text"
                        value={newTerm.id}
                        onChange={(e) => handleNewTermChange('id', e.target.value)}
                        placeholder="unique-term-id"
                      />
                      <div className="field-help">Unique identifier for this term (no spaces, use kebab-case)</div>
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label>English Term</label>
                        <input
                          type="text"
                          value={newTerm.term}
                          onChange={(e) => handleNewTermChange('term', e.target.value)}
                          placeholder="English grammar term"
                        />
                      </div>
                      <div className="form-group">
                        <label>Māori Term</label>
                        <input
                          type="text"
                          value={newTerm.maoriTerm}
                          onChange={(e) => handleNewTermChange('maoriTerm', e.target.value)}
                          placeholder="Te reo Māori equivalent"
                        />
                      </div>
                    </div>
                    <div className="form-group">
                      <label>Short Definition</label>
                      <input
                        type="text"
                        value={newTerm.shortDefinition}
                        onChange={(e) => handleNewTermChange('shortDefinition', e.target.value)}
                        placeholder="Brief definition for quick reference"
                      />
                    </div>
                    <div className="form-group checkbox-group">
                      <label>
                        <input 
                          type="checkbox" 
                          checked={newTerm.validated || false} 
                          onChange={(e) => handleNewTermChange('validated', e.target.checked)}
                        />
                        Validated Content
                      </label>
                      <div className="field-help">
                        Check if this content is validated and ready for production use.
                        Unvalidated content will be marked as placeholder in the application.
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="editor-tab elements-tab">
                    <div className="elements-header">
                      <h4>Elements ({newTerm.elements?.length || 0})</h4>
                      <div className="add-element-buttons">
                        <button onClick={() => handleAddNewTermElement('text')} className="add-btn">Add Text</button>
                        <button onClick={() => handleAddNewTermElement('explanation')} className="add-btn">Add Explanation</button>
                        <button onClick={() => handleAddNewTermElement('example')} className="add-btn">Add Example</button>
                        <button onClick={() => handleAddNewTermElement('note')} className="add-btn">Add Note</button>
                      </div>
                    </div>
                    
                    {(newTerm.elements || []).length === 0 ? (
                      <div className="elements-empty">
                        <p>No content elements yet. Use the buttons above to add content elements.</p>
                      </div>
                    ) : (
                      <div className="elements-list">
                        {(newTerm.elements || []).map((element, index) => (
                          <div key={index} className="element-preview">
                            <div className="element-header">
                              <h5>{element.type.charAt(0).toUpperCase() + element.type.slice(1)} Element</h5>
                              <div className="element-actions">
                                {index > 0 && (
                                  <button 
                                    onClick={() => handleMoveNewTermElement(index, 'up')} 
                                    className="move-btn"
                                  >
                                    ↑
                                  </button>
                                )}
                                {index < (newTerm.elements || []).length - 1 && (
                                  <button 
                                    onClick={() => handleMoveNewTermElement(index, 'down')} 
                                    className="move-btn"
                                  >
                                    ↓
                                  </button>
                                )}
                                <button 
                                  onClick={() => handleRemoveNewTermElement(index)} 
                                  className="delete-btn"
                                >
                                  Delete
                                </button>
                              </div>
                            </div>
                            
                            <div className="element-content-preview">
                              {element.type === 'text' && (
                                <div className="content-preview">
                                  <label>Content:</label>
                                  <textarea
                                    value={element.content}
                                    onChange={(e) => handleUpdateNewTermElement(index, {...element, content: e.target.value})}
                                    rows={4}
                                  />
                                </div>
                              )}
                              
                              {element.type === 'explanation' && (
                                <div className="content-preview">
                                  <div className="input-row">
                                    <label>Title (optional):</label>
                                    <input
                                      type="text"
                                      value={element.title || ''}
                                      onChange={(e) => handleUpdateNewTermElement(index, {...element, title: e.target.value})}
                                      placeholder="Section title"
                                    />
                                  </div>
                                  <label>Content:</label>
                                  <textarea
                                    value={element.content}
                                    onChange={(e) => handleUpdateNewTermElement(index, {...element, content: e.target.value})}
                                    rows={4}
                                  />
                                </div>
                              )}
                              
                              {element.type === 'example' && (
                                <div className="example-preview">
                                  <div className="input-row">
                                    <label>Māori:</label>
                                    <input
                                      type="text"
                                      value={element.maori || ''}
                                      onChange={(e) => handleUpdateNewTermElement(index, {...element, maori: e.target.value})}
                                      placeholder="Example sentence in te reo Māori"
                                    />
                                  </div>
                                  <div className="input-row">
                                    <label>English:</label>
                                    <input
                                      type="text"
                                      value={element.english || ''}
                                      onChange={(e) => handleUpdateNewTermElement(index, {...element, english: e.target.value})}
                                      placeholder="English translation"
                                    />
                                  </div>
                                  <div className="input-row">
                                    <label>Explanation:</label>
                                    <input
                                      type="text"
                                      value={element.explanation || ''}
                                      onChange={(e) => handleUpdateNewTermElement(index, {...element, explanation: e.target.value})}
                                      placeholder="Explanation of this example"
                                    />
                                  </div>
                                </div>
                              )}
                              
                              {element.type === 'note' && (
                                <div className="content-preview">
                                  <label>Content:</label>
                                  <textarea
                                    value={element.content}
                                    onChange={(e) => handleUpdateNewTermElement(index, {...element, content: e.target.value})}
                                    rows={3}
                                  />
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
                
                <div className="form-actions">
                  <button
                    onClick={handleCreateTerm}
                    className="primary-btn"
                  >
                    Create Term
                  </button>
                </div>
              </div>
            </>
          ) : editedTerm ? (
            <>
              <div className="term-actions">
                <h3>
                  Editing: {editedTerm.term}{editedTerm.maoriTerm ? ` (${editedTerm.maoriTerm})` : ''}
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
              <button 
                onClick={toggleNewTermForm} 
                className="primary-btn centered-btn"
              >
                Create New Term
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GrammarDebugPage;