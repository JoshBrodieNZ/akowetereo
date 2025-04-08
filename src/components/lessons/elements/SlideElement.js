import React from 'react';
import ElementContainer from '../../shared/elements/ElementContainer';
import './SlideElements.css';

/**
 * SlideElement - Component to render different types of content elements in lessons
 * 
 * This component acts as a wrapper around the shared ElementContainer
 * to maintain backward compatibility for lessons.
 * 
 * @param {Object} element - The element data object
 * @param {string} element.type - The type of element to render
 * @returns {JSX.Element|null} - The rendered element or null if invalid
 */
const SlideElement = ({ element, onContinue }) => {
  if (!element || !element.type) {
    console.warn('SlideElement received invalid element:', element);
    return null;
  }

  return <ElementContainer 
    element={element} 
    contextClass="lesson-element" 
    lessonId={element.lessonId} 
    onComplete={element.onComplete}
    onContinue={onContinue}
  />;
};

export default SlideElement;