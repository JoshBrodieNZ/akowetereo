import React, { useState } from 'react';
import './TagsEditor.css';

/**
 * TagsEditor Component
 * 
 * A component for adding, editing, and removing tags from a lesson
 * 
 * @param {Object} props Component properties
 * @param {string[]} props.tags Array of tags
 * @param {Function} props.onTagsChange Callback when tags are changed
 */
const TagsEditor = ({ tags = [], onTagsChange }) => {
  const [inputValue, setInputValue] = useState('');

  // Add a new tag when Enter is pressed
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && inputValue.trim()) {
      e.preventDefault();
      
      // Create a new tag from the input value
      const newTag = inputValue.trim().toLowerCase();
      
      // Only add if it's not already in the list
      if (!tags.includes(newTag)) {
        const updatedTags = [...tags, newTag];
        onTagsChange(updatedTags);
      }
      
      // Clear the input
      setInputValue('');
    }
  };

  // Remove a tag when its delete button is clicked
  const removeTag = (tagToRemove) => {
    const updatedTags = tags.filter(tag => tag !== tagToRemove);
    onTagsChange(updatedTags);
  };

  return (
    <div className="tags-editor">
      <div className="tags-input-container">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type tag and press Enter"
          className="tag-input"
        />
      </div>
      
      <div className="tags-list">
        {tags.length > 0 ? (
          tags.map((tag) => (
            <div key={tag} className="tag-item">
              <span className="tag-text">{tag}</span>
              <button
                type="button"
                className="tag-remove-btn"
                onClick={() => removeTag(tag)}
                aria-label={`Remove tag ${tag}`}
              >
                ×
              </button>
            </div>
          ))
        ) : (
          <div className="no-tags">No tags added yet.</div>
        )}
      </div>
      
      <div className="field-help">
        Add tags relevant to the lesson content (e.g., "pronouns", "future tense", "questions").
        Press Enter after each tag.
      </div>
    </div>
  );
};

export default TagsEditor;