import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { vocabularyLists, getWordsForList, getWordById, getAllWords } from '../../data/vocabulary';
import { wordCollections } from '../../data/vocabulary/words';
import VocabListEditor from './VocabListEditor';
import Toast from '../ui/Toast';
import { formatVocabListToJsCode, formatObjectToJsCode } from '../../utils/debug/codeFormatter';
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
    console.log('Selecting list:', listId); // Debug logging
    
    // Always reset showJsonExport when changing lists
    setShowJsonExport(false);
    
    // Reset the export contents when changing lists
    setWordsFileExport('');
    setListEntryExport('');
    
    setSelectedListId(listId);
    const list = vocabularyLists.find(list => list.id === listId);
    setSelectedList(list);
    setShowNewListForm(false);
    
    // Load words for the selected list and sort alphabetically
    if (list) {
      console.log('Found list:', list); // Debug logging
      
      const words = getWordsForList(listId);
      console.log('Original words from getWordsForList:', words); // Debug logging
      
      // Sort words alphabetically by Māori term
      const sortedWords = [...(words || [])].sort((a, b) => {
        return a.maori.localeCompare(b.maori);
      });
      
      console.log('Sorted words about to be set in state:', sortedWords); // Debug logging
      
      setWordsData(sortedWords);
      
      // Do NOT auto-generate export - force the user to click the button
      // This ensures they always get the right data and know what they're copying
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
    console.log('Generating export, current selectedList:', selectedList?.id); // Debug logging
    console.log('Generating export, current wordsData:', wordsData); // Debug logging
    
    // First, reset the export state to ensure we don't have stale data
    setWordsFileExport('');
    setListEntryExport('');
    
    // Clone the current state to ensure we're working with the latest data
    const currentWordsData = [...wordsData]; 
    console.log('Using cloned wordsData for export:', currentWordsData);
    
    if (!selectedList || !currentWordsData.length) {
      if (showWarnings) {
        setToast({
          show: true,
          message: 'No words to export. Please add words to the list first.',
          type: 'warning'
        });
      }
      // Make sure we're not showing exports if there's nothing to export
      setShowJsonExport(false);
      return;
    }

    // We'll preserve duplicates in the display but deduplicate for export
    // Create a map where we keep only the most recent definition of each ID
    const wordMap = {};
    
    // Keep only the last definition of each word ID
    // This way, if the user edits a duplicate, we export the edited version
    currentWordsData.forEach(word => {
      wordMap[word.id] = word;
    });
    
    // Convert the map to an array
    const uniqueWords = Object.values(wordMap);
    
    // Sort words alphabetically for the export
    const sortedWords = [...uniqueWords].sort((a, b) => {
      return a.maori.localeCompare(b.maori);
    });
    
    console.log('Sorted words for export:', sortedWords);

    // Format list data
    const listData = {
      id: selectedList.id,
      title: selectedList.title,
      description: selectedList.description,
      category: selectedList.category,
      wordIds: sortedWords.map(word => word.id)
    };

    // Format words data (excluding the id from the nested structure as it's handled separately)
    console.log('Starting words data export for sortedWords:', sortedWords); // Debug logging
    
    const wordsDataForExport = sortedWords.reduce((acc, word) => {
      // Extract the id but ensure all other properties are preserved
      const { id, ...wordWithoutId } = word;
      
      console.log(`Processing word ID: ${id}, with note: ${wordWithoutId.note}`); // Debug logging
      
      // Create a clean copy with all fields explicitly included to prevent missing fields
      const cleanWordData = {
        maori: wordWithoutId.maori || '',
        english: wordWithoutId.english || '',
        example: wordWithoutId.example || '',
        exampleTranslation: wordWithoutId.exampleTranslation || '',
        note: wordWithoutId.note || '',
        validated: wordWithoutId.validated || false
      };
      
      console.log(`Exported word data for ${id}:`, cleanWordData); // Debug logging
      
      acc[id] = cleanWordData;
      return acc;
    }, {});

    // Use the centralized formatter for the words export
    const wordsOutput = `/**
 * ${selectedList.title} vocabulary words
 * 
 * Each word has a unique ID prefixed with 'w-' to distinguish
 * from the older ID format and to avoid collisions.
 */
export default ${formatObjectToJsCode(wordsDataForExport)};`;

    // Set the words file export
    setWordsFileExport(wordsOutput);

    // Use the centralized formatter for the list entry export
    const listOutput = formatVocabListToJsCode(listData);

    // Remove the export default and comment from the list output for clean integration into vocabularyLists array
    const cleanListOutput = listOutput
      .replace(/\/\/ Vocabulary List: .*\n/, '')
      .replace(/export default /, '')
      .replace(/;$/, '');

    // Set the list entry export
    setListEntryExport(cleanListOutput);
    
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
    
    // Set showJsonExport to false to force user to regenerate the export
    setShowJsonExport(false);
    
    setToast({
      show: true,
      message: 'Word added. Click "Generate Code" to update the export.',
      type: 'success'
    });
  };

  // Update an existing word
  const handleUpdateWord = (updatedWord) => {
    console.log('Updating word:', updatedWord); // Debug logging
    
    const updatedWords = wordsData.map(word => 
      word.id === updatedWord.id ? updatedWord : word
    );
    // Re-sort the list in case the Māori term changed
    const sortedWords = [...updatedWords].sort((a, b) => 
      a.maori.localeCompare(b.maori)
    );
    
    // Debug logging to check if the note is still present before setting state
    const updatedWordInSorted = sortedWords.find(w => w.id === updatedWord.id);
    console.log('Word after sorting:', updatedWordInSorted);
    
    setWordsData(sortedWords);
    
    // Set showJsonExport to false to force user to regenerate the export
    // This ensures they always get the latest data
    setShowJsonExport(false);
    
    setToast({
      show: true,
      message: 'Word updated. Click "Generate Code" to update the export.',
      type: 'info'
    });
  };

  // Delete a word
  const handleDeleteWord = (wordId) => {
    const updatedWords = wordsData.filter(word => word.id !== wordId);
    // Keep the list sorted
    const sortedWords = [...updatedWords].sort((a, b) => 
      a.maori.localeCompare(b.maori)
    );
    setWordsData(sortedWords);
    
    // Set showJsonExport to false to force user to regenerate the export
    setShowJsonExport(false);
    
    setToast({
      show: true,
      message: 'Word deleted. Click "Generate Code" to update the export.',
      type: 'info'
    });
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
                  // Always generate a fresh export
                  generateJsonExport(true);
                  
                  // After export is generated, copy if button was in copy mode
                  if (showJsonExport && wordsFileExport) {
                    setTimeout(() => {
                      copyToClipboard(wordsFileExport, 'Words file code copied to clipboard!');
                    }, 50);
                  }
                }}
                className="export-btn"
              >
                {showJsonExport && wordsFileExport ? 'Copy Words File' : 'Generate Code'}
              </button>
              <button 
                onClick={() => {
                  // Always generate a fresh export
                  generateJsonExport(true);
                  
                  // After export is generated, copy if button was in copy mode
                  if (showJsonExport && listEntryExport) {
                    setTimeout(() => {
                      copyToClipboard(listEntryExport, 'List entry code copied to clipboard!');
                    }, 50);
                  }
                }}
                className="export-btn"
              >
                {showJsonExport && listEntryExport ? 'Copy List Entry' : 'Generate Code'}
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