import React, { useEffect, useState } from 'react';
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

/**
 * Converts HTML from TipTap editor to Markdown
 * Uses the html-to-markdown library for robust conversion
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
    
    return markdown.trim();
  } catch (error) {
    console.error('Error converting HTML to Markdown:', error);
    // Fallback to raw HTML if conversion fails
    return html;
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
  // Keep track of internal content to prevent issues with external updates
  const [internalContent, setInternalContent] = useState('');
  const [isInitialized, setIsInitialized] = useState(false);
  const [markdownMode, setMarkdownMode] = useState(false);
  
  // Handle manual markdown edits
  const handleMarkdownChange = (e) => {
    const markdown = e.target.value;
    setInternalContent(markdown);
    onChange(markdown);
  };
  
  // Handle tab key in markdown textarea for indentation
  const handleMarkdownKeyDown = (e) => {
    // Only handle tab and shift+tab
    if (e.key !== 'Tab') return;
    
    e.preventDefault(); // Prevent focus change
    
    const textarea = e.target;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const value = textarea.value;
    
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
      const newValue = value.substring(0, start) + newText + value.substring(end);
      
      // Update the textarea
      textarea.value = newValue;
      setInternalContent(newValue);
      onChange(newValue);
      
      // Restore selection with new offsets
      textarea.selectionStart = start;
      textarea.selectionEnd = start + newText.length;
    } else {
      // No multiline selection, just insert or remove tab at cursor position
      if (e.shiftKey) {
        // Dedent current line
        const lineStart = value.lastIndexOf('\n', start - 1) + 1;
        const lineEnd = value.indexOf('\n', start);
        const currentLine = value.substring(lineStart, lineEnd === -1 ? value.length : lineEnd);
        
        if (currentLine.startsWith('  ')) {
          // Remove two spaces
          const newValue = value.substring(0, lineStart) + currentLine.substring(2) + 
                          value.substring(lineEnd === -1 ? value.length : lineEnd);
          textarea.value = newValue;
          setInternalContent(newValue);
          onChange(newValue);
          textarea.selectionStart = Math.max(lineStart, start - 2);
          textarea.selectionEnd = Math.max(lineStart, end - 2);
        } else if (currentLine.startsWith(' ')) {
          // Remove one space
          const newValue = value.substring(0, lineStart) + currentLine.substring(1) + 
                          value.substring(lineEnd === -1 ? value.length : lineEnd);
          textarea.value = newValue;
          setInternalContent(newValue);
          onChange(newValue);
          textarea.selectionStart = Math.max(lineStart, start - 1);
          textarea.selectionEnd = Math.max(lineStart, end - 1);
        } else if (currentLine.startsWith('\t')) {
          // Remove tab
          const newValue = value.substring(0, lineStart) + currentLine.substring(1) + 
                          value.substring(lineEnd === -1 ? value.length : lineEnd);
          textarea.value = newValue;
          setInternalContent(newValue);
          onChange(newValue);
          textarea.selectionStart = Math.max(lineStart, start - 1);
          textarea.selectionEnd = Math.max(lineStart, end - 1);
        }
      } else {
        // Insert two spaces at cursor position
        const newValue = value.substring(0, start) + '  ' + value.substring(end);
        textarea.value = newValue;
        setInternalContent(newValue);
        onChange(newValue);
        textarea.selectionStart = start + 2;
        textarea.selectionEnd = start + 2;
      }
    }
  };
  
  // Use the markdown content directly with the markdown extension
  const initialContent = value || '';
  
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
        linkify: true,       // Convert URLs to links
        breaks: true,        // Convert line breaks to <br>s
        typographer: true    // Enable smartypants and other transformations
      }),
    ],
    // Handle keyboard shortcuts including tab for indentation
    editorProps: {
      handleKeyDown: (view, event) => {
        // Handle tab key in the editor
        if (event.key === 'Tab') {
          // Prevent the default tab behavior
          event.preventDefault();
          
          if (event.shiftKey) {
            // Unindent with Shift+Tab
            return view.dispatch(view.state.tr.deleteSelection());
          } else {
            // Indent with Tab
            return view.dispatch(view.state.tr.insertText('  '));
          }
        }
        return false;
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
        const markdown = editor.storage.markdown.getMarkdown();
        setInternalContent(markdown);
        onChange(markdown);
      } catch (error) {
        console.error('Error getting markdown from editor:', error);
        // Fallback to html-to-markdown if the extension fails
        const html = editor.getHTML();
        const markdown = convert(html);
        setInternalContent(markdown);
        onChange(markdown);
      }
    },
    editable: !readOnly,
  });

  // Mark as initialized after first render
  useEffect(() => {
    if (editor) {
      setIsInitialized(true);
    }
  }, [editor]);

  // Update content when value changes externally
  useEffect(() => {
    if (editor && isInitialized && value !== internalContent) {
      setInternalContent(value);
      editor.commands.setContent(value || '');
    }
  }, [editor, value, isInitialized, internalContent]);
  
  // Handle markdown mode changes
  useEffect(() => {
    if (!markdownMode && editor && isInitialized) {
      // When switching to rich text mode, ensure the editor has the latest content
      editor.commands.setContent(internalContent || '');
    }
  }, [markdownMode, editor, isInitialized, internalContent]);

  if (!editor && !markdownMode) {
    return <div>Loading editor...</div>;
  }

  // Toggle between rich text and markdown mode
  const toggleMarkdownMode = () => {
    if (markdownMode && editor) {
      // When switching from markdown to rich text, update the editor content
      editor.commands.setContent(internalContent);
    }
    
    setMarkdownMode(!markdownMode);
  };

  return (
    <div className={`rich-text-editor ${readOnly ? 'read-only' : ''} ${markdownMode ? 'markdown-mode' : ''}`}>
      {!readOnly && (
        <div className="editor-header">
          {!markdownMode ? (
            <Toolbar editor={editor} toggleMarkdownMode={toggleMarkdownMode} markdownMode={markdownMode} />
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
              </div>
            </div>
          )}
        </div>
      )}
      
      {markdownMode ? (
        <textarea
          className="markdown-editor"
          value={internalContent}
          onChange={handleMarkdownChange}
          onKeyDown={handleMarkdownKeyDown}
          placeholder={placeholder}
          style={{ minHeight: `${minHeight}px` }}
          readOnly={readOnly}
          spellCheck="true"
        />
      ) : (
        <EditorContent editor={editor} className="editor-content" />
      )}
    </div>
  );
};

export default RichTextEditor;