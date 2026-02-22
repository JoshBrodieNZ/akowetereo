import React, { useState, useRef } from 'react';
import Toast from '../ui/Toast';
import MarkdownWithGlossary from '../common/MarkdownWithGlossary';
import './VocabListEditor.css';
import './ValidationModal.css';

const VocabListEditor = ({ words, allWords = [], onAddWord, onAddExistingWord, onUpdateWord, onDeleteWord, duplicateWordIds = [], wordSources = {} }) => {
  const [toast, setToast] = useState({ show: false, message: '', type: 'info' });
  const [editingWordId, setEditingWordId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [addMode, setAddMode] = useState('create'); // 'create' or 'existing'
  const [existingSearchTerm, setExistingSearchTerm] = useState('');
  const [reviewMode, setReviewMode] = useState(false);
  const [currentReviewIndex, setCurrentReviewIndex] = useState(0);
  const [hideValidated, setHideValidated] = useState(false);
  const [newWord, setNewWord] = useState({
    maori: '',
    english: '',
    example: '',
    exampleTranslation: '',
    note: '',
    type: ''
  });
  
  // Word being edited (separate state to avoid modifying the original until save)
  const [editingWord, setEditingWord] = useState(null);

  // Filter words based on search term and validation status
  const filteredWords = words.filter(word => {
    const matchesSearch = word.maori.toLowerCase().includes(searchTerm.toLowerCase()) ||
      word.english.toLowerCase().includes(searchTerm.toLowerCase());
      
    if (hideValidated && word.validated) {
      return false;
    }
    
    return matchesSearch;
  });

  // Filter existing words for the "Add Existing" feature
  const filteredExistingWords = (allWords || []).filter(word => {
    // Exclude words already in the list
    if (words.some(w => w.id === word.id)) return false;
    
    // Filter by search term
    if (!existingSearchTerm) return false;
    
    return word.maori.toLowerCase().includes(existingSearchTerm.toLowerCase()) ||
           word.english.toLowerCase().includes(existingSearchTerm.toLowerCase());
  }).slice(0, 50);

  // Start editing a word
  const startEditing = (word) => {
    setEditingWordId(word.id);
    setEditingWord({ ...word });
    setShowAddForm(false);
    
    // Allow DOM to update before adjusting text areas
    setTimeout(() => {
      // Get all textareas for this row and adjust their heights
      const textareas = document.querySelectorAll(`tr[data-word-id="${word.id}"] textarea`);
      textareas.forEach(textarea => {
        // Reset height first to get accurate scrollHeight
        textarea.style.height = 'auto';
        // Set height based on content (+2px to prevent scrollbar)
        textarea.style.height = (textarea.scrollHeight + 2) + 'px';
      });
    }, 0);
  };

  // Cancel editing
  const cancelEditing = () => {
    setEditingWordId(null);
    setEditingWord(null);
  };

  // Save edited word
  const saveWord = (markValidated = true) => {
    if (editingWord) {
      // Add/update the validated property
      const updatedWord = {
        ...editingWord,
        validated: markValidated ? true : editingWord.validated
      };
      onUpdateWord(updatedWord);
      setEditingWordId(null);
      setEditingWord(null);
    }
  };

  // Auto-resize textarea based on content
  const autoResizeTextarea = (textarea) => {
    if (!textarea) return;
    
    // Reset height first to get accurate scrollHeight
    textarea.style.height = 'auto';
    // Set height based on content
    textarea.style.height = (textarea.scrollHeight + 2) + 'px';
  };
  
  // Handle changes to the edited word
  const handleEditChange = (field, value, event) => {
    setEditingWord(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Auto-resize the textarea when content changes
    if (event && event.target) {
      autoResizeTextarea(event.target);
    }
  };

  // Handle changes to the new word form
  const handleNewWordChange = (field, value) => {
    setNewWord(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Add a new word
  const handleAddNewWord = () => {
    // Basic validation
    if (!newWord.maori || !newWord.english) {
      setToast({
        show: true,
        message: 'Māori and English fields are required',
        type: 'warning'
      });
      return;
    }

    onAddWord(newWord);
    
    // Reset form
    setNewWord({
      maori: '',
      english: '',
      example: '',
      exampleTranslation: '',
      note: '',
      type: ''
    });
    
    setShowAddForm(false);
  };

  // Toggle add form
  const toggleAddForm = () => {
    setShowAddForm(!showAddForm);
    setEditingWordId(null);
    setEditingWord(null);
    setReviewMode(false);
  };
  
  // Textareas refs for the modal
  const modalTextareasRef = useRef([]);
  
  // Function to adjust textarea heights in the modal
  const adjustModalTextareas = () => {
    if (modalTextareasRef.current) {
      setTimeout(() => {
        const textareas = document.querySelectorAll('.validation-modal textarea');
        textareas.forEach(textarea => {
          // Reset height first
          textarea.style.height = 'auto';
          // Set height based on content
          textarea.style.height = (textarea.scrollHeight + 2) + 'px';
        });
      }, 0);
    }
  };
  
  // Start the review mode
  const startReviewMode = (startingIndex = null) => {
    if (words.length === 0) {
      setToast({
        show: true,
        message: 'No words to review',
        type: 'warning'
      });
      return;
    }
    
    setReviewMode(true);
    setShowAddForm(false);
    
    let indexToUse = 0;

    // Use provided starting index if valid (checking null explicitly as 0 is falsy)
    if (startingIndex !== null && typeof startingIndex === 'number' && startingIndex >= 0 && startingIndex < words.length) {
       indexToUse = startingIndex;
    } else {
       // Otherwise try to find the first unvalidated word
       const firstUnvalidatedIndex = words.findIndex(word => !word.validated);
       if (firstUnvalidatedIndex !== -1) {
         indexToUse = firstUnvalidatedIndex;
       }
    }
    
    setCurrentReviewIndex(indexToUse);
    
    // Set the current word to edit
    setEditingWord({ ...words[indexToUse] });
    setEditingWordId(words[indexToUse].id);
    
    // Adjust modal textarea heights after rendering
    adjustModalTextareas();
  };

  // Start review from a specific word
  const startReviewFromWord = (wordId) => {
    const index = words.findIndex(w => w.id === wordId);
    if (index !== -1) {
      startReviewMode(index);
    }
  };
  
  // Move to next word in review mode
  const reviewNextWord = () => {
    // Save current word with validation
    if (editingWord) {
      // Add the validated property
      const updatedWord = {
        ...editingWord,
        validated: true
      };
      onUpdateWord(updatedWord);
      
      // Update the words array in state to reflect changes
      const updatedWords = words.map(word => 
        word.id === updatedWord.id ? updatedWord : word
      );
      
      // Find the next unvalidated word
      let nextIndex = (currentReviewIndex + 1) % updatedWords.length;
      const startIndex = nextIndex;
      let foundUnvalidated = false;
      
      // Check potential next words until we find an unvalidated one or loop back
      do {
        if (!updatedWords[nextIndex].validated) {
          foundUnvalidated = true;
          break;
        }
        nextIndex = (nextIndex + 1) % updatedWords.length;
      } while (nextIndex !== startIndex);
      
      // If no unvalidated words found (and we looped back)
      if (!foundUnvalidated) {
        setToast({
          show: true,
          message: 'All words have been validated! Review completed.',
          type: 'success'
        });
        setReviewMode(false);
        setEditingWordId(null);
        setEditingWord(null);
        return;
      }
      
      setCurrentReviewIndex(nextIndex);
      setEditingWord({ ...updatedWords[nextIndex] });
      setEditingWordId(updatedWords[nextIndex].id);
      
      // Adjust modal textarea heights after rendering
      adjustModalTextareas();
    }
  };
  
  // Skip current word without validation
  const skipWord = () => {
    // Save current word without validation
    if (editingWord) {
      // Keep the existing validation status
      const updatedWord = {
        ...editingWord,
        validated: editingWord.validated || false // Maintain existing status
      };
      onUpdateWord(updatedWord);
      
      // Update the words array in state to reflect changes
      const updatedWords = words.map(word => 
        word.id === updatedWord.id ? updatedWord : word
      );
      
      // Find the next unvalidated word
      let nextIndex = (currentReviewIndex + 1) % updatedWords.length;
      const startIndex = nextIndex;
      let foundUnvalidated = false;
      
      // Check potential next words until we find an unvalidated one or loop back
      do {
        if (!updatedWords[nextIndex].validated) {
          foundUnvalidated = true;
          break;
        }
        nextIndex = (nextIndex + 1) % updatedWords.length;
      } while (nextIndex !== startIndex);
      
      // If no unvalidated words found (meaning all words are validated)
      if (!foundUnvalidated) {
        setToast({
          show: true,
          message: 'All words have been validated! Review completed.',
          type: 'success'
        });
        setReviewMode(false);
        setEditingWordId(null);
        setEditingWord(null);
        return;
      }
      
      setCurrentReviewIndex(nextIndex);
      setEditingWord({ ...updatedWords[nextIndex] });
      setEditingWordId(updatedWords[nextIndex].id);
      
      // Adjust modal textarea heights after rendering
      adjustModalTextareas();
    }
  };
  
  // Exit review mode
  const exitReviewMode = () => {
    // Save current word if needed
    if (editingWord) {
      // Keep the existing validation status
      const updatedWord = {
        ...editingWord,
        validated: editingWord.validated || false // Maintain existing status
      };
      onUpdateWord(updatedWord);
    }
    
    setReviewMode(false);
    setEditingWordId(null);
    setEditingWord(null);
  };

  // Handle delete with confirmation
  const handleDelete = (wordId) => {
    // For delete confirmation, we'll still use confirm since it requires immediate user interaction
    if (window.confirm('Are you sure you want to delete this word?')) {
      onDeleteWord(wordId);
      if (editingWordId === wordId) {
        cancelEditing();
      }
      setToast({
        show: true,
        message: 'Word deleted successfully',
        type: 'info'
      });
    }
  };

  return (
    <div className="vocab-list-editor">
      {toast.show && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast({ ...toast, show: false })}
        />
      )}
      <div className="editor-header">
        <div className="search-container">
          <input
            type="text"
            placeholder="Search words..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        
        <div className="filter-controls">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={hideValidated}
              onChange={(e) => setHideValidated(e.target.checked)}
            />
            Hide Validated
          </label>
        </div>

        <div className="editor-actions">
          <button 
            className="review-words-btn"
            onClick={startReviewMode}
          >
            Review & Validate Words
          </button>
          <button 
            className="add-word-btn"
            onClick={toggleAddForm}
          >
            {showAddForm ? 'Cancel' : 'Add Word'}
          </button>
        </div>
      </div>

      {/* Add New Word Form */}
      {showAddForm && (
        <div className="add-word-form">
          <div className="add-mode-tabs" style={{ display: 'flex', marginBottom: '15px', borderBottom: '1px solid #ddd' }}>
            <button 
              className={`tab-btn ${addMode === 'create' ? 'active' : ''}`}
              onClick={() => setAddMode('create')}
              style={{
                padding: '10px 15px',
                background: addMode === 'create' ? '#e6f7ff' : 'transparent',
                border: 'none',
                borderBottom: addMode === 'create' ? '2px solid #1890ff' : 'none',
                fontWeight: addMode === 'create' ? 'bold' : 'normal',
                cursor: 'pointer',
                marginRight: '10px'
              }}
            >
              Create New Word
            </button>
            <button 
              className={`tab-btn ${addMode === 'existing' ? 'active' : ''}`}
              onClick={() => setAddMode('existing')}
              style={{
                padding: '10px 15px',
                background: addMode === 'existing' ? '#e6f7ff' : 'transparent',
                border: 'none',
                borderBottom: addMode === 'existing' ? '2px solid #1890ff' : 'none',
                fontWeight: addMode === 'existing' ? 'bold' : 'normal',
                cursor: 'pointer'
              }}
            >
              Add Existing Word from Library
            </button>
          </div>

          {addMode === 'create' ? (
            <>
              <h3>Add New Word</h3>
              <div className="form-group">
                <label>Māori</label>
                <input
                  type="text"
                  value={newWord.maori}
                  onChange={(e) => handleNewWordChange('maori', e.target.value)}
                  placeholder="Māori word"
                />
              </div>
              <div className="form-group">
                <label>English</label>
                <input
                  type="text"
                  value={newWord.english}
                  onChange={(e) => handleNewWordChange('english', e.target.value)}
                  placeholder="English translation"
                />
              </div>
              <div className="form-group">
                <label>Example Sentence</label>
                <input
                  type="text"
                  value={newWord.example}
                  onChange={(e) => handleNewWordChange('example', e.target.value)}
                  placeholder="Example sentence in Māori"
                />
              </div>
              <div className="form-group">
                <label>Example Translation</label>
                <input
                  type="text"
                  value={newWord.exampleTranslation}
                  onChange={(e) => handleNewWordChange('exampleTranslation', e.target.value)}
                  placeholder="English translation of example"
                />
              </div>
              <div className="form-group">
                <label>Type (optional)</label>
                <input
                  type="text"
                  value={newWord.type || ''}
                  onChange={(e) => handleNewWordChange('type', e.target.value)}
                  placeholder="e.g. tuumahi, tuuingoa"
                />
              </div>
              <div className="form-group">
                <label>Note (optional)</label>
                <textarea
                  value={newWord.note}
                  onChange={(e) => handleNewWordChange('note', e.target.value)}
                  placeholder="Additional notes or contextual information"
                />
              </div>
              <div className="form-actions">
                <button onClick={handleAddNewWord} className="save-btn">Add Word</button>
                <button onClick={toggleAddForm} className="cancel-btn">Cancel</button>
              </div>
            </>
          ) : (
            <>
              <h3>Find Existing Word</h3>
              <div className="form-group">
                <label>Search Global Library</label>
                <input
                  type="text"
                  value={existingSearchTerm}
                  onChange={(e) => setExistingSearchTerm(e.target.value)}
                  placeholder="Search for a word..."
                  autoFocus
                />
                <div className="field-help">Search for words already in the system to add to this list.</div>
              </div>

              <div className="existing-words-results" style={{ maxHeight: '300px', overflowY: 'auto', border: '1px solid #eee', borderRadius: '4px', marginTop: '10px' }}>
                {existingSearchTerm ? (
                  filteredExistingWords.length > 0 ? (
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                      {filteredExistingWords.map(word => (
                        <li key={word.id} style={{ padding: '10px', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <div>
                            <div style={{ fontWeight: 'bold' }}>{word.maori}</div>
                            <div style={{ color: '#666', fontSize: '0.9em' }}>{word.english}</div>
                            <div style={{ color: '#999', fontSize: '0.8em' }}>ID: {word.id}</div>
                          </div>
                          <button 
                            onClick={() => onAddExistingWord(word)}
                            style={{
                              padding: '5px 10px',
                              background: '#52c41a',
                              color: 'white',
                              border: 'none',
                              borderRadius: '4px',
                              cursor: 'pointer'
                            }}
                          >
                            Add
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div style={{ padding: '20px', textAlign: 'center', color: '#999' }}>No matching words found.</div>
                  )
                ) : (
                  <div style={{ padding: '20px', textAlign: 'center', color: '#999' }}>Type to search for existing words...</div>
                )}
              </div>
              
              <div className="form-actions" style={{ marginTop: '15px' }}>
                <button onClick={toggleAddForm} className="cancel-btn">Close</button>
              </div>
            </>
          )}
        </div>
      )}

      {/* Validation Modal */}
      {reviewMode && editingWord && (
        <div className="validation-modal-overlay">
          <div className="validation-modal">
            <div className="validation-modal-header">
              <h3>Validate Vocabulary Entry</h3>
              <div className="validation-progress">
                Word {currentReviewIndex + 1} of {words.length}
                {(() => {
                  const editingOriginalId = editingWord.originalId || editingWord.id;
                  const definitionsGroup = allWords.filter(w => (w.originalId || w.id) === editingOriginalId);
                  if (definitionsGroup.length > 1) {
                    const currentDefIndex = definitionsGroup.findIndex(w => w.id === editingWord.id);
                    return <span style={{ marginLeft: '10px', fontSize: '0.9em', opacity: 0.8 }}>(Definition {currentDefIndex + 1} of {definitionsGroup.length})</span>;
                  }
                  return null;
                })()}
              </div>
            </div>
            
            <div className="validation-modal-body">
              <div className="validation-form">
                {(() => {
                  const editingOriginalId = editingWord.originalId || editingWord.id;
                  const otherDefs = allWords.filter(w => (w.originalId || w.id) === editingOriginalId && w.id !== editingWord.id);
                  if (otherDefs.length > 0) {
                    return (
                      <div className="other-definitions-context" style={{ marginBottom: '15px', padding: '10px', backgroundColor: '#e6f7ff', borderRadius: '4px', border: '1px solid #91d5ff' }}>
                        <h4 style={{ margin: '0 0 8px 0', fontSize: '0.9em', color: '#0050b3' }}>Context: Other Definitions for this Word</h4>
                        <ul style={{ margin: '0', paddingLeft: '20px', fontSize: '0.85em', color: '#0050b3' }}>
                          {otherDefs.map(def => (
                            <li key={def.id}>
                              <strong>{def.english}</strong> {def.validated ? ' (Validated)' : ''}
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  }
                  return null;
                })()}
                
                <div className="form-group">
                  <label>Māori Term</label>
                  <textarea
                    value={editingWord.maori}
                    onChange={(e) => handleEditChange('maori', e.target.value, e)}
                    className="edit-textarea maori-textarea"
                    rows="1"
                  />
                </div>
                
                <div className="form-group">
                  <label>English Translation</label>
                  <textarea
                    value={editingWord.english}
                    onChange={(e) => handleEditChange('english', e.target.value, e)}
                    className="edit-textarea english-textarea"
                    rows="1"
                  />
                </div>
                
                <div className="form-group">
                  <label>Example Sentence</label>
                  <textarea
                    value={editingWord.example || ''}
                    onChange={(e) => handleEditChange('example', e.target.value, e)}
                    className="edit-textarea example-textarea"
                    rows="2"
                  />
                </div>
                
                <div className="form-group">
                  <label>Example Translation</label>
                  <textarea
                    value={editingWord.exampleTranslation || ''}
                    onChange={(e) => handleEditChange('exampleTranslation', e.target.value, e)}
                    className="edit-textarea translation-textarea"
                    rows="2"
                  />
                </div>
                
                <div className="form-group">
                  <label>Type (optional)</label>
                  <input
                    type="text"
                    value={editingWord.type || ''}
                    onChange={(e) => handleEditChange('type', e.target.value, e)}
                    placeholder="e.g. tuumahi, tuuingoa"
                    className="edit-input type-input"
                    style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px', width: '100%', boxSizing: 'border-box' }}
                  />
                </div>
                
                <div className="form-group">
                  <label>Note (optional)</label>
                  <textarea
                    value={editingWord.note || ''}
                    onChange={(e) => handleEditChange('note', e.target.value, e)}
                    placeholder="Optional notes"
                    className="edit-textarea note-textarea"
                    rows="3"
                  />
                </div>
                
                {duplicateWordIds.includes(editingWord.id) && (
                  <div className="validation-warning">
                    <strong>Warning:</strong> This word ID is defined in multiple vocabulary files.
                    <div className="duplicate-lists">
                      {wordSources[editingWord.id]?.join(', ')}
                    </div>
                    <div className="warning-note">
                      This is an issue that should be fixed. Each word ID should only be defined in one file.
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            <div className="validation-modal-footer">
              <button 
                className="validate-btn"
                onClick={reviewNextWord}
              >
                Validate & Next
              </button>
              <button 
                className="skip-btn"
                onClick={skipWord}
              >
                Save & Skip
              </button>
              <button 
                className="exit-review-btn"
                onClick={exitReviewMode}
              >
                Exit Review
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Words Table */}
      <div className="words-table-container">
        <div className="table-info">
          <div className="word-count">{filteredWords.length} words</div>
          <div className="id-info">Word IDs are displayed in the ID column</div>
        </div>
        <table className="words-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Māori</th>
              <th>English</th>
              <th>Example</th>
              <th>Example Translation</th>
              <th>Type</th>
              <th>Note</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {/* Using index in key to ensure uniqueness even with duplicate IDs */}
            {filteredWords.map((word, index) => (
              <tr 
                key={`${word.id}-${index}`}
                className={`${duplicateWordIds.includes(word.id) ? 'duplicate-word' : ''} ${editingWordId === word.id ? 'editing-row' : ''} ${word.validated ? 'validated-word' : 'unvalidated-word'}
                `}
                data-word-id={word.id}
              >
                {/* Regular view mode */}
                {editingWordId !== word.id ? (
                  <>
                    <td className="id-cell">
                      {word.id}
                      {duplicateWordIds.includes(word.id) && (
                        <div className="duplicate-warning" title={`${wordSources[word.id]?.join(', ')}`}>
                          ⚠️ Word ID defined in multiple files
                        </div>
                      )}
                    </td>
                    <td title={word.maori}>
                      <div>{word.maori}</div>
                      {(() => {
                        const originalId = word.originalId || word.id;
                        const defGroup = allWords.filter(w => (w.originalId || w.id) === originalId);
                        if (defGroup.length > 1) {
                          const idx = defGroup.findIndex(w => w.id === word.id);
                          return <div style={{ fontSize: '0.8em', color: '#666', marginTop: '4px' }}>Def {idx + 1} of {defGroup.length}</div>;
                        }
                        return null;
                      })()}
                    </td>
                    <td title={word.english}>
                      {word.english ? <MarkdownWithGlossary text={word.english} showLinks={false} /> : '-'}
                    </td>
                    <td className="example-cell" title={word.example || ''}>
                      {word.example ? <MarkdownWithGlossary text={word.example} showLinks={false} /> : '-'}
                    </td>
                    <td className="example-cell" title={word.exampleTranslation || ''}>
                      {word.exampleTranslation ? <MarkdownWithGlossary text={word.exampleTranslation} showLinks={false} /> : '-'}
                    </td>
                    <td className="type-cell" title={word.type || ''}>
                      {word.type ? <MarkdownWithGlossary text={word.type} showLinks={false} /> : '-'}
                    </td>
                    <td className="note-cell" title={word.note || ''}>
                      <div className="note-content">
                        {word.note ? <MarkdownWithGlossary text={word.note} showLinks={false} /> : '-'}
                      </div>
                    </td>
                    <td className="actions-cell">
                      <div className="actions-wrapper">
                        <button onClick={() => startReviewFromWord(word.id)} className="action-btn review-btn" title="Start validation review from this word">Start Review</button>
                        <button onClick={() => startEditing(word)} className="action-btn edit-btn">Edit</button>
                        <button onClick={() => {
                          setNewWord({
                            maori: word.maori,
                            english: '',
                            example: '',
                            exampleTranslation: '',
                            note: '',
                            type: ''
                          });
                          setAddMode('create');
                          setShowAddForm(true);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }} className="action-btn add-def-btn" title="Add another definition for this word">+ Def</button>
                        <button onClick={() => handleDelete(word.id)} className="action-btn delete-btn">Delete</button>
                      </div>
                    </td>
                  </>
                ) : (
                  /* Edit mode */
                  editingWord && (
                    <>
                      <td className="id-cell">
                        {editingWord.id}
                        {duplicateWordIds.includes(editingWord.id) && (
                          <div className="duplicate-warning" title={`Used in: ${wordSources[editingWord.id]?.join(', ')}`}>
                            ⚠️ Duplicate
                          </div>
                        )}
                      </td>
                      <td>
                        <textarea
                          value={editingWord.maori}
                          onChange={(e) => handleEditChange('maori', e.target.value, e)}
                          className="edit-textarea maori-textarea"
                          rows="1"
                        />
                      </td>
                      <td>
                        <textarea
                          value={editingWord.english}
                          onChange={(e) => handleEditChange('english', e.target.value, e)}
                          className="edit-textarea english-textarea"
                          rows="1"
                        />
                      </td>
                      <td>
                        <textarea
                          value={editingWord.example || ''}
                          onChange={(e) => handleEditChange('example', e.target.value, e)}
                          className="edit-textarea example-textarea"
                          rows="2"
                        />
                      </td>
                      <td>
                        <textarea
                          value={editingWord.exampleTranslation || ''}
                          onChange={(e) => handleEditChange('exampleTranslation', e.target.value, e)}
                          className="edit-textarea translation-textarea"
                          rows="2"
                        />
                      </td>
                      <td>
                        <textarea
                          value={editingWord.type || ''}
                          onChange={(e) => handleEditChange('type', e.target.value, e)}
                          placeholder="tuumahi"
                          className="edit-textarea type-textarea"
                          rows="1"
                        />
                      </td>
                      <td>
                        <textarea
                          value={editingWord.note || ''}
                          onChange={(e) => handleEditChange('note', e.target.value, e)}
                          placeholder="Optional notes"
                          className="edit-textarea note-textarea"
                          rows="3"
                        />
                      </td>
                      <td className="actions-cell">
                        <div className="actions-wrapper">
                          <button onClick={saveWord} className="action-btn save-btn">Save</button>
                          <button onClick={cancelEditing} className="action-btn cancel-btn">Cancel</button>
                        </div>
                      </td>
                    </>
                  )
                )}
              </tr>
            ))}
            
            {filteredWords.length === 0 && (
              <tr>
                <td colSpan="8" className="no-words-message">
                  {searchTerm ? 'No words match your search' : 'No words in this list'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default VocabListEditor;