import React from 'react';
import ExamplesEditor from './ExamplesEditor';
import './SlideEditor.css';

const SlideEditor = ({ slide, onSlideChange }) => {
  // Handle changes to slide fields
  const handleFieldChange = (field, value) => {
    onSlideChange({
      ...slide,
      [field]: value
    });
  };
  
  return (
    <div className="slide-edit-form">
      <div className="form-group">
        <label>Title</label>
        <input 
          type="text" 
          value={slide.title || ''} 
          onChange={(e) => handleFieldChange('title', e.target.value)}
          placeholder="Slide Title"
        />
      </div>
      
      <div className="form-group">
        <label>Text (Markdown supported)</label>
        <textarea 
          value={slide.text || ''} 
          onChange={(e) => handleFieldChange('text', e.target.value)}
          rows={8}
          placeholder="## Markdown Heading\n\nAdd your content here. You can use [[ref|term name|term-id]] syntax to link to glossary terms."
        />
      </div>
      
      <div className="form-group">
        <label>Explanation (optional, Markdown supported)</label>
        <textarea 
          value={slide.explanation || ''} 
          onChange={(e) => handleFieldChange('explanation', e.target.value)}
          rows={4}
          placeholder="Optional additional explanation that appears below the main text."
        />
      </div>
      
      <div className="form-group">
        <label>Note (optional, Markdown supported)</label>
        <textarea 
          value={slide.note || ''} 
          onChange={(e) => handleFieldChange('note', e.target.value)}
          rows={3}
          placeholder="Optional note that appears with a special 'Note:' label."
        />
      </div>
      
      <ExamplesEditor 
        examples={slide.examples || []} 
        onExamplesChange={(examples) => handleFieldChange('examples', examples)}
      />
    </div>
  );
};

export default SlideEditor;