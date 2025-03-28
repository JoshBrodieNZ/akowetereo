import React, { useEffect, useState } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import Image from '@tiptap/extension-image';
import Table from '@tiptap/extension-table';
import TableRow from '@tiptap/extension-table-row';
import TableCell from '@tiptap/extension-table-cell';
import TableHeader from '@tiptap/extension-table-header';
import Toolbar from './Toolbar';
import './RichTextEditor.css';

/**
 * Simple utility to convert markdown to HTML
 * This properly handles linebreaks according to markdown standards:
 * - Single linebreaks are ignored (unless preceded by two spaces)
 * - Double linebreaks create new paragraphs
 */
function markdownToHtml(markdown) {
  if (!markdown) return '';
  
  // Pre-process the markdown to handle line breaks properly
  // First, convert double line breaks to a paragraph break
  let processed = markdown.replace(/\n\n+/g, '\n\n');
  
  // Now handle single line breaks:
  // - If preceded by two spaces, convert to <br>
  // - Otherwise, convert to a space
  processed = processed.replace(/  \n/g, '<br>');
  processed = processed.replace(/(?<!\s\s)\n(?!\n)/g, ' ');
  
  // Now convert to HTML
  let html = processed
    // Headers
    .replace(/^# (.*$)/gm, '<h1>$1</h1>')
    .replace(/^## (.*$)/gm, '<h2>$1</h2>')
    .replace(/^### (.*$)/gm, '<h3>$1</h3>')
    .replace(/^#### (.*$)/gm, '<h4>$1</h4>')
    .replace(/^##### (.*$)/gm, '<h5>$1</h5>')
    .replace(/^###### (.*$)/gm, '<h6>$1</h6>')
    
    // Bold and Italic
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    
    // Lists
    .replace(/^- (.*$)/gm, '<ul><li>$1</li></ul>')
    .replace(/^\d+\. (.*$)/gm, '<ol><li>$1</li></ol>')
    .replace(/<\/ul>\s*<ul>/g, '')
    .replace(/<\/ol>\s*<ol>/g, '')
    
    // Code
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    
    // Links
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
    
    // Convert double line breaks to paragraph breaks
    .replace(/\n\n/g, '</p><p>');
  
  // Wrap in paragraph tags if not already wrapped
  if (!html.startsWith('<h') && !html.startsWith('<ul') && !html.startsWith('<ol') && !html.startsWith('<p>')) {
    html = `<p>${html}</p>`;
  }
  
  return html;
}

/**
 * Convert HTML content to Markdown
 */
function htmlToMarkdown(html) {
  if (!html) return '';
  
  // Simple conversion for common HTML elements
  return html
    // Remove wrapping paragraph tags
    .replace(/<p>([\s\S]*?)<\/p>/g, '$1\n\n')
    
    // Headings
    .replace(/<h1>([\s\S]*?)<\/h1>/g, '# $1\n\n')
    .replace(/<h2>([\s\S]*?)<\/h2>/g, '## $1\n\n')
    .replace(/<h3>([\s\S]*?)<\/h3>/g, '### $1\n\n')
    .replace(/<h4>([\s\S]*?)<\/h4>/g, '#### $1\n\n')
    .replace(/<h5>([\s\S]*?)<\/h5>/g, '##### $1\n\n')
    .replace(/<h6>([\s\S]*?)<\/h6>/g, '###### $1\n\n')
    
    // Bold and italic
    .replace(/<strong>([\s\S]*?)<\/strong>/g, '**$1**')
    .replace(/<b>([\s\S]*?)<\/b>/g, '**$1**')
    .replace(/<em>([\s\S]*?)<\/em>/g, '*$1*')
    .replace(/<i>([\s\S]*?)<\/i>/g, '*$1*')
    
    // Links
    .replace(/<a href="([^"]+)">([\s\S]*?)<\/a>/g, '[$2]($1)')
    
    // Lists
    .replace(/<ul>([\s\S]*?)<\/ul>/g, function(match, list) {
      return list.replace(/<li>([\s\S]*?)<\/li>/g, '- $1\n');
    })
    .replace(/<ol>([\s\S]*?)<\/ol>/g, function(match, list) {
      let counter = 1;
      return list.replace(/<li>([\s\S]*?)<\/li>/g, function(match, content) {
        return `${counter++}. ${content}\n`;
      });
    })
    
    // Code
    .replace(/<code>([\s\S]*?)<\/code>/g, '`$1`')
    
    // Line breaks
    .replace(/<br\s*\/?>/g, '  \n')
    
    // Clean up extra newlines
    .replace(/\n\n\n+/g, '\n\n')
    .trim();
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
  
  // Convert initial markdown to HTML
  const initialContent = value ? markdownToHtml(value) : '';
  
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
    ],
    content: initialContent,
    onUpdate: ({ editor }) => {
      if (!isInitialized) return;
      
      // When content changes, convert to markdown and call onChange
      try {
        const html = editor.getHTML();
        const markdown = htmlToMarkdown(html);
        setInternalContent(markdown);
        onChange(markdown);
      } catch (error) {
        console.error('Error converting to markdown:', error);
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
      const html = markdownToHtml(value || '');
      editor.commands.setContent(html);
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