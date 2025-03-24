import React, { useState, useEffect } from 'react';
import './VocabListEditor.css';

const VocabListEditor = ({ words, onAddWord, onUpdateWord, onDeleteWord, duplicateWordIds = [], wordSources = {} }) => {
  const [editingWordId, setEditingWordId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newWord, setNewWord] = useState({
    maori: '',
    english: '',
    example: '',
    exampleTranslation: '',
    note: ''
  });
  
  // Word being edited (separate state to avoid modifying the original until save)
  const [editingWord, setEditingWord] = useState(null);

  // Filter words based on search term
  const filteredWords = words.filter(word => 
    word.maori.toLowerCase().includes(searchTerm.toLowerCase()) ||
    word.english.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Start editing a word
  const startEditing = (word) => {
    setEditingWordId(word.id);
    setEditingWord({ ...word });
    setShowAddForm(false);
  };

  // Cancel editing
  const cancelEditing = () => {
    setEditingWordId(null);
    setEditingWord(null);
  };

  // Save edited word
  const saveWord = () => {
    if (editingWord) {
      onUpdateWord(editingWord);
      setEditingWordId(null);
      setEditingWord(null);
    }
  };

  // Handle changes to the edited word
  const handleEditChange = (field, value) => {
    setEditingWord(prev => ({
      ...prev,
      [field]: value
    }));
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
      alert('Māori and English fields are required');
      return;
    }

    onAddWord(newWord);
    
    // Reset form
    setNewWord({
      maori: '',
      english: '',
      example: '',
      exampleTranslation: '',
      note: ''
    });
    
    setShowAddForm(false);
  };

  // Toggle add form
  const toggleAddForm = () => {
    setShowAddForm(!showAddForm);
    setEditingWordId(null);
    setEditingWord(null);
  };

  // Handle delete with confirmation
  const handleDelete = (wordId) => {
    if (window.confirm('Are you sure you want to delete this word?')) {
      onDeleteWord(wordId);
      if (editingWordId === wordId) {
        cancelEditing();
      }
    }
  };

  return (
    <div className="vocab-list-editor">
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
        <button 
          className="add-word-btn"
          onClick={toggleAddForm}
        >
          {showAddForm ? 'Cancel' : 'Add New Word'}
        </button>
      </div>

      {/* Add New Word Form */}
      {showAddForm && (
        <div className="add-word-form">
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
              <th>Note</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {/* Using index in key to ensure uniqueness even with duplicate IDs */}
            {filteredWords.map((word, index) => (
              <tr 
                key={`${word.id}-${index}`}
                className={duplicateWordIds.includes(word.id) ? 'duplicate-word' : ''}
              >
                {/* Regular view mode */}
                {editingWordId !== word.id ? (
                  <>
                    <td className="id-cell">
                      {word.id}
                      {duplicateWordIds.includes(word.id) && (
                        <div className="duplicate-warning" title={`Used in: ${wordSources[word.id]?.join(', ')}`}>
                          ⚠️ Duplicate
                        </div>
                      )}
                    </td>
                    <td title={word.maori}>{word.maori}</td>
                    <td title={word.english}>{word.english}</td>
                    <td className="example-cell" title={word.example || ''}>{word.example || '-'}</td>
                    <td className="example-cell" title={word.exampleTranslation || ''}>{word.exampleTranslation || '-'}</td>
                    <td className="note-cell" title={word.note || ''}>{word.note || '-'}</td>
                    <td className="actions-cell">
                      <button onClick={() => startEditing(word)} className="edit-btn">Edit</button>
                      <button onClick={() => handleDelete(word.id)} className="delete-btn">Delete</button>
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
                        <input
                          type="text"
                          value={editingWord.maori}
                          onChange={(e) => handleEditChange('maori', e.target.value)}
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          value={editingWord.english}
                          onChange={(e) => handleEditChange('english', e.target.value)}
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          value={editingWord.example || ''}
                          onChange={(e) => handleEditChange('example', e.target.value)}
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          value={editingWord.exampleTranslation || ''}
                          onChange={(e) => handleEditChange('exampleTranslation', e.target.value)}
                        />
                      </td>
                      <td>
                        <textarea
                          value={editingWord.note || ''}
                          onChange={(e) => handleEditChange('note', e.target.value)}
                          placeholder="Optional notes"
                          className="note-textarea"
                        />
                      </td>
                      <td className="actions-cell">
                        <button onClick={saveWord} className="save-btn">Save</button>
                        <button onClick={cancelEditing} className="cancel-btn">Cancel</button>
                      </td>
                    </>
                  )
                )}
              </tr>
            ))}
            
            {filteredWords.length === 0 && (
              <tr>
                <td colSpan="7" className="no-words-message">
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