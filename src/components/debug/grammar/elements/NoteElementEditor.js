import React from 'react';
import RichTextEditor from '../../../common/RichTextEditor';

/**
 * NoteElementEditor - Component for editing note elements
 * 
 * @param {Object} props
 * @param {Object} props.element - The note element to edit
 * @param {Function} props.onChange - Callback for when element is updated
 * @returns {JSX.Element} - Rendered note element editor
 */
const NoteElementEditor = ({ element, onChange }) => {
  const handleContentChange = (content) => {
    onChange({
      ...element,
      content
    });
  };
  
  return (
    <div className="note-element-editor">
      <div className="form-group">
        <label>Note Content (Markdown supported)</label>
        <RichTextEditor
          value={element.content || ''}
          onChange={handleContentChange}
          placeholder="Enter note content (supports Markdown formatting)"
          minHeight={100}
        />
        <div className="field-help">
          Notes are displayed in highlighted boxes to draw attention to important information.
        </div>
      </div>
    </div>
  );
};

export default NoteElementEditor;