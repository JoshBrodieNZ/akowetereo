import React, { useState } from 'react';
import RichTextEditor from '../../common/RichTextEditor';
import ElementEditor from './elements/ElementEditor';
import { isOldFormatTerm } from '../../../utils/migration/glossaryMigration';
import './GrammarTermEditor.css';

const GrammarTermEditor = ({ term, onTermChange, allTerms, hierarchy, onHierarchyChange }) => {

  
  // Check if this is a new format term (with elements)
  const isNewFormat = !isOldFormatTerm(term);
  
  // Handle changes to basic fields
  const handleFieldChange = (field, value) => {
    const updatedTerm = {
      ...term,
      [field]: value
    };
    
    // Always ensure maoriTerm and shortDefinition are properly set
    // This prevents issues where one field might accidentally be used for the other
    if (field === 'maoriTerm' || field === 'shortDefinition') {
      // Keep the fields explicitly defined, even if empty
      updatedTerm.maoriTerm = updatedTerm.maoriTerm || '';
      updatedTerm.shortDefinition = updatedTerm.shortDefinition || '';
    }
    
    onTermChange(updatedTerm);
  };
  
  // Create and add a new element
  const handleAddElement = (type) => {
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
      case 'research':
        newElement.content = 'Describe the area needing further research or clarification.';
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
    onTermChange({
      ...term,
      elements: [...(term.elements || []), newElement]
    });
  };
  
  // Update an element
  const handleUpdateElement = (index, updatedElement) => {
    const updatedElements = [...(term.elements || [])];
    updatedElements[index] = updatedElement;
    
    onTermChange({
      ...term,
      elements: updatedElements
    });
  };
  
  // Remove an element
  const handleRemoveElement = (index) => {
    const updatedElements = [...(term.elements || [])];
    updatedElements.splice(index, 1);
    
    onTermChange({
      ...term,
      elements: updatedElements
    });
  };
  
  // Move an element up or down in the list
  const handleMoveElement = (index, direction) => {
    if (direction !== 'up' && direction !== 'down') return;
    
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= term.elements.length) return;
    
    const updatedElements = [...(term.elements || [])];
    const element = updatedElements[index];
    
    // Remove from old position and insert at new position
    updatedElements.splice(index, 1);
    updatedElements.splice(newIndex, 0, element);
    
    onTermChange({
      ...term,
      elements: updatedElements
    });
  };
  
  // Add a term to related terms
  const handleAddRelatedTerm = (termId) => {
    if (!termId || (term.relatedTerms || []).includes(termId)) return;
    
    onTermChange({
      ...term,
      relatedTerms: [...(term.relatedTerms || []), termId]
    });
  };
  
  // Remove a term from related terms
  const handleRemoveRelatedTerm = (index) => {
    const updatedRelatedTerms = [...(term.relatedTerms || [])];
    updatedRelatedTerms.splice(index, 1);
    
    onTermChange({
      ...term,
      relatedTerms: updatedRelatedTerms
    });
  };
  
  // Get available terms for selection (excluding self)
  const getAvailableTerms = (excludeIds = []) => {
    return allTerms
      .filter(t => t.id !== term.id && !excludeIds.includes(t.id))
      .sort((a, b) => a.term.localeCompare(b.term));
  };
  
  // Find current parent ID
  const getCurrentParentId = () => {
    if (!hierarchy) return '';
    
    // Look for parent who has this term as a child
    for (const [parentId, children] of Object.entries(hierarchy)) {
      if (children.includes(term.id)) {
        return parentId;
      }
    }
    return '';
  };
  
  // Handle parent change
  const handleParentChange = (newParentId) => {
    const currentParentId = getCurrentParentId();
    
    // Create copy of hierarchy
    const newHierarchy = JSON.parse(JSON.stringify(hierarchy || {}));
    
    // Remove from old parent if exists
    if (currentParentId) {
      if (newHierarchy[currentParentId]) {
        newHierarchy[currentParentId] = newHierarchy[currentParentId].filter(id => id !== term.id);
        
        // Clean up empty arrays if you want, or keep them
        if (newHierarchy[currentParentId].length === 0) {
           // delete newHierarchy[currentParentId]; // Optional: remove key if empty
        }
      }
    }
    
    // Add to new parent if selected
    if (newParentId) {
      if (!newHierarchy[newParentId]) {
        newHierarchy[newParentId] = [];
      }
      
      // Avoid duplicates
      if (!newHierarchy[newParentId].includes(term.id)) {
        newHierarchy[newParentId].push(term.id);
      }
    }
    
    if (onHierarchyChange) {
      onHierarchyChange(newHierarchy);
    }
  };
  
  // Render the basic information section (which now includes related terms)
  const renderBasicSection = () => {
    return (
      <div className="editor-section basic-section">
        <div className="form-row">
          <div className="form-group">
            <label>Term ID</label>
            <input 
              type="text" 
              value={term.id || ''} 
              onChange={(e) => handleFieldChange('id', e.target.value)}
              placeholder="unique-term-id"
            />
          </div>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label>English Term</label>
            <input 
              type="text" 
              value={term.term || ''} 
              onChange={(e) => handleFieldChange('term', e.target.value)}
              placeholder="English grammar term"
            />
          </div>
          
          <div className="form-group">
            <label>Māori Term</label>
            <input 
              type="text" 
              value={term.maoriTerm || ''} 
              onChange={(e) => handleFieldChange('maoriTerm', e.target.value)}
              placeholder="Te reo Māori equivalent"
            />
          </div>
        </div>
        
        <div className="form-group">
          <label>Short Definition</label>
          <input 
            type="text" 
            value={term.shortDefinition || ''} 
            onChange={(e) => handleFieldChange('shortDefinition', e.target.value)}
            placeholder="Brief definition (displayed in lists and summaries)"
          />
        </div>
        
        {/* Only show longDefinition field for legacy format terms */}
        {!isNewFormat && (
          <div className="form-group">
            <label>Long Definition (Markdown supported)</label>
            <RichTextEditor
              value={term.longDefinition || ''}
              onChange={(value) => handleFieldChange('longDefinition', value)}
              placeholder="Detailed explanation with formatting support"
              minHeight={250}
            />
            <div className="field-help">
              Use the toolbar to format text. You can also paste formatted content from other sources.
            </div>
          </div>
        )}
        
        <div className="form-group checkbox-group">
          <label>
            <input 
              type="checkbox" 
              checked={term.validated || false} 
              onChange={(e) => handleFieldChange('validated', e.target.checked)}
            />
            Validated Content
          </label>
          <div className="field-help">
            Check if this content is validated and ready for production use.
            Unvalidated content will be marked as placeholder in the application.
          </div>
        </div>
        
        {/* Parent Term Selection */}
        <div className="form-group">
          <label>Parent Term (Hierarchy)</label>
          <select
            value={getCurrentParentId()}
            onChange={(e) => handleParentChange(e.target.value)}
            className="parent-select"
          >
            <option value="">(No Parent - Top Level or Standalone)</option>
            {getAvailableTerms().map(t => (
              <option key={t.id} value={t.id}>
                {t.term}{t.maoriTerm ? ` (${t.maoriTerm})` : ''}
              </option>
            ))}
          </select>
          <div className="field-help">
            Setting a parent organizes this term under another term in the glossary tree.
          </div>
        </div>

        {/* Related Terms section moved from separate tab to basic info */}
        <div className="related-terms-section">
          <h4>Related Terms</h4>
          
          <div className="related-terms-editor">
            <div className="selected-items">
              {(term.relatedTerms || []).length === 0 ? (
                <div className="no-items">No related terms selected</div>
              ) : (
                (term.relatedTerms || []).map((relatedId, index) => {
                  const relatedTerm = allTerms.find(t => t.id === relatedId);
                  return (
                    <div key={relatedId} className="selected-item">
                      <span>{relatedTerm?.term || relatedId}</span>
                      <button 
                        onClick={() => handleRemoveRelatedTerm(index)}
                        className="remove-btn"
                      >
                        ×
                      </button>
                    </div>
                  );
                })
              )}
            </div>
            
            <div className="add-item">
              <select 
                value="" 
                onChange={(e) => {
                  handleAddRelatedTerm(e.target.value);
                  e.target.value = '';
                }}
              >
                <option value="">Add a related term...</option>
                {getAvailableTerms().filter(t => 
                  !(term.relatedTerms || []).includes(t.id)
                ).map(t => (
                  <option key={t.id} value={t.id}>
                    {t.term}{t.maoriTerm ? ` (${t.maoriTerm})` : ''}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
        
        <div className="additional-fields">
          <div className="form-group">
            <label>Category Info (optional)</label>
            <input 
              type="text" 
              value={term.categoryInfo || ''} 
              onChange={(e) => handleFieldChange('categoryInfo', e.target.value)}
              placeholder="e.g., Part of the Base Words series"
            />
          </div>
          
          <div className="form-group">
            <label>Category Title (optional)</label>
            <input 
              type="text" 
              value={term.categoryTitle || ''} 
              onChange={(e) => handleFieldChange('categoryTitle', e.target.value)}
              placeholder="e.g., Types of Verbs"
            />
          </div>
        </div>
      </div>
    );
  };
  
  // Render the content elements section (new format)
  const renderElementsSection = () => {
    // Helper to render add element buttons
    const renderAddElementButtons = () => (
      <div className="add-element-buttons">
        <button onClick={() => handleAddElement('text')} className="add-btn">Add Text</button>
        <button onClick={() => handleAddElement('explanation')} className="add-btn">Add Explanation</button>
        <button onClick={() => handleAddElement('stub')} className="add-btn">Add Stub</button>
        <button onClick={() => handleAddElement('example')} className="add-btn">Add Example</button>
        <button onClick={() => handleAddElement('note')} className="add-btn">Add Note</button>
        <button onClick={() => handleAddElement('research')} className="add-btn">Add Research</button>
        <button onClick={() => handleAddElement('interactive-sentence')} className="add-btn">Add Interactive Sentence</button>
      </div>
    );

    return (
      <div className="editor-section elements-section">
        <div className="elements-header">
          <h4>Elements ({term.elements?.length || 0})</h4>
          {renderAddElementButtons()}
        </div>
        
        {(term.elements || []).length === 0 ? (
          <div className="elements-empty">
            <p>No content elements yet. Use the buttons above to add content elements.</p>
          </div>
        ) : (
          <>
            <div className="elements-list">
              {(term.elements || []).map((element, index) => (
                <ElementEditor 
                  key={index}
                  element={element}
                  index={index}
                  onUpdate={handleUpdateElement}
                  onRemove={handleRemoveElement}
                  onMoveUp={index > 0 ? () => handleMoveElement(index, 'up') : null}
                  onMoveDown={index < (term.elements || []).length - 1 ? () => handleMoveElement(index, 'down') : null}
                />
              ))}
            </div>
            
            {/* Duplicate buttons at bottom for convenience */}
            <div className="elements-footer">
              {renderAddElementButtons()}
            </div>
          </>
        )}
      </div>
    );
  };
  
  return (
    <div className="grammar-term-editor term-editor-container">
      {renderBasicSection()}
      
      {isNewFormat && (
        <>
          <hr className="section-divider" />
          {renderElementsSection()}
        </>
      )}
    </div>
  );
};

export default GrammarTermEditor;