import React, { useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import useGlossary from '../../hooks/useGlossary';
import useVocabulary from '../../hooks/useVocabulary';
import { findTermById } from '../../data/glossary';
import { findVocabListById } from '../../data/vocabulary';
import './MarkdownWithGlossary.css';

/**
 * Enhanced Markdown component with support for both glossary and vocabulary links
 */
const MarkdownWithGlossary = ({ text }) => {
  // Get the glossary context
  const { openGlossary } = useGlossary();
  
  // Get the vocabulary navigation hook
  const { navigateToVocabList } = useVocabulary();
  
  // Reference to the content container
  const contentRef = useRef(null);
  
  // Add click handlers to glossary terms after rendering
  useEffect(() => {
    if (!contentRef.current) return;
    
    // Function to safely process text nodes with a try/catch block
    const processTextNode = (node) => {
      try {
        if (node.nodeType !== Node.TEXT_NODE) return false;
        
        const text = node.nodeValue;
        if (!text || !text.includes('[[')) return false;
        
        // Updated regex to handle the new format: [[type|display|id]]
        const regex = /\[\[(ref|vocab)\|(.*?)\|(.*?)\]\]/g;
        let match;
        let lastIndex = 0;
        let fragments = [];
        let changed = false;
        
        // Process all matches
        while ((match = regex.exec(text)) !== null) {
          const [fullMatch, linkType, displayText, itemId] = match;
          
          // Add text before the match
          if (match.index > lastIndex) {
            fragments.push(document.createTextNode(
              text.substring(lastIndex, match.index)
            ));
          }
          
          // Create a button element for the term/vocab
          const button = document.createElement('button');
          button.textContent = displayText;
          button.setAttribute('type', 'button');
          button.setAttribute('data-item-id', itemId);
          button.setAttribute('data-link-type', linkType);
          
          // Check if the item exists and set appropriate styling
          let itemExists = false;
          
          if (linkType === 'ref') {
            // Glossary term reference
            itemExists = findTermById(itemId) !== undefined;
            button.className = itemExists ? 'glossary-term-button' : 'glossary-term-button disabled';
            
            // Add info icon for glossary terms
            const icon = document.createElement('span');
            icon.className = 'glossary-link-icon';
            icon.setAttribute('aria-hidden', 'true');
            icon.textContent = 'ⓘ';
            button.appendChild(icon);
          } else if (linkType === 'vocab') {
            // Vocabulary list reference
            itemExists = findVocabListById(itemId) !== undefined;
            button.className = itemExists ? 'vocab-list-button' : 'vocab-list-button disabled';
            
            // Add vocab icon
            const icon = document.createElement('span');
            icon.className = 'vocab-link-icon';
            icon.setAttribute('aria-hidden', 'true');
            icon.textContent = '📚';
            button.appendChild(icon);
          }
          
          // Add click handler
          button.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            if (linkType === 'ref' && itemExists) {
              openGlossary(itemId);
            } else if (linkType === 'vocab' && itemExists) {
              navigateToVocabList(itemId);
            } else {
              console.warn(`Item '${itemId}' of type '${linkType}' not found`);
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
          
          // Check if the node is still in the document
          if (parent && document.contains(node)) {
            fragments.forEach(fragment => {
              parent.insertBefore(fragment, node);
            });
            
            // Verify the node is still a child of its parent before removing
            if (parent.contains(node)) {
              parent.removeChild(node);
            }
            return true;
          }
        }
        
        return false;
      } catch (error) {
        console.error('Error processing text node:', error);
        return false;
      }
    };
    
    // Recursively process all nodes with proper error handling
    const processNode = (node) => {
      try {
        if (!node) return;
        
        // Make a copy of the child nodes array to avoid issues during modification
        const children = Array.from(node.childNodes || []);
        
        // Process each child node
        for (const child of children) {
          processNode(child);
        }
        
        // Process this node if it's a text node
        if (node.nodeType === Node.TEXT_NODE) {
          processTextNode(node);
        }
      } catch (error) {
        console.error('Error in processNode:', error);
      }
    };
    
    // Start processing from the container with a try/catch wrapper
    try {
      if (contentRef.current) {
        processNode(contentRef.current);
      }
    } catch (error) {
      console.error('Error processing markdown content:', error);
    }
    
  }, [text, openGlossary, navigateToVocabList]);
  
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
            blockquote: ({node, ...props}) => <blockquote className="markdown-blockquote" {...props} />,
            // Make external links open in a new tab
            a: ({node, href, ...props}) => {
              // Check if the link is external (starts with http, https, or //)
              const isExternal = href && (href.startsWith('http') || href.startsWith('//'))
              
              return isExternal ? 
                <a href={href} target="_blank" rel="noopener noreferrer" {...props} /> : 
                <a href={href} {...props} />;
            }
          }}
        >
          {text}
        </ReactMarkdown>
      </div>
    </div>
  );
};

export default MarkdownWithGlossary;