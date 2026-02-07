import React from 'react';

/**
 * Toolbar component for the rich text editor
 * 
 * @param {Object} props - Component props
 * @param {Object} props.editor - TipTap editor instance
 * @param {Function} props.toggleMarkdownMode - Function to toggle markdown mode
 * @param {boolean} props.markdownMode - Current markdown mode state
 * @param {Function} props.onInsertReference - Function to open the insert reference modal
 * @returns {JSX.Element} Toolbar component with formatting buttons
 */
const Toolbar = ({ editor, toggleMarkdownMode, markdownMode, onInsertReference }) => {
  if (!editor) {
    return null;
  }

  // Helper function to create menu button
  const MenuButton = ({ icon, label, action, isActive = null }) => (
    <button
      type="button"
      onMouseDown={(e) => e.preventDefault()}
      onClick={action}
      className={`menu-button ${isActive ? 'is-active' : ''}`}
      title={label}
    >
      {icon}
    </button>
  );

  return (
    <div className="editor-toolbar">
      <div className="toolbar-group">
        <MenuButton
          icon="H1"
          label="Heading 1"
          action={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          isActive={editor.isActive('heading', { level: 1 })}
        />
        <MenuButton
          icon="H2"
          label="Heading 2"
          action={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          isActive={editor.isActive('heading', { level: 2 })}
        />
        <MenuButton
          icon="H3"
          label="Heading 3"
          action={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          isActive={editor.isActive('heading', { level: 3 })}
        />
      </div>

      <div className="toolbar-group">
        <MenuButton
          icon="B"
          label="Bold"
          action={() => editor.chain().focus().toggleBold().run()}
          isActive={editor.isActive('bold')}
        />
        <MenuButton
          icon="I"
          label="Italic"
          action={() => editor.chain().focus().toggleItalic().run()}
          isActive={editor.isActive('italic')}
        />
        <MenuButton
          icon="<>"
          label="Code"
          action={() => editor.chain().focus().toggleCode().run()}
          isActive={editor.isActive('code')}
        />
      </div>

      <div className="toolbar-group">
        <MenuButton
          icon="•"
          label="Bullet List"
          action={() => editor.chain().focus().toggleBulletList().run()}
          isActive={editor.isActive('bulletList')}
        />
        <MenuButton
          icon="1."
          label="Ordered List"
          action={() => editor.chain().focus().toggleOrderedList().run()}
          isActive={editor.isActive('orderedList')}
        />
      </div>

      <div className="toolbar-group">
        <MenuButton
          icon='"'
          label="Blockquote"
          action={() => editor.chain().focus().toggleBlockquote().run()}
          isActive={editor.isActive('blockquote')}
        />
        <MenuButton
          icon="{ }"
          label="Code Block"
          action={() => editor.chain().focus().toggleCodeBlock().run()}
          isActive={editor.isActive('codeBlock')}
        />
        <MenuButton
          icon="—"
          label="Horizontal Rule"
          action={() => editor.chain().focus().setHorizontalRule().run()}
        />
      </div>

      <div className="toolbar-group">
        <MenuButton
          icon="🔗"
          label="Link"
          action={() => {
            const url = window.prompt('URL:');
            if (url) {
              editor.chain().focus().setLink({ href: url }).run();
            } else if (editor.isActive('link')) {
              editor.chain().focus().unsetLink().run();
            }
          }}
          isActive={editor.isActive('link')}
        />
        <MenuButton
          icon="⊞"
          label="Table"
          action={() => {
            // Simple 3x3 table
            editor.chain().focus().insertTable({ rows: 3, cols: 3 }).run();
          }}
        />
      </div>

      <div className="toolbar-group">
        <MenuButton
          icon="📚"
          label="Insert Reference"
          action={onInsertReference}
        />
      </div>
      
      <div className="toolbar-group mode-toggle-group">
        <button 
          type="button"
          onClick={toggleMarkdownMode} 
          className={`mode-toggle-btn ${markdownMode ? 'active' : ''}`}
          title={markdownMode ? 'Switch to rich text editor' : 'Switch to markdown editor'}
        >
          View as Markdown
        </button>
      </div>
    </div>
  );
};

export default Toolbar;