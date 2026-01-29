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
  const { lists: vocabularyLists } = useVocab();

  // State for the reference type (ref or vocab)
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
    } else {
      items = (vocabularyLists || [])
        .filter(list => !query || list.title.toLowerCase().includes(query))
        .sort((a, b) => a.title.localeCompare(b.title));
    }

    setFilteredItems(items);
    setSelectedItem(null); // Clear selection when list changes
  }, [referenceType, searchQuery, glossaryData, vocabularyLists]);

  // Handle type change
  const handleTypeChange = (e) => {
    setReferenceType(e.target.value);
    setSelectedItem(null);
    setSearchQuery('');
  };

  // Handle item selection
  const handleItemSelect = (item) => {
    setSelectedItem(item);

    // If no display text has been entered, use the item's term or title as default
    if (!displayText) {
      setDisplayText(referenceType === 'ref' ? item.term : item.title);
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
    const referenceFormat = referenceType === 'ref'
      ? `[[ref|${displayText}|${selectedItem.id}]]`
      : `[[vocab|${displayText}|${selectedItem.id}]]`;

    onInsert(referenceFormat);
    onClose();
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
              Vocabulary List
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
          <label htmlFor="reference-search">Search {referenceType === 'ref' ? 'Terms' : 'Lists'}:</label>
          <input
            type="text"
            id="reference-search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Search ${referenceType === 'ref' ? 'glossary terms' : 'vocabulary lists'}`}
          />
        </div>

        <div className="reference-list-container">
          <label className="list-label">{referenceType === 'ref' ? 'Glossary Terms' : 'Vocabulary Lists'}:</label>
          {filteredItems.length === 0 ? (
            <div className="no-items-message">
              No {referenceType === 'ref' ? 'terms' : 'lists'} found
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
                    {referenceType === 'ref' ? item.term : item.title}
                  </div>
                  {referenceType === 'ref' && item.maoriTerm && (
                    <div className="reference-item-subtitle">{item.maoriTerm}</div>
                  )}
                  <div className="reference-item-description">
                    {referenceType === 'ref'
                      ? item.shortDefinition || 'No description available'
                      : item.description || 'No description available'
                    }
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