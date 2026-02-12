import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import MarkdownWithGlossary from '../common/MarkdownWithGlossary';
import { useVocab } from '../../contexts/VocabContext';
import './CustomListCreator.css';

const CustomListCreator = () => {
  const { lists, words, addCustomList, updateList } = useVocab();
  const navigate = useNavigate();
  const { listId } = useParams();
  const isEditing = !!listId;

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedWordIds, setSelectedWordIds] = useState(new Set());
  const [originalList, setOriginalList] = useState(null);

  // Load existing list data if editing
  useEffect(() => {
    if (isEditing && lists.length > 0) {
      const listToEdit = lists.find(l => l.id === listId);
      if (listToEdit) {
        if (!listToEdit.isCustom) {
            alert("You can only edit custom lists.");
            navigate('/vocabulary');
            return;
        }
        setOriginalList(listToEdit);
        setTitle(listToEdit.title);
        setDescription(listToEdit.description || '');
        setSelectedWordIds(new Set(listToEdit.wordIds || []));
      } else {
        // List not found
        console.warn(`List with ID ${listId} not found`);
        navigate('/vocabulary');
      }
    }
  }, [isEditing, listId, lists, navigate]);

  // Filter words based on search term
  const filteredWords = useMemo(() => {
    if (!searchTerm) return words;
    const lowerSearch = searchTerm.toLowerCase();
    return words.filter(word => 
      word.maori.toLowerCase().includes(lowerSearch) || 
      word.english.toLowerCase().includes(lowerSearch)
    );
  }, [words, searchTerm]);

  const toggleWordSelection = (wordId) => {
    setSelectedWordIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(wordId)) {
        newSet.delete(wordId);
      } else {
        newSet.add(wordId);
      }
      return newSet;
    });
  };

  const handleSaveList = () => {
    if (!title.trim()) {
      alert('Please enter a list title');
      return;
    }
    if (selectedWordIds.size === 0) {
      alert('Please select at least one word');
      return;
    }

    if (isEditing && originalList) {
      const updatedList = {
        ...originalList,
        title: title.trim(),
        description: description.trim(),
        wordIds: Array.from(selectedWordIds)
      };
      updateList(updatedList);
    } else {
      const newList = {
        id: `custom-${Date.now()}`,
        title: title.trim(),
        description: description.trim() || 'Custom vocabulary list',
        category: 'Custom',
        wordIds: Array.from(selectedWordIds),
        isCustom: true, // Identify as custom list
        createdAt: new Date().toISOString()
      };
      addCustomList(newList);
    }
    
    navigate('/vocabulary');
  };

  return (
    <div className="custom-list-creator">
      <div className="creator-header">
        <h2>{isEditing ? 'Edit Custom List' : 'Create Custom Vocabulary List'}</h2>
        <p>Select words from the dictionary to {isEditing ? 'update your' : 'build your own'} practice list.</p>
      </div>

      <div className="creator-layout">
        {/* Right Panel (Details) */}
        <div className="list-details-panel">
          <h3>List Details</h3>
          <div className="form-group">
            <label htmlFor="list-title">List Title</label>
            <input
              id="list-title"
              type="text"
              className="form-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., My Difficult Words"
            />
          </div>

          <div className="form-group">
            <label htmlFor="list-desc">Description</label>
            <textarea
              id="list-desc"
              className="form-textarea"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Optional description for your list..."
            />
          </div>

          <div className="selected-count">
            {selectedWordIds.size} words selected
          </div>

          <div className="create-actions">
            <button 
              className="create-btn" 
              onClick={handleSaveList}
              disabled={!title.trim() || selectedWordIds.size === 0}
            >
              {isEditing ? 'Save Changes' : 'Create List'}
            </button>
            <button 
              className="cancel-btn"
              onClick={() => navigate('/vocabulary')}
            >
              Cancel
            </button>
          </div>
        </div>

        {/* Left Panel (Words) */}
        <div className="word-selection-panel">
          <div className="filter-bar">
            <input
              type="text"
              className="search-input"
              placeholder="Search words..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="words-grid">
            {filteredWords.map(word => (
              <div 
                key={word.id} 
                className={`word-select-card ${selectedWordIds.has(word.id) ? 'selected' : ''}`}
                onClick={() => toggleWordSelection(word.id)}
              >
                <input
                  type="checkbox"
                  className="word-checkbox"
                  checked={selectedWordIds.has(word.id)}
                  onChange={() => {}} // Handled by div click
                />
                <div className="word-content">
                  <span className="maori-word">{word.maori}</span>
                  <div className="english-word">
                    <MarkdownWithGlossary text={word.english} showLinks={false} />
                  </div>
                </div>
              </div>
            ))}
            {filteredWords.length === 0 && (
              <div className="no-results">No words found matching "{searchTerm}"</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};


export default CustomListCreator;
