import TextElementEditor from './TextElementEditor';
import ExampleElementEditor from './ExampleElementEditor';
import NoteElementEditor from './NoteElementEditor';
import ExplanationElementEditor from './ExplanationElementEditor';
import InteractiveSentenceElementEditor from './InteractiveSentenceElementEditor';
import ResearchElementEditor from './ResearchElementEditor';
import './ElementEditor.css';

/**
 * ElementEditor - Component for editing different types of elements in grammar terms
 * 
 * @param {Object} props
 * @param {Object} props.element - The element being edited
 * @param {number} props.index - Index of this element in the parent array
 * @param {Function} props.onUpdate - Callback for when element is updated
 * @param {Function} props.onRemove - Callback for when element should be removed
 * @param {Function|null} props.onMoveUp - Callback for moving element up (null if can't move up)
 * @param {Function|null} props.onMoveDown - Callback for moving element down (null if can't move down)
 * @returns {JSX.Element} - Rendered element editor
 */
const ElementEditor = ({ element, index, onUpdate, onRemove, onMoveUp, onMoveDown }) => {
  // Update element with new values
  const handleElementChange = (updatedElement) => {
    onUpdate(index, updatedElement);
  };
  
  // Change the element type
  const handleTypeChange = (newType) => {
    // Basic shape for different element types
    const typeTemplates = {
      text: { type: 'text', content: element.content || '' },
      explanation: { type: 'explanation', content: element.content || '', title: '' },
      note: { type: 'note', content: element.content || '' },
      example: { 
        type: 'example', 
        maori: element.maori || element.sentence || '',
        english: element.english || element.translation || '',
        explanation: element.explanation || ''
      },
      'interactive-sentence': {
        type: 'interactive-sentence',
        parts: element.parts || [],
        translations: element.translations || {}
      },
      research: { type: 'research', content: element.content || '' },
      stub: { type: 'stub', content: element.content || 'This section is under construction.' }
    };
    
    // Create new element with the new type template but preserve any shared content
    const newElement = typeTemplates[newType];
    onUpdate(index, newElement);
  };
  
  // Render the appropriate editor based on element type
  const renderElementEditor = () => {
    switch (element.type) {
      case 'text':
        return (
          <TextElementEditor 
            element={element} 
            onChange={handleElementChange} 
          />
        );
      case 'stub':
        return (
          <TextElementEditor 
            element={element}
            onChange={handleElementChange}
          />
        );
      case 'example':
        return (
          <ExampleElementEditor 
            element={element} 
            onChange={handleElementChange} 
          />
        );
      case 'note':
        return (
          <NoteElementEditor 
            element={element} 
            onChange={handleElementChange} 
          />
        );
      case 'explanation':
        return (
          <ExplanationElementEditor 
            element={element} 
            onChange={handleElementChange} 
          />
        );
      case 'interactive-sentence':
        return (
          <InteractiveSentenceElementEditor 
            element={element} 
            onChange={handleElementChange} 
          />
        );
      case 'research':
        return (
          <ResearchElementEditor 
            element={element}
            onChange={handleElementChange}
          />
        );
      default:
        return (
          <div className="error-message">
            Unknown element type: {element.type}
          </div>
        );
    }
  };
  
  return (
    <div className="element-editor">
      <div className="element-header">
        <div className="element-type">
          <label>Element Type:</label>
          <select 
            value={element.type} 
            onChange={(e) => handleTypeChange(e.target.value)}
          >
            <option value="text">Text</option>
            <option value="stub">Stub</option>
            <option value="explanation">Explanation</option>
            <option value="example">Example</option>
            <option value="note">Note</option>
            <option value="research">Research Note</option>
            <option value="interactive-sentence">Interactive Sentence</option>
          </select>
        </div>
        
        <div className="element-actions">
          {onMoveUp && (
            <button 
              onClick={onMoveUp}
              className="move-btn"
              disabled={!onMoveUp}
            >
              ↑
            </button>
          )}
          
          {onMoveDown && (
            <button 
              onClick={onMoveDown}
              className="move-btn"
              disabled={!onMoveDown}
            >
              ↓
            </button>
          )}
          
          <button 
            onClick={() => onRemove(index)}
            className="delete-btn"
          >
            Delete
          </button>
        </div>
      </div>
      
      <div className="element-content">
        {renderElementEditor()}
      </div>
    </div>
  );
};

export default ElementEditor;