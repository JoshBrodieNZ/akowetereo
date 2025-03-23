import React, { useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import useGlossary from '../../hooks/useGlossary';
import { findTermById } from '../../data/glossary';
import './MarkdownWithGlossary.css';

/**
 * The simplest working version with ReactMarkdown and glossary links
 */
const MarkdownWithGlossary = ({ text }) => {
  // Get the glossary context
  const { openGlossary } = useGlossary();
  
  // Reference to the content container
  const contentRef = useRef(null);
  
  // Add click handlers to glossary terms after rendering
  useEffect(() => {
    if (!contentRef.current) return;
    
    // Function to process text nodes
    const processTextNode = (node) => {
      if (node.nodeType !== Node.TEXT_NODE) return false;
      
      const text = node.nodeValue;
      if (!text || !text.includes('[[')) return false;
      
      // Find glossary syntax in this text node
      const regex = /\[\[(.*?)\|(.*?)\]\]/g;
      let match;
      let lastIndex = 0;
      let fragments = [];
      let changed = false;
      
      // Process all matches
      while ((match = regex.exec(text)) !== null) {
        const [fullMatch, term, termId] = match;
        
        // Add text before the match
        if (match.index > lastIndex) {
          fragments.push(document.createTextNode(
            text.substring(lastIndex, match.index)
          ));
        }
        
        // Create a button element for the glossary term
        // Check if the term ID exists in the glossary
        const glossaryTerm = findTermById(termId);
        
        const button = document.createElement('button');
        button.className = glossaryTerm ? 'glossary-term-button' : 'glossary-term-button disabled';
        button.textContent = term;
        button.setAttribute('type', 'button');
        button.setAttribute('data-term-id', termId);
        
        // Add info icon
        const icon = document.createElement('span');
        icon.className = 'glossary-link-icon';
        icon.setAttribute('aria-hidden', 'true');
        icon.textContent = 'ⓘ';
        button.appendChild(icon);
        
        // Add click handler with console logging for debugging
        button.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          console.log('Glossary term clicked:', termId);
          
          // Only open the glossary if the term exists
          if (findTermById(termId)) {
            openGlossary(termId);
          } else {
            console.warn(`Glossary term '${termId}' not found`);
          }
        });
        
        fragments.push(button);
        lastIndex = match.index + fullMatch.length;
        changed = true;
      }
      
      // Add any remaining text
      if (lastIndex < text.length) {
        fragments.push(document.createTextNode(
          text.substring(lastIndex)
        ));
      }
      
      // Replace this text node with the fragments
      if (changed) {
        const parent = node.parentNode;
        
        fragments.forEach(fragment => {
          parent.insertBefore(fragment, node);
        });
        
        parent.removeChild(node);
        return true;
      }
      
      return false;
    };
    
    // Recursively process all nodes
    const processNode = (node) => {
      if (!node) return;
      
      // Handle child nodes first (depth-first)
      const children = Array.from(node.childNodes);
      children.forEach(processNode);
      
      // Process this node if it's a text node
      if (node.nodeType === Node.TEXT_NODE) {
        processTextNode(node);
      }
    };
    
    // Start processing from the container
    processNode(contentRef.current);
    
  }, [text, openGlossary]);
  
  // Add table styles and improve table parsing
  useEffect(() => {
    // Add a style tag for tables if it doesn't exist
    if (!document.getElementById('markdown-table-styles')) {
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
    
    // We will no longer try to enhance tables with DOM manipulation
    // since it interferes with the glossary link processing.
    // Instead, we'll rely on the custom table styling and ReactMarkdown's
    // own table parsing capabilities or the future addition of remark-gfm.
  }, [text]);
  
  // Now all hooks have been called, we can do our conditional return
  if (!text || typeof text !== 'string') {
    return null;
  }
  
  return (
    <div className="markdown-content">
      <div ref={contentRef}>
        <ReactMarkdown 
          remarkPlugins={[remarkGfm]}
          components={{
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
          {text}
        </ReactMarkdown>
      </div>
    </div>
  );
};

export default MarkdownWithGlossary;