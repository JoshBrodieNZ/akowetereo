import React from 'react';
import TextElement from './TextElement';
import ExampleElement from './ExampleElement';
import NoteElement from './NoteElement';
import ExplanationElement from './ExplanationElement';
import './ElementStyles.css';

/**
 * ElementContainer - A flexible container that renders different types of content elements
 * This is a shared component for both lessons and glossary items.
 * 
 * @param {Object} props
 * @param {Object} props.element - The element data object
 * @param {string} props.element.type - The type of element to render
 * @param {string} [props.contextClass=''] - Optional CSS class for context-specific styling
 * @param {Function} [props.onOpenModal] - Optional callback for opening sentence analyzer in modal
 * @returns {JSX.Element|null} - The rendered element or null if invalid
 */
const ElementContainer = ({ element, contextClass = '', onOpenModal }) => {
  if (!element || !element.type) {
    console.warn('ElementContainer received invalid element:', element);
    return null;
  }

  // Map element types to their respective components
  switch (element.type) {
    case 'text':
      return <TextElement content={element.content} className={contextClass} />;
      
    case 'explanation':
      return <ExplanationElement 
        content={element.content} 
        title={element.title}
        className={contextClass} 
      />;
      
    case 'example':
      // Handle lesson-style example props
      if (element.sentence) {
        return <ExampleElement 
          sentence={element.sentence}
          translation={element.translation}
          breakdown={element.breakdown}
          note={element.note}
          className={contextClass}
          onOpenModal={onOpenModal}
        />;
      } 
      // Handle glossary-style example props
      else if (element.maori) {
        return <ExampleElement 
          maori={element.maori}
          english={element.english}
          explanation={element.explanation}
          breakdown={element.breakdown}
          className={contextClass}
          onOpenModal={onOpenModal}
        />;
      }
      return null;
      
    case 'note':
      return <NoteElement content={element.content} className={contextClass} />;
      
    // Add cases for other element types here as they are implemented
    default:
      console.warn(`Unknown element type: ${element.type}`);
      return null;
  }
};

export default ElementContainer;