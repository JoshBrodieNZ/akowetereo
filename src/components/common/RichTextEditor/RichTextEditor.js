import React, { useEffect, useState, useRef } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import { convert } from 'html-to-markdown';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import Image from '@tiptap/extension-image';
import Table from '@tiptap/extension-table';
import TableRow from '@tiptap/extension-table-row';
import TableCell from '@tiptap/extension-table-cell';
import TableHeader from '@tiptap/extension-table-header';
import { Markdown } from 'tiptap-markdown';
import Toolbar from './Toolbar';
import './RichTextEditor.css';
import InsertReferenceModal from './InsertReferenceModal';

/**
 * Converts HTML from TipTap editor to Markdown
 * Uses the html-to-markdown library for robust conversion
 */
/**
 * Converts HTML to Markdown with consistent formatting
 * @param {string} html - HTML string to convert
 * @returns {string} - Formatted markdown
 */
function editorHtmlToMarkdown(html) {
  if (!html) return '';
  
  try {
    // Use the html-to-markdown library for more robust conversion
    let markdown = convert(html, {
      ignoreTags: [], // Convert all tags
      rewriteRules: []
    });
    
    // Additional cleanup specific to our needs
    // Fix extra blank lines
    markdown = markdown.replace(/\n{3,}/g, '\n\n');
    
    // Ensure consistent bullet points
    markdown = markdown.replace(/^\s*-\s+/gm, '* ');
    
    // Fix any broken list indentation
    markdown = markdown.replace(/\n\s{1,3}\*/g, '\n*');
    
    // Fix escaping of glossary links [[...]]
    markdown = markdown.replace(/\\\[\\\[/g, '[[').replace(/\\\]\\\]/g, ']]');
    
    // Ensure pipes in custom links are escaped for table compatibility
    markdown = escapeCustomLinks(markdown);
    
    return markdown.trim();
  } catch (error) {
    console.error('Error converting HTML to Markdown:', error);
    // Fallback to raw HTML if conversion fails
    return html;
  }
}

/**
 * Unescapes glossary links that Tiptap/Markdown might have escaped
 * \[\[link\]\] -> [[link]]
 */
function unescapeBrackets(markdown) {
  if (!markdown) return '';
  return markdown.replace(/\\\[\\\[/g, '[[').replace(/\\\]\\\]/g, ']]');
}

/**
 * Escapes pipes in custom link syntax [[type|display|id]] to explicit \|
 * This prevents the markdown parser from interpreting them as table cell separators.
 * Uses a replace callback to perform normalization (unescape then escape) 
 * to ensure we don't double-escape and handles all pipes in the tag.
 */
function escapeCustomLinks(markdown) {
  if (!markdown) return '';
  
  // Match the full custom link pattern [[type|...|...]]
  return markdown.replace(/\[\[\s*(ref|vocab|word|resource).*?\]\]/g, (match) => {
    // First, unescape any existing escaped pipes to normalize
    // We handle both backslash escapes and HTML entities to be safe
    const unescaped = match
      .replace(/\\\|/g, '|')
      .replace(/&#124;/g, '|');
      
    // Then, escape all pipes to backslash format which is standard for Markdown tables
    return unescaped.replace(/\|/g, '\\|');
  });
}

/**
 * Standardized error handler for editor operations
 * @param {Error} error - The error that occurred
 * @param {string} operation - Description of the operation that failed
 * @param {Function} fallbackFn - Optional fallback function to execute
 */
function handleEditorError(error, operation, fallbackFn) {
  console.error(`Error ${operation}:`, error);
  if (typeof fallbackFn === 'function') {
    fallbackFn();
  }
}

/**
 * RichTextEditor - A reusable rich text editor that saves as markdown
 * 
 * @param {Object} props - Component props
 * @param {string} props.value - Markdown string value
 * @param {Function} props.onChange - Callback when content changes, receives markdown as argument
 * @param {number} props.minHeight - Minimum editor height in pixels (default: 200)
 * @param {string} props.placeholder - Placeholder text when editor is empty
 * @param {boolean} props.readOnly - Whether the editor is read-only
 * @returns {JSX.Element} Rich text editor component
 */
const RichTextEditor = ({ 
  value, 
  onChange,
  minHeight = 200,
  placeholder = 'Type or paste content here...',
  readOnly = false
}) => {
  // Keep track of internal content to prevent issues with internal/external state sync
  const [internalContent, setInternalContent] = useState(value || '');
  const [isInitialized, setIsInitialized] = useState(false);
  const [markdownMode, setMarkdownMode] = useState(false);
  const [editorKey, setEditorKey] = useState(0); // Key to force re-initialization
  
  // Ref to access editor instance inside handlers
  const editorRef = useRef(null);
  
  // Create refs for cursor position handling
  const textareaRef = useRef(null);
  const cursorPositionRef = useRef(null);
  
  // Helper function to save cursor position consistently
  const saveCursorPosition = (element) => {
    cursorPositionRef.current = {
      start: element.selectionStart,
      end: element.selectionEnd
    };
    textareaRef.current = element;
  };
  
  // State for managing the insert reference modal
  const [isReferenceModalOpen, setIsReferenceModalOpen] = useState(false);
  
  // Handle manual markdown edits
  const handleMarkdownChange = (e) => {
    // Save cursor position before state update
    saveCursorPosition(e.target);
    
    // Update content state - this will trigger re-render
    const markdown = e.target.value;
    setInternalContent(markdown);
    onChange(markdown);
  };
  
  // Handle tab key in markdown textarea for indentation
  const handleMarkdownKeyDown = (e) => {
    // Only handle tab and shift+tab
    if (e.key !== 'Tab') {
      // Allow all other keys (including space) to behave normally
      return;
    }
    
    e.preventDefault(); // Prevent focus change for Tab key only
    
    const textarea = e.target;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const value = textarea.value;
    let newValue = '';
    let newCursorPos = { start: start, end: end };
    
    // If text is selected across multiple lines
    if (start !== end && value.substring(start, end).includes('\n')) {
      const selectedText = value.substring(start, end);
      let lines = selectedText.split('\n');
      
      // Indent or dedent each line
      if (e.shiftKey) {
        // Dedent - remove leading spaces or tabs (up to 2 spaces)
        lines = lines.map(line => {
          if (line.startsWith('  ')) return line.substring(2);
          if (line.startsWith(' ')) return line.substring(1);
          if (line.startsWith('\t')) return line.substring(1);
          return line;
        });
      } else {
        // Indent - add two spaces at the beginning of each line
        lines = lines.map(line => '  ' + line);
      }
      
      const newText = lines.join('\n');
      newValue = value.substring(0, start) + newText + value.substring(end);
      newCursorPos = { start: start, end: start + newText.length };
    } else {
      // No multiline selection, just insert or remove tab at cursor position
      if (e.shiftKey) {
        // Dedent current line
        const lineStart = value.lastIndexOf('\n', start - 1) + 1;
        const lineEnd = value.indexOf('\n', start);
        const currentLine = value.substring(lineStart, lineEnd === -1 ? value.length : lineEnd);
        
        if (currentLine.startsWith('  ')) {
          // Remove two spaces
          newValue = value.substring(0, lineStart) + currentLine.substring(2) + 
                    value.substring(lineEnd === -1 ? value.length : lineEnd);
          newCursorPos = { 
            start: Math.max(lineStart, start - 2), 
            end: Math.max(lineStart, end - 2) 
          };
        } else if (currentLine.startsWith(' ')) {
          // Remove one space
          newValue = value.substring(0, lineStart) + currentLine.substring(1) + 
                    value.substring(lineEnd === -1 ? value.length : lineEnd);
          newCursorPos = { 
            start: Math.max(lineStart, start - 1), 
            end: Math.max(lineStart, end - 1) 
          };
        } else if (currentLine.startsWith('\t')) {
          // Remove tab
          newValue = value.substring(0, lineStart) + currentLine.substring(1) + 
                    value.substring(lineEnd === -1 ? value.length : lineEnd);
          newCursorPos = { 
            start: Math.max(lineStart, start - 1), 
            end: Math.max(lineStart, end - 1) 
          };
        } else {
          // Nothing to dedent, keep current text and cursor
          return;
        }
      } else {
        // Insert two spaces at cursor position
        newValue = value.substring(0, start) + '  ' + value.substring(end);
        newCursorPos = { start: start + 2, end: start + 2 };
      }
    }
    
    // Update the value using the controlled component approach
    setInternalContent(newValue);
    onChange(newValue);
    
    // Save the new cursor position using our helper (but preserve the custom position)
    cursorPositionRef.current = newCursorPos;
  };
  
  // Use the markdown content directly with the markdown extension
  // We must escape pipes in our custom links so they aren't parsed as table cell delimiters
  // Prioritize internalContent if available (e.g. from markdown editing), fallback to prop
  const currentContent = internalContent !== '' ? internalContent : (value || '');
  
  // Ensure brackets are unescaped first, then escape pipes
  // This order is critical: if brackets are escaped \[[...\]], escapeCustomLinks won't match
  const initialContent = escapeCustomLinks(unescapeBrackets(currentContent));
  
  const editor = useEditor({
    extensions: [
      StarterKit,
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: 'editor-link',
        },
      }),
      Image.configure({
        inline: true,
      }),
      Table.configure({
        resizable: true,
      }),
      TableRow,
      TableCell,
      TableHeader,
      Markdown.configure({
        html: false,          // Allow HTML in markdown
        tightLists: true,    // Render lists in tight mode
        tightListClass: '',  // No extra class for tight lists
        bulletListMarker: '*', // Use asterisks for bullet lists
        linkify: false,      // DON'T auto-convert URLs to links - can cause issues
        breaks: true,        // Convert line breaks to <br>s
        typographer: false,  // DISABLE smartypants - causes HTML entity issues
        gfm: true            // Enable GFM support for tables
      }),
    ],
    onCreate: ({ editor }) => {
      editorRef.current = editor;
    },
    // Handle keyboard shortcuts including tab for indentation
    editorProps: {
      handleKeyDown: (view, event) => {
        // Only handle tab key in the editor
        if (event.key === 'Tab') {
          // Prevent the default tab behavior
          event.preventDefault();
          
          const editor = editorRef.current;
          
          // Check if we are inside a list - if so, delegate to standard list commands
          if (editor && (editor.isActive('bulletList') || editor.isActive('orderedList'))) {
            if (event.shiftKey) {
              editor.chain().focus().liftListItem('listItem').run();
            } else {
              editor.chain().focus().sinkListItem('listItem').run();
            }
            return true;
          }
          
          // Fallback for non-list content (e.g. code blocks, paragraphs)
          if (event.shiftKey) {
            // Unindent with Shift+Tab (simple delete selection for now)
            view.dispatch(view.state.tr.deleteSelection());
          } else {
            // Indent with Tab (insert spaces)
            view.dispatch(view.state.tr.insertText('  '));
          }
          return true; // We handled this event completely
        }
        
        // For all other keys, don't interfere with default behavior
        return false; // Let TipTap handle other keys normally
      },
      attributes: {
        class: 'rich-text-editor-content',
        style: `min-height: ${minHeight}px`,
        ...(placeholder ? { 'data-placeholder': placeholder } : {})
      },
    },
    content: initialContent,
    onUpdate: ({ editor }) => {
      if (!isInitialized) return;
      
      // When content changes, get markdown directly from the editor
      try {
        let markdown = editor.storage.markdown.getMarkdown();
        
        // Fix escaping of glossary links [[...]]
        // TipTap markdown often escapes these as \[\[...\]\]
        markdown = unescapeBrackets(markdown);
        
        // Ensure pipes in custom links are escaped for table compatibility
        markdown = escapeCustomLinks(markdown);
        
        setInternalContent(markdown);
        onChange(markdown);
      } catch (error) {
        handleEditorError(error, 'getting markdown from editor', () => {
          // Fallback to our custom html-to-markdown converter if the extension fails
          const html = editor.getHTML();
          let markdown = editorHtmlToMarkdown(html);
          // escapeCustomLinks is already called inside editorHtmlToMarkdown
          setInternalContent(markdown);
          onChange(markdown);
        });
      }
    },
    editable: !readOnly,
  }, [editorKey]); // Re-initialize when editorKey changes

  // Mark as initialized after first render
  useEffect(() => {
    if (editor) {
      setIsInitialized(true);
    }
  }, [editor]);

  // Restore cursor position after render
  useEffect(() => {
    if (markdownMode && textareaRef.current && cursorPositionRef.current) {
      const { start, end } = cursorPositionRef.current;
      
      // Schedule cursor positioning after the render is complete
      // This ensures React has finished updating the DOM
      requestAnimationFrame(() => {
        if (textareaRef.current) { // Check ref is still valid
          textareaRef.current.focus();
          textareaRef.current.selectionStart = start;
          textareaRef.current.selectionEnd = end;
        }
      });
    }
  }, [markdownMode, internalContent]);  // Re-run when content changes
  
  // Update content when value changes externally
  useEffect(() => {
    // Check if value is different from what we have internally
    if (value !== undefined && value !== internalContent) {
      setInternalContent(value);
      // Force re-initialization of editor to load new content
      setEditorKey(prev => prev + 1);
    }
  }, [value]);
  // Note: We removed the dependency on 'editor' and 'internalContent' to prevent loops
  // and removed the broken setMarkdown call. Re-init is safer.
  
  // No separate effect needed for markdown mode changes as we handle this in toggleMarkdownMode

  if (!editor && !markdownMode) {
    return <div>Loading editor...</div>;
  }

  // Toggle between rich text and markdown modes
  const toggleMarkdownMode = () => {
    if (markdownMode) {
      // Switching FROM Markdown TO Rich Text
      // Force editor re-initialization to load the markdown from textarea
      setEditorKey(prev => prev + 1);
    } else if (editor) {
      // Switching FROM Rich Text TO Markdown
      // Ensure internalContent is up to date (it should be via onUpdate, but just in case)
      try {
         let markdown = editor.storage.markdown.getMarkdown();
         
         // Helper functions handle the critical ordering:
         // 1. Unescape brackets (so regex can match)
         // 2. Escape pipes (so tables don't break side effects)
         const escapedMarkdown = escapeCustomLinks(unescapeBrackets(markdown));
         
         setInternalContent(escapedMarkdown);
         onChange(escapedMarkdown);
      } catch (e) {
         // Ignore, rely on existing internalContent
      }
    }
    
    setMarkdownMode(!markdownMode);
  };
  
  // Open the insert reference modal
  const handleOpenReferenceModal = () => {
    setIsReferenceModalOpen(true);
  };
  
  // Insert a reference at the current cursor position
  const handleInsertReference = (referenceText) => {
    if (markdownMode) {
      // Insert into the markdown textarea
      if (textareaRef.current) {
        const textarea = textareaRef.current;
        const cursorPos = textarea.selectionStart;
        
        // Insert the reference text at cursor position
        const newValue = textarea.value.substring(0, cursorPos) + 
                         referenceText + 
                         textarea.value.substring(textarea.selectionEnd);
        
        // Update the textarea content
        setInternalContent(newValue);
        onChange(newValue);
        
        // Set new cursor position after the inserted reference
        const newCursorPos = cursorPos + referenceText.length;
        setTimeout(() => {
          textarea.focus();
          textarea.selectionStart = newCursorPos;
          textarea.selectionEnd = newCursorPos;
        }, 0);
      }
    } else if (editor) {
      // Insert into the rich text editor
      editor.commands.insertContent(referenceText);
      editor.commands.focus();
    }
  };

  return (
    <div className={`rich-text-editor ${readOnly ? 'read-only' : ''} ${markdownMode ? 'markdown-mode' : ''}`}>
      {!readOnly && (
        <div className="editor-header">
          {!markdownMode ? (
            <Toolbar 
              editor={editor} 
              toggleMarkdownMode={toggleMarkdownMode} 
              markdownMode={markdownMode} 
              onInsertReference={handleOpenReferenceModal}
            />
          ) : (
            <div className="editor-toolbar markdown-toolbar">
              <div className="toolbar-group mode-toggle-group">
                <button 
                type="button"
                onClick={toggleMarkdownMode} 
                className={`mode-toggle-btn ${markdownMode ? 'active' : ''}`}
                title={markdownMode ? 'Switch to rich text editor' : 'Switch to markdown editor'}
              >
                View as {markdownMode ? 'Rich Text' : 'Markdown'}
              </button>
              <button
                type="button"
                onClick={handleOpenReferenceModal}
                className="menu-button"
                title="Insert Reference"
              >
                📚 Insert Reference
              </button>
              </div>
            </div>
          )}
        </div>
      )}
      
      {markdownMode ? (
        <div className="markdown-editor-container">
          <textarea
            ref={textareaRef}
            className="markdown-editor"
            value={internalContent} // Switch back to controlled component
            onChange={handleMarkdownChange}
            onKeyDown={handleMarkdownKeyDown}
            placeholder={placeholder}
            style={{ minHeight: `${minHeight}px` }}
            readOnly={readOnly}
            spellCheck="true"
          />
        </div>
      ) : (
        <EditorContent editor={editor} className="editor-content" />
      )}
      
      <InsertReferenceModal
        isOpen={isReferenceModalOpen}
        onClose={() => setIsReferenceModalOpen(false)}
        onInsert={handleInsertReference}
      />
    </div>
  );
};

export default RichTextEditor;