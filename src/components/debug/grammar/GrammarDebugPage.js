import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { getTermsByHierarchyLevel } from '../../../data/glossary';
import { useGrammarTerms } from '../../../contexts/GrammarTermsContext';
import useGlossary from '../../../hooks/useGlossary';
import GrammarSelector from './GrammarSelector';
import GrammarTermEditor from './GrammarTermEditor';
import InteractiveSentenceEditor from '../lessons/InteractiveSentenceEditor';
import Toast from '../../ui/Toast';
import { formatGrammarTermToJson, formatAllGrammarTermsToJson, formatCombinedGlossaryToJson, formatGrammarTermToMarkdown, formatFullHierarchyToMarkdown } from '../../../utils/debug/codeFormatter';
import { isOldFormatTerm, migrateGlossaryTerm } from '../../../utils/migration/glossaryMigration';
import './GrammarDebugPage.css';

const GrammarDebugPage = () => {
  const navigate = useNavigate();
  const { openGlossary } = useGlossary();
  const { terms, hierarchy, addTerm, updateTerm, deleteTerm, updateHierarchy, hasTemporaryChanges} = useGrammarTerms();
  const [selectedTermId, setSelectedTermId] = useState(null);
  const [editedTerm, setEditedTerm] = useState(null);
  // Kept states for backward compatibility/safety, though mostly unused with the new instant-copy flow
  const [termExport, setTermExport] = useState('');
  const [showExport, setShowExport] = useState(false);
  const [showMigrationPrompt, setShowMigrationPrompt] = useState(false);
  const [showNewTermForm, setShowNewTermForm] = useState(false);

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
  const location = useLocation();
  
  // Auto-select term from URL query parameter
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const termId = params.get('term');
    
    if (termId && terms.length > 0) {
      // Avoid re-selecting if we're already on this term
      if (selectedTermId === termId) {
        return;
      }

      // Check if the term exists
      const termExists = terms.find(t => t.id === termId);
      if (termExists) {
        handleTermSelect(termId, false); // Pass false to avoid updating URL again
      }
    }
  }, [location.search, terms, selectedTermId]);
  
  // Handle term selection
  const handleTermSelect = (termId, updateUrl = true) => {
    setSelectedTermId(termId);
    
    // Update URL to match selected term
    if (updateUrl) {
      // Use replace to avoid filling history stack for every selection
      navigate(`?term=${termId}`, { replace: true });
    }
    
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
      case 'stub':
        newElement.content = 'This section is under construction.';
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
      case 'interactive-sentence':
        newElement = {
          ...newElement,
          parts: [{ type: 'text', content: 'New Interactive Sentence' }],
          translations: { 'New Interactive Sentence': 'Translation' }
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
  
  // Handle changes to the edited term
  const handleTermChange = (updatedTerm) => {
    // Check if ID is changing
    const originalId = selectedTermId;
    const newId = updatedTerm.id;

    setEditedTerm(updatedTerm);
    
    // Update term in the context, passing original ID so it knows which term to replace
    // even if the new ID is different
    updateTerm(updatedTerm, originalId);
    
    // If ID changed, update our selection state to match
    if (originalId !== newId) {
      setSelectedTermId(newId);
      // Also update local storage if needed? No, that's just for persistence across reloads
    }

    setShowExport(false);
  };
  
  // Copy text to clipboard helper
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

  // Combined generate and copy function
  const handleGenerateAndCopy = (type = 'single') => {
    let textToCopy = '';
    let successMsg = '';

    if (type === 'full') {
      textToCopy = formatCombinedGlossaryToJson(terms, hierarchy);
      successMsg = 'Combined glossary JSON (hierarchy + content) generated and copied to clipboard!';
    } else if (type === 'full-markdown') {
      textToCopy = formatFullHierarchyToMarkdown(terms, hierarchy);
      successMsg = 'Full glossary hierarchy (Markdown) generated and copied to clipboard!';
    } else if (type === 'markdown') {
      if (!editedTerm) {
         setToast({ show: true, message: 'No term selected.', type: 'warning' });
         return;
      }
      textToCopy = formatGrammarTermToMarkdown(editedTerm);
      successMsg = 'Term Markdown generated and copied to clipboard!';
    } else {
      if (!editedTerm) {
         setToast({ show: true, message: 'No term selected.', type: 'warning' });
         return;
      }
      // Create a deep copy to modify
      const termForExport = JSON.parse(JSON.stringify(editedTerm));
      
      // If we're updating a single term in the full file, usually we just want that object 
      // but formatted properly.
      textToCopy = formatGrammarTermToJson(termForExport);
      successMsg = 'Term JSON generated and copied to clipboard!';
    }

    copyToClipboard(textToCopy, successMsg);
  };

  // Handle preview in glossary sidebar
  const handlePreview = () => {
    if (!editedTerm) {
      setToast({ show: true, message: 'No term selected.', type: 'warning' });
      return;
    }
    openGlossary(editedTerm.id);
  };


  const handleUpdateHierarchy = (newHierarchy) => {
    updateHierarchy(newHierarchy);
  };

  const handleMoveTerm = (termId, direction) => {
    // Helper to swap items in an array, handling invisible items
    const swapInArray = (fullArray, itemId, direction) => {
        console.log(`--- Reorder Debug: ${itemId} (${direction}) ---`);
        console.log('Full Array (before):', fullArray);
        
        // 1. Get only the visible items (those that exist in terms)
        const visibleItems = fullArray.filter(id => terms.some(t => t.id === id));
        console.log('Visible Items:', visibleItems);
        
        const visibleIndex = visibleItems.indexOf(itemId);
        console.log(`Visible Index of ${itemId}:`, visibleIndex);
        
        if (visibleIndex === -1) {
            console.error('Item not found in visible items list!');
            return fullArray; 
        }
        
        let targetId = null;
        if (direction === 'up') {
            if (visibleIndex > 0) targetId = visibleItems[visibleIndex - 1];
        } else {
            if (visibleIndex < visibleItems.length - 1) targetId = visibleItems[visibleIndex + 1];
        }
        
        console.log(`Target Swap ID: ${targetId || 'None (cannot move)'}`);
        
        if (!targetId) return fullArray; // Cannot move
        
        // 2. Find their real indices in the full array and swap
        const realIndexA = fullArray.indexOf(itemId);
        const realIndexB = fullArray.indexOf(targetId);
        
        console.log(`Real Indices - Source: ${realIndexA}, Target: ${realIndexB}`);
        
        const newArray = [...fullArray];
        [newArray[realIndexA], newArray[realIndexB]] = [newArray[realIndexB], newArray[realIndexA]];
        
        console.log('Full Array (after swap):', newArray);
        return newArray;
    };

    // 1. Find the parent array containing this termId (Children Reordering)
    let parentIdFound = null;
    let childrenArray = null;

    // Check if it's a child of someone
    for (const [parentId, children] of Object.entries(hierarchy)) {
        if (children.includes(termId)) {
            parentIdFound = parentId;
            childrenArray = [...children]; // Copy
            break;
        }
    }

    if (parentIdFound) {
      const newChildrenArray = swapInArray(childrenArray, termId, direction);
      
      // Update hierarchy with new children array
      updateHierarchy({
          ...hierarchy,
          [parentIdFound]: newChildrenArray
      });
      return;
    }
    
    // 2. If not found as a child, it might be a top-level root (Root Reordering)
    if (Object.keys(hierarchy).includes(termId)) {
        console.log(`--- Root Reorder Debug: ${termId} (${direction}) ---`);
        
        // A "key" in hierarchy is not necessarily a top-level root (it could be a nested parent).
        // We must identify "True Roots": keys that are NOT present in any child array.
        const allChildIds = new Set(Object.values(hierarchy).flat());
        const allKeys = Object.keys(hierarchy);
        
        // Filter keys to find only those that are NOT children of anyone else
        const trueRootKeys = allKeys.filter(key => !allChildIds.has(key));
        console.log('True Root Keys:', trueRootKeys);
        
        // Now find visible roots among these true roots
        const visibleRootKeys = trueRootKeys.filter(id => terms.some(t => t.id === id));
        console.log('Visible Root Keys:', visibleRootKeys);
        
        const visibleIndex = visibleRootKeys.indexOf(termId);
        
        if (visibleIndex === -1) {
             console.warn('Term is a hierarchy key but not a True Root or not visible. Cannot reorder as root.');
             return;
        }
        
        let targetId = null;
        if (direction === 'up') {
            if (visibleIndex > 0) targetId = visibleRootKeys[visibleIndex - 1];
        } else {
            if (visibleIndex < visibleRootKeys.length - 1) targetId = visibleRootKeys[visibleIndex + 1];
        }
        
        console.log(`Target Swap ID (True Root): ${targetId || 'None'}`);
        
        if (!targetId) return;

        // Perform the swap in the main key list (allKeys) to preserve object order
        const indexA = allKeys.indexOf(termId);
        const indexB = allKeys.indexOf(targetId);
        
        console.log(`Swapping indices in full hierarchy keys: ${indexA} <-> ${indexB}`);
        
        const newKeys = [...allKeys];
        [newKeys[indexA], newKeys[indexB]] = [newKeys[indexB], newKeys[indexA]];
        
        // Reconstruct hierarchy object with new key order
        const newHierarchy = {};
        newKeys.forEach(key => {
            newHierarchy[key] = hierarchy[key];
        });
        
        updateHierarchy(newHierarchy);
    }
  };

  const handleDeleteTerm = () => {
    if (!editedTerm) return;
    
    if (window.confirm(`Are you sure you want to delete "${editedTerm.term}"? This cannot be undone.`)) {
      // 1. Remove from hierarchy
      const newHierarchy = { ...hierarchy };
      let hierarchyChanged = false;
      
      // Remove as a key (parent)
      if (newHierarchy[editedTerm.id]) {
        delete newHierarchy[editedTerm.id];
        hierarchyChanged = true;
      }
      
      // Remove from any children arrays
      for (const parentId in newHierarchy) {
        if (newHierarchy[parentId].includes(editedTerm.id)) {
          newHierarchy[parentId] = newHierarchy[parentId].filter(id => id !== editedTerm.id);
          hierarchyChanged = true;
        }
      }
      
      if (hierarchyChanged) {
        updateHierarchy(newHierarchy);
      }
      
      // 2. Delete the term
      deleteTerm(editedTerm.id);
      
      // 3. Reset selection
      setSelectedTermId(null);
      setEditedTerm(null);
      
      setToast({
        show: true,
        message: 'Term deleted successfully.',
        type: 'success'
      });
    }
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
            termsByLevel={getTermsByHierarchyLevel(terms, hierarchy)}
            hierarchy={hierarchy}
            onMoveTerm={handleMoveTerm}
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
                <div className="create-term-container">
                  <div className="editor-section basic-section">
                    <h4>Basic Information</h4>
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

                  <hr className="section-divider" />

                  <div className="editor-section elements-section">
                    <div className="elements-header">
                      <h4>Content Elements ({newTerm.elements?.length || 0})</h4>
                      <div className="add-element-buttons">
                        <button onClick={() => handleAddNewTermElement('text')} className="add-btn">Add Text</button>
                        <button onClick={() => handleAddNewTermElement('explanation')} className="add-btn">Add Explanation</button>
                        <button onClick={() => handleAddNewTermElement('stub')} className="add-btn">Add Stub</button>
                        <button onClick={() => handleAddNewTermElement('example')} className="add-btn">Add Example</button>
                        <button onClick={() => handleAddNewTermElement('note')} className="add-btn">Add Note</button>
                        <button onClick={() => handleAddNewTermElement('interactive-sentence')} className="add-btn">Add Interactive Sentence</button>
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
                              {/* ... element editors ... */}
                              
                              {element.type === 'interactive-sentence' && (
                                <InteractiveSentenceEditor 
                                  element={element} 
                                  onChange={(updated) => handleUpdateNewTermElement(index, updated)} 
                                />
                              )}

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

                              {element.type === 'stub' && (
                                <div className="content-preview">
                                  <label>Content:</label>
                                  <textarea
                                    value={element.content}
                                    onChange={(e) => handleUpdateNewTermElement(index, {...element, content: e.target.value})}
                                    rows={2}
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
                </div>
                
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
                    <button 
                      onClick={handlePreview}
                      className="export-btn preview"
                      style={{ marginRight: '8px' }}
                      title="Preview this term in the glossary sidebar"
                    >
                      Preview
                    </button>

                    <button 
                      onClick={() => handleGenerateAndCopy('full')}
                      className="export-btn secondary"
                      style={{ marginRight: '8px' }}
                    >
                      Copy Glossary JSON
                    </button>

                    <button 
                      onClick={() => handleGenerateAndCopy('full-markdown')}
                      className="export-btn secondary"
                      style={{ marginRight: '8px' }}
                      title="Copy full glossary structure as markdown"
                    >
                      Copy Glossary Markdown
                    </button>

                    <button 
                      onClick={() => handleGenerateAndCopy('single')}
                      className="export-btn"
                      style={{ marginRight: '8px' }}
                    >
                      Copy Term JSON
                    </button>
                    <button 
                      onClick={() => handleGenerateAndCopy('markdown')}
                      className="export-btn secondary"
                      style={{ marginRight: '8px' }}
                      title="Copy content as markdown for Google Docs"
                    >
                      Copy Markdown
                    </button>
                    <button 
                      onClick={handleDeleteTerm}
                      className="delete-term-btn"
                    >
                      Delete Term
                    </button>
                  </div>
              </div>
              
              <GrammarTermEditor 
                // Use a key that doesn't change when we edit the term's ID
                // We use selectedTermId which we update only when switching terms, 
                // OR we could use a dedicated "session" ID for the current edit session.
                // However, we recently updated handleTermChange to update selectedTermId on ID change.
                // To fix the focus loss, we need to NOT remount when ID changes.
                // Let's use a ref-tracking approach or just use a constant key when editing?
                // Better approach: separate "viewing" ID from "editing" data.
                key="term-editor" 
                term={editedTerm}
                onTermChange={handleTermChange}
                allTerms={terms}
                hierarchy={hierarchy}
                onHierarchyChange={handleUpdateHierarchy}
              />
              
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