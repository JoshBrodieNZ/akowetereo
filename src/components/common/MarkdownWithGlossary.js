import { useNavigate, useLocation } from 'react-router-dom';
import React, { useMemo, useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import useGlossary from '../../hooks/useGlossary';
import useVocabulary from '../../hooks/useVocabulary';
import { useResources } from '../../contexts/ResourcesContext';
import { useCitations } from '../../contexts/CitationContext';
import logger from '../../utils/logging/logger';
import './MarkdownWithGlossary.css';
import './MarkdownWithGlossary_Headings.css'; // Add new styles

/* Add this to MarkdownWithGlossary.css */
/* 
.markdown-paragraph {
  display: block;
  margin-bottom: 1em;
}

.markdown-paragraph:last-child {
  margin-bottom: 0;
}
*/

/**
 * Enhanced Markdown component with support for both glossary and vocabulary links
 * using a custom plugin approach rather than DOM manipulation
 */
const MarkdownWithGlossary = ({ text, showLinks = true }) => {
  // Get the glossary context
  const { openGlossary, findTermById } = useGlossary();
  
  // Get the vocabulary navigation hook
  const { navigateToVocabList, getVocabListById, getWordById } = useVocabulary();
  
  // Get resources context
  const { resources } = useResources();
  const navigate = useNavigate();
  const location = useLocation();
  
  // Use citation context for shared citation tracking across all MarkdownWithGlossary instances
  const { registerCitation, getCitations } = useCitations();
  
  
  /**
   * Pre-process the markdown text to transform custom link syntax into regular markdown links
   * with special data attributes that our custom renderer will use
   * 
   * This is a pure function that takes a string and returns a transformed string,
   * making it easier to test and debug compared to DOM manipulation.
   */
  const processCustomLinks = (markdown) => {
    if (!markdown || typeof markdown !== 'string') return '';
    
    // Pattern 1: [[ref|display text|term-id]] or [[vocab|display text|vocab-id]] or [[word|display text|word-id]]
    // Pattern 2: {{text}} for Māori text highlighting
    
    let processed = markdown;

    // Handle Māori text highlighting {{text}} -> [text](#maori)
    processed = processed.replace(/\{\{(.*?)\}\}/g, (match, text) => {
      return `[${text}](#maori)`;
    });

    // Handle glossary/vocab/word/resource/cite links
    // Support standard pipes |, escaped pipes \|, and HTML entity pipes &#124;
    // Also allow optional whitespace around components for better robustness
    // Robustly handle escaped brackets (\[ or \\\[) or standard brackets ([[)
    const linkPattern = /(?:\[\[|\\\[\\\[|\\\[)\s*(ref|vocab|word|resource|cite)\s*(?:\\?\||&#124;)\s*(.*?)\s*(?:\\?\||&#124;)\s*(.*?)\s*(?:\]\]|\\\]\\\]|\\\])/g;
    processed = processed.replace(linkPattern, (match, type, display, id) => {
      // Create an identifier that includes both the type and ID
      return `[${display}](#${type}:${id.trim()})`;
    });

    return processed;
  };
  
  // Process the text to transform custom links
  // Using useMemo to avoid reprocessing the text on every render
  const processedText = useMemo(() => processCustomLinks(text), [text]);

  /**
   * Helper to extract text content from React children
   * Used to generate IDs for headings
   */
  const extractText = (children) => {
    if (!children) return '';
    if (typeof children === 'string') return children;
    if (Array.isArray(children)) return children.map(extractText).join('');
    if (typeof children === 'object' && children.props && children.props.children) {
      return extractText(children.props.children);
    }
    return '';
  };

  /**
   * Generate a URL-friendly ID from heading text
   */
  const generateHeadingId = (children) => {
    const text = extractText(children);
    return text
      .toLowerCase()
      .trim()
      .replace(/\s+/g, '-')
      .replace(/[^\w-]/g, '')
      .replace(/-+/g, '-');
  };

  /**
   * Heading Renderer
   * Renders headings with ID and anchor link
   */
  const HeadingRenderer = ({ level, children, node, ...props }) => {
    // Only add anchors to h2, h3, h4
    const showAnchor = showLinks && level >= 2 && level <= 4;
    const id = generateHeadingId(children);
    const Tag = `h${level}`;

    // Construct a link that preserves the current route but adds a query param
    // We use a query param 'section' because HashRouter doesn't support nested hashes (e.g. #/route#anchor)
    const linkUrl = `#${location.pathname}?section=${id}`;

    const handleLinkClick = (e) => {
      e.preventDefault();
      
      // Update URL with query param without full reload
      navigate(
        { pathname: location.pathname, search: `?section=${id}` },
        { replace: false }
      );
      
      // Manually trigger scroll
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    };

    if (!showAnchor) {
      return <Tag {...props}>{children}</Tag>;
    }

    return (
      <Tag id={id} className={`markdown-heading heading-level-${level}`} {...props}>
        {children}
        <a 
          href={linkUrl}
          onClick={handleLinkClick} 
          className="heading-anchor" 
          aria-label="Link to this section"
          title="Link to this section"
        >
          #
        </a>
      </Tag>
    );
  };
  
  // Get the active section from the glossary context if we are inside a glossary view
  const { activeSectionId } = useGlossary();
  
  // Handle scroll to section based on query param OR activeSectionId from glossary
  useEffect(() => {
    // 1. Check for section in query param (traditional URL link)
    const searchParams = new URLSearchParams(location.search);
    const querySectionId = searchParams.get('section');
    
    // 2. Map to the final target ID
    // Priority: activeSectionId from context (for sidebar navigation) > querySectionId (for deep links)
    const targetSectionId = activeSectionId || querySectionId;
    
    if (targetSectionId) {
      // Use a timeout to allow layout to settle
      const timer = setTimeout(() => {
        const element = document.getElementById(targetSectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          
          // Add a temporary highlight if it's a target section
          element.classList.add('section-highlight');
          setTimeout(() => element.classList.remove('section-highlight'), 2000);
        }
      }, 300); // Slightly longer delay to ensure content loading
      
      return () => clearTimeout(timer);
    }
  }, [processedText, location.search, activeSectionId]);

  // If no text, return null
  if (!text || typeof text !== 'string') {
    return null;
  }
  
  /**
   * ResourceButton - A specialized button component for resource references
   */
  const ResourceButton = ({ id, children }) => {
    const resource = resources.find(r => r.id === id);
    const itemExists = resource !== undefined;
    const className = itemExists ? 'resource-button' : 'resource-button disabled';
    
    const handleClick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      
      if (!itemExists) {
        logger.referenceWarning('resource', id);
        return;
      }
      
      // Navigate to resource detail page
      navigate(`/resources/${id}`);
    };
    
    return (
      <button 
        type="button" 
        className={className} 
        onClick={handleClick}
        data-item-id={id}
        data-link-type="resource"
        title={resource ? resource.title : undefined}
        aria-label={`View resource: ${children}`}
      >
        {children}
        <span className="resource-link-icon" aria-hidden="true">{itemExists ? '📄' : '⚠️'}</span>
      </button>
    );
  };
  
  /**
   * GlossaryTermButton - A specialized button component for glossary term references
   * 
   * Extracted as a separate component for better reusability and testability
   */
  const GlossaryTermButton = ({ id, children }) => {
    // Handle IDs that might contain a section fragment (e.g. "a-o-categories#a-out")
    const [termId, sectionId] = id.split('#');
    
    const itemExists = findTermById(termId) !== undefined;
    const className = itemExists ? 'glossary-term-button' : 'glossary-term-button disabled';
    
    const handleClick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      
      if (!itemExists) {
        logger.referenceWarning('glossary term', termId);
        return;
      }
      
      // Pass both termId and the optional sectionId to openGlossary
      openGlossary(termId, sectionId);
    };
    
    return (
      <button 
        type="button" 
        className={className} 
        onClick={handleClick}
        data-item-id={termId}
        data-section-id={sectionId}
        data-link-type="ref"
        aria-label={`View glossary term: ${children}${sectionId ? ` (section: ${sectionId})` : ''}`}
      >
        {children}
        <span className="glossary-link-icon" aria-hidden="true">ⓘ</span>
      </button>
    );
  };
  
  /**
   * VocabListButton - A specialized button component for vocabulary list references
   * 
   * Extracted as a separate component for better reusability and testability
   */
  const VocabListButton = ({ id, children }) => {
    const itemExists = getVocabListById(id) !== undefined;
    const className = itemExists ? 'vocab-list-button' : 'vocab-list-button disabled';
    
    const handleClick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      
      if (!itemExists) {
        logger.referenceWarning('vocabulary list', id);
        return;
      }
      
      navigateToVocabList(id);
    };
    
    return (
      <button 
        type="button" 
        className={className} 
        onClick={handleClick}
        data-item-id={id}
        data-link-type="vocab"
        aria-label={`View vocabulary list: ${children}`}
      >
        {children}
        <span className="vocab-link-icon" aria-hidden="true">📚</span>
      </button>
    );
  };

  /**
   * VocabWordButton - A specialized button component for vocabulary word references
   * Shows a popover with word details when clicked
   */
  const VocabWordButton = ({ id, children }) => {
    const word = getWordById(id);
    const [showPopover, setShowPopover] = useState(false);
    const [popoverPos, setPopoverPos] = useState({ top: 0, left: 0 });
    const buttonRef = useRef(null);
    const itemExists = word !== undefined;
    const className = itemExists ? 'vocab-word-button' : 'vocab-word-button disabled';
    
    // Close popover when clicking outside or scrolling
    useEffect(() => {
      const handleClickOutside = (event) => {
        if (buttonRef.current && buttonRef.current.contains(event.target)) {
          return; // Button click handled by onClick
        }
        
        const popoverEl = document.querySelector('.vocab-word-popover');
        if (popoverEl && popoverEl.contains(event.target)) {
          return; // Click inside popover
        }

        setShowPopover(false);
      };

      const handleScroll = () => {
        if (showPopover) setShowPopover(false); 
      };

      if (showPopover) {
        document.addEventListener('mousedown', handleClickOutside);
        window.addEventListener('scroll', handleScroll, true);
      }
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
        window.removeEventListener('scroll', handleScroll, true);
      };
    }, [showPopover]);

    const handleClick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      
      if (!itemExists) {
        logger.referenceWarning('vocabulary word', id);
        return;
      }
      
      if (!showPopover) {
        // Calculate position before showing
        const rect = buttonRef.current.getBoundingClientRect();
        const popoverWidth = 300; // Match CSS width
        const popoverHeight = 200; // Estimated height
        const margin = 10;
        
        // Calculate viewport dimensions
        const viewportWidth = window.innerWidth;
        
        // Calculate initial position (centered above button)
        let top = rect.top - margin;
        let left = rect.left + (rect.width / 2);
        
        // Adjust horizontal position to keep popover in viewport
        const popoverLeftEdge = left - (popoverWidth / 2);
        const popoverRightEdge = left + (popoverWidth / 2);
        
        if (popoverLeftEdge < margin) {
          // Too far left, shift right
          left = margin + (popoverWidth / 2);
        } else if (popoverRightEdge > viewportWidth - margin) {
          // Too far right, shift left
          left = viewportWidth - margin - (popoverWidth / 2);
        }
        
        // Check if there's enough space above
        if (top - popoverHeight < margin) {
          // Not enough space above, position below button instead
          top = rect.bottom + margin;
          setPopoverPos({
            top: top,
            left: left,
            positionBelow: true
          });
        } else {
          setPopoverPos({
            top: top,
            left: left,
            positionBelow: false
          });
        }
      }
      
      setShowPopover(!showPopover);
    };
    
    const popoverContent = showPopover && word ? (
      <div 
        className={`vocab-word-popover ${popoverPos.positionBelow ? 'position-below' : ''}`}
        style={{
          position: 'fixed',
          top: `${popoverPos.top}px`,
          left: `${popoverPos.left}px`,
          transform: popoverPos.positionBelow ? 'translate(-50%, 0)' : 'translate(-50%, -100%)',
          zIndex: 10000,
          margin: 0,
          bottom: 'auto'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="popover-header">
          <strong>{word.maori}</strong>
          <button className="popover-close" onClick={(e) => {
            e.preventDefault(); 
            e.stopPropagation();
            setShowPopover(false);
          }}>×</button>
        </div>
        <div className="popover-body">
          <p className="english-trans">{word.english}</p>
          {word.example && (
             <div className="example-block">
               <p className="example-maori">{word.example}</p>
               {word.exampleTranslation && (
                 <p className="example-trans">{word.exampleTranslation}</p>
               )}
             </div>
          )}
        </div>
      </div>
    ) : null;
    
    return (
      <span className="vocab-word-wrapper" ref={buttonRef}>
        <button 
          type="button" 
          className={className} 
          onClick={handleClick}
          data-item-id={id}
          data-link-type="word"
          aria-label={`View word details: ${children}`}
          aria-expanded={showPopover}
        >
          {children}
          <span className="vocab-word-icon" aria-hidden="true">📝</span>
        </button>
        
        {showPopover && createPortal(popoverContent, document.body)}
      </span>
    );
  };
  
  /**
   * ExternalLink - A specialized component for external links
   */
  const ExternalLink = ({ href, children }) => (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer"
      aria-label={`External link to ${href}`}
    >
      {children}
    </a>
  );
  
  /**
   * CustomLink - Main link renderer component that delegates to specialized components
   * 
   * This follows the React pattern of component composition - breaking complex rendering
   * logic into smaller, more focused components
   */
  const CustomLink = ({ href, children }) => {
    // Special highlight for Māori text: #maori (created by our preprocessor)
    if (href === '#maori') {
      return <span className="maori-text-highlight">{children}</span>;
    }

    // Special link format: #type:id (created by our preprocessor)
    if (href && href.startsWith('#')) {
      const parts = href.substring(1).split(':');
      const type = parts[0];
      const id = parts.slice(1).join(':');
      
      // If links are disabled, just return text
      if (!showLinks && (type === 'ref' || type === 'vocab' || type === 'word' || type === 'resource')) {
         return <span>{children}</span>;
      }

      if (type === 'ref' && id) {
        return <GlossaryTermButton id={id}>{children}</GlossaryTermButton>;
      }
      
      if (type === 'vocab' && id) {
        return <VocabListButton id={id}>{children}</VocabListButton>;
      }

      if (type === 'word' && id) {
        return <VocabWordButton id={id}>{children}</VocabWordButton>;
      }
      
      if (type === 'resource' && id) {
        return <ResourceButton id={id}>{children}</ResourceButton>;
      }
      
      if (type === 'cite' && id) {
        // For citations, children is the page number, id is the resource ID or alias
        const pageNumber = children;
        const resourceIdOrAlias = id;
        
        // Register this citation and get its sequential number
        // registerCitation will handle finding the resource by ID or alias
        const citationNumber = registerCitation(pageNumber, resourceIdOrAlias);
        
        // Get the registered citation to access the resource for the title
        const citations = getCitations();
        const citation = citations[citationNumber - 1];
        
        if (!citation || !citation.resource) {
          return <span className="citation-missing" title={`Resource not found: ${resourceIdOrAlias}`}>[?]</span>;
        }
        
        return (
          <sup className="citation">
            <a 
              href={`#footnote-${citationNumber}`}
              className="citation-link"
              title={`${citation.resource.title}, p. ${pageNumber}`}
              onClick={(e) => {
                e.preventDefault();
                const footnoteEl = document.getElementById(`footnote-${citationNumber}`);
                if (footnoteEl) {
                  footnoteEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }
              }}
            >
              [{citationNumber}]
            </a>
          </sup>
        );
      }
    }
    
    // External links (http://, https://, //)
    const isExternal = href && (href.startsWith('http') || href.startsWith('//'));
    if (isExternal) {
      if (!showLinks) return <span>{children}</span>;
      return <ExternalLink href={href}>{children}</ExternalLink>;
    }
    
    // Default internal links
    if (!showLinks) return <span>{children}</span>;
    return <a href={href}>{children}</a>;
  };

  return (
    <div className="markdown-content">
      <ReactMarkdown 
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw]}
        components={{
          // Custom link renderer for our special links
          a: CustomLink,
          
          // Custom heading renderers
          h1: (props) => <HeadingRenderer level={1} {...props} />,
          h2: (props) => <HeadingRenderer level={2} {...props} />,
          h3: (props) => <HeadingRenderer level={3} {...props} />,
          h4: (props) => <HeadingRenderer level={4} {...props} />,
          h5: (props) => <HeadingRenderer level={5} {...props} />,
          h6: (props) => <HeadingRenderer level={6} {...props} />,
          
          // Table components extracted to follow React patterns
          table: ({node, ...props}) => (
            <div className="table-container">
              <table className="markdown-table" {...props} />
            </div>
          ),
          // Use React.memo for components that are frequently reused
          thead: React.memo(({node, ...props}) => <thead {...props} />),
          tbody: React.memo(({node, ...props}) => <tbody {...props} />),
          tr: React.memo(({node, isHeader, ...props}) => (
            <tr 
              className={isHeader ? 'header-row' : ''} 
              {...props} 
            />
          )),
          th: React.memo(({node, ...props}) => <th {...props} />),
          td: React.memo(({node, ...props}) => <td {...props} />),
          
          // Add custom handling for pre (code blocks)
          pre: ({node, ...props}) => <pre className="markdown-code-block" {...props} />,
          
          // Add custom handling for blockquote
          blockquote: ({node, ...props}) => <blockquote className="markdown-blockquote" {...props} />,
          
          // Render paragraphs as spans to avoid DOM nesting issues (p inside p)
          p: ({node, ...props}) => <span className="markdown-paragraph" {...props} />
        }}
      >
        {processedText}
      </ReactMarkdown>
    </div>
  );
};

// Table styles are now defined in the CSS file
// This follows React's approach to styling instead of directly manipulating the DOM

// Wrap with React.memo to prevent unnecessary re-renders when text prop hasn't changed
export default React.memo(MarkdownWithGlossary);