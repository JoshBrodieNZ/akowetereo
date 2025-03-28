import React, { useState } from 'react';
import GrammarExampleBreakdownEditor from './GrammarExampleBreakdownEditor';
import RichTextEditor from '../../common/RichTextEditor';
import './GrammarTermEditor.css';

const GrammarTermEditor = ({ term, onTermChange, allTerms }) => {
  const [activeTab, setActiveTab] = useState('basic');
  
  // Handle changes to basic fields
  const handleFieldChange = (field, value) => {
    onTermChange({
      ...term,
      [field]: value
    });
  };
  
  // Add a new example
  const handleAddExample = () => {
    const newExample = {
      maori: '',
      english: '',
      explanation: ''
    };
    
    onTermChange({
      ...term,
      examples: [...(term.examples || []), newExample]
    });
  };
  
  // Toggle breakdown for an example
  const handleToggleBreakdown = (index) => {
    const updatedExamples = [...(term.examples || [])];
    const example = updatedExamples[index];
    
    if (example.breakdown) {
      // If breakdown exists, remove it
      const { breakdown, ...exampleWithoutBreakdown } = example;
      updatedExamples[index] = exampleWithoutBreakdown;
    } else {
      // If breakdown doesn't exist, add an empty one
      updatedExamples[index] = {
        ...example,
        breakdown: {
          sentence: [],
          clause: [],
          phrase: [],
          word: []
        }
      };
    }
    
    onTermChange({
      ...term,
      examples: updatedExamples
    });
  };
  
  // Update an example's breakdown
  const handleUpdateBreakdown = (index, breakdownData) => {
    const updatedExamples = [...(term.examples || [])];
    updatedExamples[index] = {
      ...updatedExamples[index],
      breakdown: breakdownData
    };
    
    onTermChange({
      ...term,
      examples: updatedExamples
    });
  };
  
  // Update an example
  const handleUpdateExample = (index, field, value) => {
    const updatedExamples = [...(term.examples || [])];
    updatedExamples[index] = {
      ...updatedExamples[index],
      [field]: value
    };
    
    onTermChange({
      ...term,
      examples: updatedExamples
    });
  };
  
  // Remove an example
  const handleRemoveExample = (index) => {
    const updatedExamples = [...(term.examples || [])];
    updatedExamples.splice(index, 1);
    
    onTermChange({
      ...term,
      examples: updatedExamples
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
  
  // These handler functions for hierarchy have been removed as they're now derived from the central hierarchy structure
  
  // Get available terms for selection (excluding self)
  const getAvailableTerms = (excludeIds = []) => {
    return allTerms
      .filter(t => t.id !== term.id && !excludeIds.includes(t.id))
      .sort((a, b) => a.term.localeCompare(b.term));
  };
  
  // Render the basic information tab
  const renderBasicTab = () => {
    return (
      <div className="editor-tab basic-tab">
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
      </div>
    );
  };
  
  // Render the hierarchy tab - this is now a view-only information panel
  const renderHierarchyTab = () => {
    return (
      <div className="editor-tab hierarchy-tab">
        <div className="hierarchy-info">
          <h3>Hierarchy Information</h3>
          <div className="info-box">
            <p>
              <strong>The hierarchy structure has been changed.</strong> 
            </p>
            <p>
              The term nesting (parent/child relationships) and breadcrumb paths are now centrally defined in 
              <code>/src/data/glossary/index.js</code> rather than in individual term files.
            </p>
            <p>
              To modify the hierarchy, please edit the <code>termsHierarchy</code> object in that file.
            </p>
            <div className="hierarchy-status">
              <h4>Current Term ID: <code>{term.id}</code></h4>
              <p>This information is now derived from the central hierarchy structure.</p>
            </div>
          </div>
          <div className="hierarcy-fields-info">
            <p>
              The following fields are now automatically derived from the central hierarchy and will be removed from the exported code:
            </p>
            <ul>
              <li><code>isParent</code> - Whether this term has child terms</li>
              <li><code>childTerms</code> - Array of child term IDs</li>
              <li><code>parentTerm</code> - ID of the parent term</li>
              <li><code>breadcrumbPath</code> - Array of ancestor term IDs for navigation</li>
              <li><code>hierarchyLevel</code> - Level in the term hierarchy (0 = top level)</li>
              <li><code>categoryTitle</code> - Title used for displaying child terms groups</li>
            </ul>
            <p className="export-note">
              <strong>Note:</strong> These properties will be automatically removed when you export the term code, so you don't need to manually delete them from existing terms.
            </p>
          </div>
        </div>
      </div>
    );
  };
  
  // Render the examples tab
  const renderExamplesTab = () => {
    return (
      <div className="editor-tab examples-tab">
        <div className="examples-section">
          <div className="examples-header">
            <h4>Examples ({(term.examples || []).length})</h4>
            <button 
              onClick={handleAddExample}
              className="add-btn"
            >
              Add Example
            </button>
          </div>
          
          {(term.examples || []).length === 0 ? (
            <div className="no-examples">
              <p>No examples yet. Add an example to help explain this term.</p>
            </div>
          ) : (
            <div className="examples-list">
              {(term.examples || []).map((example, index) => (
                <div key={index} className="example-item">
                  <div className="example-header">
                    <h5>Example {index + 1}</h5>
                    <button 
                      onClick={() => handleRemoveExample(index)}
                      className="delete-btn"
                    >
                      Delete
                    </button>
                  </div>
                  
                  <div className="form-group">
                    <label>Māori</label>
                    <input 
                      type="text" 
                      value={example.maori || ''} 
                      onChange={(e) => handleUpdateExample(index, 'maori', e.target.value)}
                      placeholder="Example in te reo Māori"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label>English</label>
                    <input 
                      type="text" 
                      value={example.english || ''} 
                      onChange={(e) => handleUpdateExample(index, 'english', e.target.value)}
                      placeholder="English translation"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label>Explanation</label>
                    <textarea 
                      value={example.explanation || ''} 
                      onChange={(e) => handleUpdateExample(index, 'explanation', e.target.value)}
                      placeholder="Explanation of why this example is relevant"
                      rows={3}
                    />
                  </div>
                  
                  <div className="breakdown-toggle">
                    <label>
                      <input
                        type="checkbox"
                        checked={!!example.breakdown}
                        onChange={() => handleToggleBreakdown(index)}
                      />
                      Enable sentence analyzer for this example
                    </label>
                  </div>
                  
                  {example.breakdown && (
                    <GrammarExampleBreakdownEditor
                      breakdown={example.breakdown}
                      onBreakdownChange={(breakdownData) => handleUpdateBreakdown(index, breakdownData)}
                    />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };
  
  // Render the related terms tab
  const renderRelatedTab = () => {
    return (
      <div className="editor-tab related-tab">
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
                    {t.term} ({t.maoriTerm})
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
  
  return (
    <div className="grammar-term-editor">
      <div className="editor-tabs">
        <button 
          className={`tab-btn ${activeTab === 'basic' ? 'active' : ''}`}
          onClick={() => setActiveTab('basic')}
        >
          Basic Information
        </button>
        <button 
          className={`tab-btn ${activeTab === 'hierarchy' ? 'active' : ''}`}
          onClick={() => setActiveTab('hierarchy')}
        >
          Hierarchy & Relationships
        </button>
        <button 
          className={`tab-btn ${activeTab === 'examples' ? 'active' : ''}`}
          onClick={() => setActiveTab('examples')}
        >
          Examples
        </button>
        <button 
          className={`tab-btn ${activeTab === 'related' ? 'active' : ''}`}
          onClick={() => setActiveTab('related')}
        >
          Related Terms
        </button>
      </div>
      
      {activeTab === 'basic' && renderBasicTab()}
      {activeTab === 'hierarchy' && renderHierarchyTab()}
      {activeTab === 'examples' && renderExamplesTab()}
      {activeTab === 'related' && renderRelatedTab()}
    </div>
  );
};

export default GrammarTermEditor;