import React from 'react';
import useGlossary from '../../hooks/useGlossary';

/**
 * A simple test button to verify that the glossary context and open functionality works
 */
const GlossaryTestButton = ({ termId = 'rerenga' }) => {
  const { openGlossary, findTermById } = useGlossary();
  
  const handleClick = () => {
    console.log('Test button clicked for term:', termId);
    const term = findTermById(termId);
    console.log('Term found:', term);
    if (term) {
      openGlossary(termId);
    } else {
      console.error('Term not found:', termId);
    }
  };
  
  return (
    <button 
      onClick={handleClick}
      style={{
        padding: '8px 16px',
        background: '#4CAF50',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        marginTop: '10px'
      }}
    >
      Test Glossary: Open "{termId}"
    </button>
  );
};

export default GlossaryTestButton;