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
    editorProps: {
      attributes: {
        class: 'rich-text-editor-content',
        style: `min-height: ${minHeight}px`,
        ...(placeholder ? { 'data-placeholder': placeholder } : {})
      },
    },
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

  if (!editor) {
    return <div>Loading editor...</div>;
  }

  return (
    <div className={`rich-text-editor ${readOnly ? 'read-only' : ''}`}>
      {!readOnly && <Toolbar editor={editor} />}
      <EditorContent editor={editor} className="editor-content" />
    </div>
  );
};

export default RichTextEditor;