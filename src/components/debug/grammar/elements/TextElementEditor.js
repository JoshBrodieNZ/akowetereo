import React from 'react';
import RichTextEditor from '../../../common/RichTextEditor';

/**
 * TextElementEditor - Component for editing text elements
 * 
 * @param {Object} props
 * @param {Object} props.element - The text element to edit
 * @param {Function} props.onChange - Callback for when element is updated
 * @returns {JSX.Element} - Rendered text element editor
 */
const TextElementEditor = ({ element, onChange }) => {
  const handleContentChange = (content) => {
    onChange({
      ...element,
      content
    });
  };
  
  return (
    <div className="text-element-editor">
      <div className="form-group">
        <label>Content (Markdown supported)</label>
        <RichTextEditor
          value={element.content || ''}
          onChange={handleContentChange}
          placeholder="Enter text content (supports Markdown formatting)"
          minHeight={150}
        />
      </div>
    </div>
  );
};

export default TextElementEditor;