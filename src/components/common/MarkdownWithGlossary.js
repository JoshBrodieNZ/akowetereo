import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import useGlossary from '../../hooks/useGlossary';
import useVocabulary from '../../hooks/useVocabulary';
import { findTermById } from '../../data/glossary';
import { findVocabListById } from '../../data/vocabulary';
import './MarkdownWithGlossary.css';

/**
 * Enhanced Markdown component with support for both glossary and vocabulary links
 * using a custom plugin approach rather than DOM manipulation
 */
const MarkdownWithGlossary = ({ text }) => {
  // Get the glossary context
  const { openGlossary } = useGlossary();
  
  // Get the vocabulary navigation hook
  const { navigateToVocabList } = useVocabulary();
  
  // If no text, return null
  if (!text || typeof text !== 'string') {
    return null;
  }
  
  /**
   * Pre-process the markdown text to transform custom link syntax into regular markdown links
   * with special data attributes that our custom renderer will use
   */
  const processCustomLinks = (markdown) => {
    // Pattern: [[ref|display text|term-id]] or [[vocab|display text|vocab-id]]
    const linkPattern = /\[\[(ref|vocab)\|(.*?)\|(.*?)\]\]/g;
    
    // Replace with regular markdown links with data attributes
    return markdown.replace(linkPattern, (match, type, display, id) => {
      // Create an identifier that includes both the type and ID
      return `[${display}](#${type}:${id})`;
    });
  };
  
  // Process the text to transform custom links
  const processedText = processCustomLinks(text);
  
  // Custom link renderer component
  const CustomLink = ({ href, children }) => {
    // Check if this is one of our special links (has format #type:id)
    if (href && href.startsWith('#')) {
      const [type, id] = href.substring(1).split(':');
      
      if ((type === 'ref' || type === 'vocab') && id) {
        // Check if the referenced item exists
        const itemExists = type === 'ref' 
          ? findTermById(id) !== undefined 
          : findVocabListById(id) !== undefined;
        
        // Determine the appropriate CSS class
        const className = type === 'ref' 
          ? itemExists ? 'glossary-term-button' : 'glossary-term-button disabled'
          : itemExists ? 'vocab-list-button' : 'vocab-list-button disabled';
        
        // Icon based on link type
        const icon = type === 'ref' ? 'ⓘ' : '📚';
        
        // Handle click based on link type
        const handleClick = (e) => {
          e.preventDefault();
          e.stopPropagation();
          
          if (!itemExists) {
            console.warn(`Item '${id}' of type '${type}' not found`);
            return;
          }
          
          if (type === 'ref') {
            openGlossary(id);
          } else if (type === 'vocab') {
            navigateToVocabList(id);
          }
        };
        
        return (
          <button 
            type="button" 
            className={className} 
            onClick={handleClick}
            data-item-id={id}
            data-link-type={type}
          >
            {children}
            <span 
              className={type === 'ref' ? 'glossary-link-icon' : 'vocab-link-icon'} 
              aria-hidden="true"
            >
              {icon}
            </span>
          </button>
        );
      }
    }
    
    // For regular external links, open in a new tab
    const isExternal = href && (href.startsWith('http') || href.startsWith('//'));
    if (isExternal) {
      return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
    }
    
    // Default link behavior for internal links
    return <a href={href}>{children}</a>;
  };

  return (
    <div className="markdown-content">
      <ReactMarkdown 
        remarkPlugins={[remarkGfm]}
        components={{
          // Custom link renderer for our special links
          a: CustomLink,
          
          // Custom table rendering with better styling
          table: ({node, ...props}) => <table className="markdown-table" {...props} />,
          thead: ({node, ...props}) => <thead {...props} />,
          tbody: ({node, ...props}) => <tbody {...props} />,
          tr: ({node, isHeader, ...props}) => <tr className={isHeader ? 'header-row' : ''} {...props} />,
          th: ({node, ...props}) => <th {...props} />,
          td: ({node, ...props}) => <td {...props} />,
          
          // Add custom handling for pre (code blocks)
          pre: ({node, ...props}) => <pre className="markdown-code-block" {...props} />,
          
          // Add custom handling for blockquote
          blockquote: ({node, ...props}) => <blockquote className="markdown-blockquote" {...props} />
        }}
      >
        {processedText}
      </ReactMarkdown>
    </div>
  );
};

// Add the table styles to the document - this will be moved to a CSS file in a later iteration
const addTableStyles = () => {
  if (typeof document !== 'undefined' && !document.getElementById('markdown-table-styles')) {
    const style = document.createElement('style');
    style.id = 'markdown-table-styles';
    style.textContent = `
      .markdown-content table {
        border-collapse: collapse;
        margin: 1em 0;
        width: 100%;
        overflow-x: auto;
        display: block;
      }
      .markdown-content th,
      .markdown-content td {
        border: 1px solid #ddd;
        padding: 8px 12px;
        text-align: left;
      }
      .markdown-content th {
        background-color: #f2f2f2;
        font-weight: bold;
      }
      .markdown-content tr:nth-child(even) {
        background-color: #f9f9f9;
      }
      
      /* Mobile responsive styles */
      @media screen and (max-width: 768px) {
        .markdown-content table {
          font-size: 14px;
        }
        .markdown-content th,
        .markdown-content td {
          padding: 6px 8px;
        }
      }
    `;
    document.head.appendChild(style);
  }
};

// Call the function when this module is imported
if (typeof document !== 'undefined') {
  addTableStyles();
}

export default MarkdownWithGlossary;