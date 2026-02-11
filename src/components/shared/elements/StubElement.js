import React from 'react';
import MarkdownWithGlossary from '../../common/MarkdownWithGlossary';
import './StubElement.css';

const StubElement = ({ content }) => {
  return (
    <div className="stub-element">
      <div className="stub-icon">🚧</div>
      <div className="stub-content">
        <MarkdownWithGlossary text={content || "This section is under construction."} />
      </div>
    </div>
  );
};

export default StubElement;
