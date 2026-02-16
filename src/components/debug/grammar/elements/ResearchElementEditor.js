import React from 'react';
import RichTextEditor from '../../../common/RichTextEditor';

/**
 * ResearchElementEditor - Component for editing research note elements
 * 
 * @param {Object} props
 * @param {Object} props.element - The research element to edit
 * @param {Function} props.onChange - Callback for when element is updated
 * @returns {JSX.Element} - Rendered research element editor
 */
const ResearchElementEditor = ({ element, onChange }) => {
  const handleContentChange = (content) => {
    onChange({
      ...element,
      content
    });
  };
  
  return (
    <div className="research-element-editor">
      <div className="form-group">
        <label>Research Topic / Question (Markdown supported)</label>
        <RichTextEditor
          value={element.content || ''}
          onChange={handleContentChange}
          placeholder="Describe the area needing further research or clarification..."
          minHeight={100}
        />
        <div className="field-help">
          Research notes highlight areas where the content is incomplete or requires verification. 
          A link to the GitHub issues page will be automatically included.
        </div>
      </div>
    </div>
  );
};

export default ResearchElementEditor;
