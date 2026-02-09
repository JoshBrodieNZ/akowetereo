import React from 'react';
import InteractiveSentenceEditor from '../../lessons/InteractiveSentenceEditor';

/**
 * InteractiveSentenceElementEditor - Wrapper for the lesson-based interactive sentence editor.
 * Reuses the existing robust editor from the lessons module.
 * 
 * @param {Object} props
 * @param {Object} props.element - The interactive sentence element
 * @param {Function} props.onChange - Callback for when element is updated
 */
const InteractiveSentenceElementEditor = (props) => {
  return <InteractiveSentenceEditor {...props} />;
};

export default InteractiveSentenceElementEditor;
