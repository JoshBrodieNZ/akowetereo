import React from 'react';
import RichTextEditor from '../../../common/RichTextEditor';

/**
 * ExplanationElementEditor - Component for editing explanation elements
 * 
 * @param {Object} props
 * @param {Object} props.element - The explanation element to edit
 * @param {Function} props.onChange - Callback for when element is updated
 * @returns {JSX.Element} - Rendered explanation element editor
 */
const ExplanationElementEditor = ({ element, onChange }) => {
  const handleContentChange = (content) => {
    onChange({
      ...element,
      content
    });
  };
  
  const handleTitleChange = (e) => {
    onChange({
      ...element,
      title: e.target.value
    });
  };
  
  return (
    <div className="explanation-element-editor">
      <div className="form-group">
        <label>Title (Optional)</label>
        <input 
          type="text"
          value={element.title || ''}
          onChange={handleTitleChange}
          placeholder="Title for this explanation (defaults to 'Explanation' if empty)"
        />
      </div>
      
      <div className="form-group">
        <label>Explanation Content (Markdown supported)</label>
        <RichTextEditor
          value={element.content || ''}
          onChange={handleContentChange}
          placeholder="Enter explanation content (supports Markdown formatting)"
          minHeight={150}
        />
        <div className="field-help">
          Explanations provide detailed information about specific aspects of the grammar term.
        </div>
      </div>
    </div>
  );
};

export default ExplanationElementEditor;