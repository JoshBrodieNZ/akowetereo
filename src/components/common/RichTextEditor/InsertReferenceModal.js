import React, { useState, useEffect } from 'react';
import useGlossary from '../../../hooks/useGlossary';
import { useVocab } from '../../../contexts/VocabContext';
import Modal from '../Modal';
import './InsertReferenceModal.css';

/**
 * Modal dialog for inserting glossary term or vocabulary list references
 * 
 * @param {Object} props - Component props
 * @param {boolean} props.isOpen - Whether the modal is open
 * @param {Function} props.onClose - Callback when modal is closed
 * @param {Function} props.onInsert - Callback when a reference is selected for insertion
 * @returns {JSX.Element} Modal component
 */
const InsertReferenceModal = ({ isOpen, onClose, onInsert }) => {
  // Use hooks to access data
  const { glossaryData } = useGlossary();
  const { lists: vocabularyLists, words: vocabularyWords } = useVocab();

  // State for the reference type (ref, vocab, or word)
  const [referenceType, setReferenceType] = useState('ref');

  // State for the display text
  const [displayText, setDisplayText] = useState('');

  // State for the selected reference item
  const [selectedItem, setSelectedItem] = useState(null);

  // State for filtering reference items
  const [searchQuery, setSearchQuery] = useState('');

  // State for the filtered list of items
  const [filteredItems, setFilteredItems] = useState([]);

  // Reset form when modal opens
  useEffect(() => {
    if (isOpen) {
      setReferenceType('ref');
      setDisplayText('');
      setSelectedItem(null);
      setSearchQuery('');
    }
  }, [isOpen]);

  // Update filtered items when reference type or search query changes
  useEffect(() => {
    let items = [];
    const query = searchQuery.toLowerCase();

    if (referenceType === 'ref') {
      items = (glossaryData || [])
        .filter(term =>
          !query ||
          (term.term && term.term.toLowerCase().includes(query)) ||
          (term.maoriTerm && term.maoriTerm.toLowerCase().includes(query))
        )
        .sort((a, b) => a.term.localeCompare(b.term));
    } else if (referenceType === 'vocab') {
      items = (vocabularyLists || [])
        .filter(list => !query || list.title.toLowerCase().includes(query))
        .sort((a, b) => a.title.localeCompare(b.title));
    } else if (referenceType === 'word') {
      items = (vocabularyWords || [])
        .filter(word => 
          !query || 
          (word.maori && word.maori.toLowerCase().includes(query)) || 
          (word.english && word.english.toLowerCase().includes(query))
        )
        // Sort by maori term length first (shorter first usually better for strict matches) then alphabetical
        .sort((a, b) => a.maori.localeCompare(b.maori));
    }

    setFilteredItems(items);
    setSelectedItem(null); // Clear selection when list changes
  }, [referenceType, searchQuery, glossaryData, vocabularyLists, vocabularyWords]);

  // Handle type change
  const handleTypeChange = (e) => {
    setReferenceType(e.target.value);
    setSelectedItem(null);
    setSearchQuery('');
  };

  // Handle item selection
  const handleItemSelect = (item) => {
    setSelectedItem(item);

    // If no display text has been entered, use the item's term/title/maori as default
    if (!displayText) {
      if (referenceType === 'ref') {
        setDisplayText(item.term);
      } else if (referenceType === 'vocab') {
        setDisplayText(item.title);
      } else if (referenceType === 'word') {
        setDisplayText(item.maori);
      }
    }
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selectedItem) {
      alert('Please select a reference item');
      return;
    }

    if (!displayText.trim()) {
      alert('Please enter display text');
      return;
    }

    // Create the reference format based on type
    let referenceFormat = '';
    
    if (referenceType === 'ref') {
      referenceFormat = `[[ref|${displayText}|${selectedItem.id}]]`;
    } else if (referenceType === 'vocab') {
      referenceFormat = `[[vocab|${displayText}|${selectedItem.id}]]`;
    } else if (referenceType === 'word') {
      referenceFormat = `[[word|${displayText}|${selectedItem.id}]]`;
    }

    onInsert(referenceFormat);
    onClose();
  };
  
  // Helper to get search label
  const getSearchLabel = () => {
    switch (referenceType) {
      case 'ref': return 'Glossary Terms';
      case 'vocab': return 'Vocabulary Lists';
      case 'word': return 'Vocabulary Words';
      default: return 'Items';
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Insert Reference"
      className="insert-reference-modal"
    >
      <form onSubmit={handleSubmit} className="reference-form">
        <div className="form-row">
          <label htmlFor="reference-type">Reference Type:</label>
          <div className="radio-group">
            <label className="radio-label">
              <input
                type="radio"
                name="reference-type"
                value="ref"
                checked={referenceType === 'ref'}
                onChange={handleTypeChange}
              />
              Glossary Term
            </label>
            <label className="radio-label">
              <input
                type="radio"
                name="reference-type"
                value="vocab"
                checked={referenceType === 'vocab'}
                onChange={handleTypeChange}
              />
              Vocab List
            </label>
            <label className="radio-label">
              <input
                type="radio"
                name="reference-type"
                value="word"
                checked={referenceType === 'word'}
                onChange={handleTypeChange}
              />
              Vocab Word
            </label>
          </div>
        </div>

        <div className="form-row">
          <label htmlFor="display-text">Display Text:</label>
          <input
            type="text"
            id="display-text"
            value={displayText}
            onChange={(e) => setDisplayText(e.target.value)}
            placeholder="Text to display for the reference"
          />
        </div>

        <div className="form-row search-row">
          <label htmlFor="reference-search">Search {getSearchLabel()}:</label>
          <input
            type="text"
            id="reference-search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Search ${getSearchLabel().toLowerCase()}`}
          />
        </div>

        <div className="reference-list-container">
          <label className="list-label">{getSearchLabel()}:</label>
          {filteredItems.length === 0 ? (
            <div className="no-items-message">
              No items found
            </div>
          ) : (
            <div className="reference-list">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className={`reference-item ${selectedItem === item ? 'selected' : ''}`}
                  onClick={() => handleItemSelect(item)}
                >
                  <div className="reference-item-title">
                    {referenceType === 'ref' ? item.term : 
                     referenceType === 'vocab' ? item.title : 
                     item.maori}
                  </div>
                  
                  {/* Subtitle logic */}
                  {referenceType === 'ref' && item.maoriTerm && (
                    <div className="reference-item-subtitle">{item.maoriTerm}</div>
                  )}
                  {referenceType === 'word' && item.english && (
                    <div className="reference-item-subtitle">{item.english}</div>
                  )}
                  
                  {/* Description logic */}
                  <div className="reference-item-description">
                    {referenceType === 'ref' && (item.shortDefinition || 'No description available')}
                    {referenceType === 'vocab' && (item.description || 'No description available')}
                    {referenceType === 'word' && (item.example ? `Ex: ${item.example}` : 'No example available')}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="modal-actions">
          <button type="button" className="secondary-button" onClick={onClose}>
            Cancel
          </button>
          <button
            type="submit"
            className="primary-button"
            disabled={!selectedItem || !displayText.trim()}
          >
            Insert Reference
          </button>
        </div>
      </form>
    </Modal>
  );
};


export default InsertReferenceModal;