import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { vocabularyLists, getWordsForList, getWordById, getAllWords } from '../../data/vocabulary';
import { wordCollections } from '../../data/vocabulary/words';
import VocabListEditor from './VocabListEditor';
import Toast from '../ui/Toast';
import './VocabDebugPage.css';

const VocabDebugPage = () => {
  const navigate = useNavigate();
  const [selectedListId, setSelectedListId] = useState(null);
  const [selectedList, setSelectedList] = useState(null);
  const [wordsData, setWordsData] = useState([]);
  const [showJsonExport, setShowJsonExport] = useState(false);
  const [wordsFileExport, setWordsFileExport] = useState('');
  const [listEntryExport, setListEntryExport] = useState('');
  const [duplicateWordIds, setDuplicateWordIds] = useState([]);
  const [wordSources, setWordSources] = useState({});
  const [toast, setToast] = useState({ show: false, message: '', type: 'info' });
  const [showNewListForm, setShowNewListForm] = useState(false);
  const [newList, setNewList] = useState({
    id: '',
    title: '',
    description: '',
    category: 'thematic',
    wordIds: []
  });

  // Function to detect words defined in multiple word files (actual duplicates)
  const findDuplicateWords = () => {
    // Create a map to track which word IDs appear in which files
    const wordFileMap = {};
    
    // Process each word collection from the imported wordCollections array
    wordCollections.forEach(({ name, words }) => {
      // Record each word's source
      Object.keys(words).forEach(wordId => {
        if (!wordFileMap[wordId]) {
          wordFileMap[wordId] = [];
        }
        wordFileMap[wordId].push(`Defined in: ${name}`);
      });
    });
    
    // Find words that are defined in more than one file (actual duplicates)
    const duplicates = Object.keys(wordFileMap).filter(id => 
      wordFileMap[id].length > 1
    );
    
    setDuplicateWordIds(duplicates);
    setWordSources(wordFileMap);
  };
  
  // Run the duplicate check when component mounts
  useEffect(() => {
    findDuplicateWords();
  }, []);

  // Handle list selection
  const handleListSelect = (listId) => {
    setSelectedListId(listId);
    const list = vocabularyLists.find(list => list.id === listId);
    setSelectedList(list);
    setShowNewListForm(false);
    
    // Load words for the selected list and sort alphabetically
    if (list) {
      const words = getWordsForList(listId);
      // Sort words alphabetically by Māori term
      const sortedWords = [...(words || [])].sort((a, b) => {
        return a.maori.localeCompare(b.maori);
      });
      setWordsData(sortedWords);
      setShowJsonExport(false);
      
      // Auto-generate export data if there are words in the list
      if (sortedWords && sortedWords.length > 0) {
        // Use a timeout to ensure state is updated before generating export
        setTimeout(() => {
          // Generate the export without showing warnings for empty lists
          generateJsonExport(false);
        }, 100);
      }
    }
  };
  
  // Toggle the new list form
  const toggleNewListForm = () => {
    setShowNewListForm(!showNewListForm);
    if (!showNewListForm) {
      // Reset the form when opening
      setNewList({
        id: `vocab-new-${Date.now()}`,
        title: '',
        description: '',
        category: 'thematic',
        wordIds: []
      });
    }
    // Clear any selected list
    setSelectedListId(null);
    setSelectedList(null);
    setWordsData([]);
  };
  
  // Handle changes to the new list form
  const handleNewListChange = (field, value) => {
    setNewList(prev => ({
      ...prev,
      [field]: value
    }));
  };
  
  // Create a new list
  const handleCreateList = () => {
    // Basic validation
    if (!newList.id || !newList.title) {
      setToast({
        show: true,
        message: 'List ID and title are required',
        type: 'warning'
      });
      return;
    }
    
    // Create a new empty list
    const createdList = {
      ...newList,
      wordIds: [] // Start with empty word list
    };
    
    // Set the new list as selected
    setSelectedListId(createdList.id);
    setSelectedList(createdList);
    setWordsData([]);
    setShowNewListForm(false);
    
    // Generate the export code for the empty list
    setTimeout(() => {
      generateJsonExport(false);
    }, 100);
    
    setToast({
      show: true,
      message: 'New vocabulary list created. Add words to the list and copy the export code when finished.',
      type: 'success'
    });
  };

  // Generate code export for the current list and words
  const generateJsonExport = (showWarnings = true) => {
    if (!selectedList || !wordsData.length) {
      if (showWarnings) {
        setToast({
          show: true,
          message: 'No words to export. Please add words to the list first.',
          type: 'warning'
        });
      }
      return;
    }

    // We'll preserve duplicates in the display but deduplicate for export
    // Create a map where we keep only the most recent definition of each ID
    const wordMap = {};
    
    // Keep only the last definition of each word ID
    // This way, if the user edits a duplicate, we export the edited version
    wordsData.forEach(word => {
      wordMap[word.id] = word;
    });
    
    // Convert the map to an array
    const uniqueWords = Object.values(wordMap);
    
    // Sort words alphabetically for the export
    const sortedWords = [...uniqueWords].sort((a, b) => {
      return a.maori.localeCompare(b.maori);
    });

    // Format list data
    const listData = {
      id: selectedList.id,
      title: selectedList.title,
      description: selectedList.description,
      category: selectedList.category,
      wordIds: sortedWords.map(word => word.id)
    };

    // Format words data (excluding the id from the nested structure as it's handled separately)
    const wordsDataForExport = sortedWords.reduce((acc, word) => {
      // Preserve the validated property in the export
      const { id, ...wordWithoutId } = word;
      
      // Create a clean copy without any quote processing flags
      // (we'll handle the quote formatting differently)
      const cleanWordData = { ...wordWithoutId };
      
      acc[id] = cleanWordData;
      return acc;
    }, {});

    // We're now using direct string construction instead of converting from JSON
    
    // Helper function to properly format a string value with appropriate quotes
    const formatStringValue = (value) => {
      if (!value) return "''";
      
      // Check if the string contains any special characters that require backticks
      const needsBackticks = value.includes("'") || value.includes('\n') || value.includes('"');
      
      if (needsBackticks) {
        // Use backticks for strings with special characters
        // No need for escaping with backticks - they handle apostrophes and newlines naturally
        return `\`${value}\``;
      } else {
        // Use single quotes for simple strings
        return `'${value}'`;
      }
    };
    
    // 1. Words file export - direct string construction without regex
    let wordsFileContent = '{\n';
    
    // Add each word entry with proper formatting
    Object.entries(wordsDataForExport).sort().forEach(([wordId, wordData], index, array) => {
      const { maori, english, example, exampleTranslation, note, validated } = wordData;
      
      // Start the word entry with the ID
      wordsFileContent += `  '${wordId}': {\n`;
      
      // Add each field with appropriate quote formatting
      wordsFileContent += `    maori: ${formatStringValue(maori)}`;      
      wordsFileContent += `,\n    english: ${formatStringValue(english)}`;
      
      if (example !== undefined) {
        wordsFileContent += `,\n    example: ${formatStringValue(example)}`;
      }
      
      if (exampleTranslation !== undefined) {
        wordsFileContent += `,\n    exampleTranslation: ${formatStringValue(exampleTranslation)}`;
      }
      
      if (note !== undefined) {
        wordsFileContent += `,\n    note: ${formatStringValue(note)}`;
      }
      
      if (validated !== undefined) {
        wordsFileContent += `,\n    validated: ${validated}`;
      }
      
      // Close the word entry
      wordsFileContent += '\n  }';
      
      // Add comma if not the last entry
      if (index < array.length - 1) {
        wordsFileContent += ',';
      }
      
      wordsFileContent += '\n';
    });
    
    wordsFileContent += '}';
    
    // No need for regex replacements - our formatStringValue handles the quoting correctly
    
    // Words file export with proper header comments
    const wordsOutput = `/**
 * ${selectedList.title} vocabulary words
 * 
 * Each word has a unique ID prefixed with 'w-' to distinguish
 * from the older ID format and to avoid collisions.
 */
export default ${wordsFileContent};`;

    // Set the words file export
    setWordsFileExport(wordsOutput);

    // 2. List entry export (with proper quotes around ID fields)
    // Make sure list wordIds are also deduplicated - use sortedWords which is already deduped
    const uniqueWordIds = sortedWords.map(word => word.id);
    
    // Build the list entry output using our formatStringValue helper
    const listOutput = `{
  id: ${formatStringValue(listData.id)},
  title: ${formatStringValue(listData.title)},
  description: ${formatStringValue(listData.description)},
  category: ${formatStringValue(listData.category)},
  wordIds: [
    ${uniqueWordIds.map(id => `'${id}'`).join(',\n    ')}
  ]
}`;

    // Set the list entry export
    setListEntryExport(listOutput);
    
    // Show the export section
    setShowJsonExport(true);
  };

  // Copy text to clipboard with feedback
  const copyToClipboard = (text, successMessage) => {
    navigator.clipboard.writeText(text)
      .then(() => {
        setToast({
          show: true,
          message: successMessage,
          type: 'success'
        });
      })
      .catch(err => {
        setToast({
          show: true,
          message: 'Failed to copy to clipboard: ' + err.message,
          type: 'error'
        });
      });
  };

  // Add a new word to the current list
  const handleAddWord = (newWord) => {
    // Generate an ID for the new word - typically prefixed with 'w-'
    const baseId = 'w-' + newWord.maori.toLowerCase().replace(/[^a-z0-9]/g, '-');
    let newId = baseId;
    
    // Check if the ID already exists and append a number if needed
    let counter = 1;
    while (getWordById(newId)) {
      newId = `${baseId}-${counter}`;
      counter++;
    }
    
    // Add the new word with its ID (don't add a special note about the ID)
    const wordWithId = { 
      id: newId, 
      ...newWord
    };
    
    // Add the word and sort the list alphabetically
    const updatedWords = [...wordsData, wordWithId].sort((a, b) => 
      a.maori.localeCompare(b.maori)
    );
    
    setWordsData(updatedWords);
    
    // Auto-generate export after adding a new word (without showing warnings)
    setTimeout(() => {
      generateJsonExport(false);
    }, 100);
  };

  // Update an existing word
  const handleUpdateWord = (updatedWord) => {
    const updatedWords = wordsData.map(word => 
      word.id === updatedWord.id ? updatedWord : word
    );
    // Re-sort the list in case the Māori term changed
    const sortedWords = [...updatedWords].sort((a, b) => 
      a.maori.localeCompare(b.maori)
    );
    setWordsData(sortedWords);
    
    // Auto-generate export after updating a word (without showing warnings)
    setTimeout(() => {
      generateJsonExport(false);
    }, 100);
  };

  // Delete a word
  const handleDeleteWord = (wordId) => {
    const updatedWords = wordsData.filter(word => word.id !== wordId);
    // Keep the list sorted
    const sortedWords = [...updatedWords].sort((a, b) => 
      a.maori.localeCompare(b.maori)
    );
    setWordsData(sortedWords);
    
    // Auto-generate export after deleting a word (without showing warnings)
    setTimeout(() => {
      generateJsonExport(false);
    }, 100);
  };

  return (
    <div className="vocab-debug-page">
      {toast.show && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast({ ...toast, show: false })}
        />
      )}
      <div className="vocab-debug-header">
        <h2 className="page-title">Vocabulary Debug Tool</h2>
        <button 
          className="back-to-dashboard"
          onClick={() => navigate('/debug')}
        >
          Back to Debug Dashboard
        </button>
      </div>
      
      <div className="debug-warning">
        <p><strong>Note:</strong> This tool is for development purposes only. Changes made here 
        will not be saved to the application. You must copy the exported code and manually update 
        the appropriate files in the codebase.</p>
      </div>
      
      <div className="vocab-lists-selector">
        <div className="selector-header">
          <h3>Select a Vocabulary List</h3>
          <button 
            className="create-list-btn"
            onClick={toggleNewListForm}
          >
            {showNewListForm ? 'Cancel' : 'Create New List'}
          </button>
        </div>
        
        {showNewListForm ? (
          <div className="new-list-form">
            <h4>Create New Vocabulary List</h4>
            <div className="form-group">
              <label>List ID</label>
              <input
                type="text"
                value={newList.id}
                onChange={(e) => handleNewListChange('id', e.target.value)}
                placeholder="vocab-new-list"
              />
              <div className="field-help">Unique identifier for this list (no spaces)</div>
            </div>
            <div className="form-group">
              <label>Title</label>
              <input
                type="text"
                value={newList.title}
                onChange={(e) => handleNewListChange('title', e.target.value)}
                placeholder="List Title"
              />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea
                value={newList.description}
                onChange={(e) => handleNewListChange('description', e.target.value)}
                placeholder="Brief description of this vocabulary list"
                rows={3}
              />
            </div>
            <div className="form-group">
              <label>Category</label>
              <select
                value={newList.category}
                onChange={(e) => handleNewListChange('category', e.target.value)}
              >
                <option value="core">Core Vocabulary</option>
                <option value="thematic">Thematic</option>
                <option value="comprehensive">Comprehensive</option>
                <option value="grammar">Grammar-specific</option>
              </select>
            </div>
            <button
              onClick={handleCreateList}
              className="create-btn"
            >
              Create List
            </button>
          </div>
        ) : (
          <div className="lists-grid">
            {vocabularyLists.map(list => (
              <div 
                key={list.id} 
                className={`list-item ${selectedListId === list.id ? 'selected' : ''}`}
                onClick={() => handleListSelect(list.id)}
              >
                <h4>{list.title}</h4>
                <p>{list.wordIds.length} words</p>
                <span className="category-tag">{list.category}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      
      {selectedList && (
        <>
          <div className="selected-list-actions">
            <h3>Editing: {selectedList.title}</h3>
            <div className="export-buttons-container">
              <button 
                onClick={() => {
                  // Always regenerate exports before copying to ensure freshness
                  generateJsonExport(true);
                  setTimeout(() => {
                    // Only copy if we have export data
                    if (wordsFileExport) {
                      copyToClipboard(wordsFileExport, 'Words file code copied to clipboard!');
                    }
                  }, 100);
                }}
                className="export-btn"
              >
                Copy Words File
              </button>
              <button 
                onClick={() => {
                  // Always regenerate exports before copying to ensure freshness
                  generateJsonExport(true);
                  setTimeout(() => {
                    // Only copy if we have export data
                    if (listEntryExport) {
                      copyToClipboard(listEntryExport, 'List entry code copied to clipboard!');
                    }
                  }, 100);
                }}
                className="export-btn"
              >
                Copy List Entry
              </button>
            </div>
          </div>
          
          <VocabListEditor 
            words={wordsData}
            onAddWord={handleAddWord}
            onUpdateWord={handleUpdateWord}
            onDeleteWord={handleDeleteWord}
            duplicateWordIds={duplicateWordIds}
            wordSources={wordSources}
          />
          
          {/* Hidden export content for clipboard operations - not visible to users */}
          {showJsonExport && (
            <div className="hidden-export-content" style={{ display: 'none' }}>
              <textarea 
                id="wordsFileExportArea"
                value={wordsFileExport}
                readOnly
              />
              <textarea 
                id="listEntryExportArea"
                value={listEntryExport}
                readOnly
              />
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default VocabDebugPage;