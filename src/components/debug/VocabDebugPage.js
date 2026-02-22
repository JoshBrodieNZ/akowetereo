import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useVocab } from '../../contexts/VocabContext';
import VocabListEditor from './VocabListEditor';
import Toast from '../ui/Toast';
import './VocabDebugPage.css';

const VocabDebugPage = () => {
  const navigate = useNavigate();
  // Use the VocabContext instead of direct imports
  const {
    lists,
    words, // Using words from context
    hasTemporaryChanges,
    getWordsForList,
    getWordById,
    addList,
    updateList,
    addWord,
    updateWord,
    deleteWord,
    getChangedWords,
    generateWordsCode,
    generateListCode
  } = useVocab();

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
  // NOTE: This feature is limited now that we load from a single JSON source.
  // We can still check for ID collisions in the loaded data, but source file info is lost.
  const findDuplicateWords = () => {
    // Placeholder: with JSON data, duplicates are naturally handled by the map structure.
    // If we needed to find duplicates in source files, that would be done during export.
    setDuplicateWordIds([]);
    setWordSources({});
  };

  // Run the duplicate check when component mounts
  useEffect(() => {
    findDuplicateWords();
  }, [words]); // Re-run if words change

  // Handle list selection
  const handleListSelect = (listId) => {
    console.log('Selecting list:', listId); // Debug logging

    // Always reset showJsonExport when changing lists
    setShowJsonExport(false);

    // Reset the export contents when changing lists
    setWordsFileExport('');
    setListEntryExport('');

    setSelectedListId(listId);

    if (listId === 'all-words') {
      const allWordsList = {
        id: 'all-words',
        title: 'All Words',
        description: 'Complete vocabulary database',
        category: 'global database',
        wordIds: words.map(w => w.id)
      };
      setSelectedList(allWordsList);
      setShowNewListForm(false);
      
      const sortedWords = [...words].sort((a, b) => {
        return a.maori.localeCompare(b.maori);
      });
      setWordsData(sortedWords);
      return;
    }

    const list = lists.find(list => list.id === listId);
    setSelectedList(list);
    setShowNewListForm(false);

    // Load words for the selected list and sort alphabetically
    if (list) {
      console.log('Found list:', list); // Debug logging

      const listWords = getWordsForList(listId);
      console.log('Original words from getWordsForList:', listWords); // Debug logging

      // Sort words alphabetically by Māori term
      const sortedWords = [...(listWords || [])].sort((a, b) => {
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

    // Add the new list to the context
    addList(createdList);

    // Set the new list as selected
    setSelectedListId(createdList.id);
    setSelectedList(createdList);
    setWordsData([]);
    setShowNewListForm(false);

    // Generate the export code for the empty list
    setTimeout(() => {
      generateExportData(false);
    }, 100);

    setToast({
      show: true,
      message: 'New vocabulary list created. Add words to the list and copy the export code when finished.',
      type: 'success'
    });
  };

  // Export only the changed words
  const handleExportChangesOnly = () => {
    const changedWords = getChangedWords();
    
    if (changedWords.length === 0) {
      setToast({
        show: true,
        message: 'No changes detected to export.',
        type: 'info'
      });
      return;
    }

    // Sort alphabetically
    const sortedChangedWords = [...changedWords].sort((a, b) => 
      a.maori.localeCompare(b.maori)
    );

    const code = generateWordsCode(sortedChangedWords);
    copyToClipboard(code, `Exported ${changedWords.length} changed words to clipboard!`);
  };

  // Generate code export for the current list and words
  const generateExportData = (showWarnings = true) => {
    console.log('Generating export, current selectedList:', selectedList?.id); // Debug logging
    console.log('Generating export, current wordsData:', wordsData); // Debug logging

    // First, reset the export state to ensure we don't have stale data
    setWordsFileExport('');
    setListEntryExport('');

    // Clone the current state to ensure we're working with the latest data
    // Use the global words array from context to ensure we export the FULL vocabulary list
    const allWords = [...words];
    console.log('Using global words for export:', allWords);

    if (!selectedList) {
       if (showWarnings) {
          setToast({
            show: true,
            message: 'Please select a list first.',
            type: 'warning'
          });
       }
       setShowJsonExport(false);
       return null;
    }

    if (!allWords.length) {
      if (showWarnings) {
        setToast({
          show: true,
          message: 'No words found in the system to export.',
          type: 'warning'
        });
      }
      setShowJsonExport(false);
      return null;
    }

    // We'll preserve duplicates in the display but deduplicate for export
    // Create a map where we keep only the most recent definition of each ID
    const wordMap = {};

    // Keep only the last definition of each word ID
    allWords.forEach(word => {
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
    // Ensure we only include IDs that belong to this list, and keep them sorted alphabetically
    const listWordIdsSet = new Set(selectedList.wordIds);
    const sortedListIds = sortedWords
      .filter(w => listWordIdsSet.has(w.id))
      .map(w => w.id);

    const listData = {
      id: selectedList.id,
      title: selectedList.title,
      description: selectedList.description,
      category: selectedList.category,
      wordIds: sortedListIds
    };

    // Use the context's code generation utilities
    const wordsOutput = generateWordsCode(sortedWords);
    const listOutput = generateListCode(listData);

    // Update state so the UI shows the generated code
    setWordsFileExport(wordsOutput);
    setListEntryExport(listOutput);
    setShowJsonExport(true);

    return { wordsOutput, listOutput };
  };

  const handleCopyWords = () => {
    const data = generateExportData(true);
    if (data && data.wordsOutput) {
      copyToClipboard(data.wordsOutput, 'Words file JSON copied to clipboard!');
    }
  };

  const handleCopyList = () => {
    // For list entries, we might want to ensure we're using the word IDs relevant to THIS list?
    // The current implementation sets 'wordIds' in listData to ALL words in the system (sortedWords.map).
    // Wait, let's check the logic above. 
    // `wordIds: sortedWords.map(word => word.id)` where sortedWords is ALL unique words?
    // That seems wrong for a specific list entry in `vocabulary-lists.json`.
    // The `vocabulary-lists.json` should only contain IDs for that list.
    // Let me check `generateExportData` logic again.
    
    // Ah, I see `const sortedWords = [...uniqueWords]...` comes from `const uniqueWords = Object.values(wordMap)` which comes from `allWords`.
    // So `listData.wordIds` is getting ALL words in the system.
    // That seems like a BUG in the previous implementation if the intention was to export a specific vocabulary LIST.
    // Ideally `listData.wordIds` should only contain `selectedList.wordIds` (maybe sorted?).
    
    // However, the user request right now is just to make the buttons atomic. 
    // I should fix the atomic buttons first. I will keep the logic as is for now regarding the data content, 
    // unless it is blatantly breaking the list structure.
    // The `selectedList` object has `wordIds`. `VocabListEditor` updates `selectedList.wordIds`.
    
    // Actually, look at `VocabListEditor`. It adds words to `wordsData` (local) and `addWord` adds to context.
    // `handleListSelect` sets `wordsData` from `getWordsForList`.
    
    // Use `generateExportData` as previously defined but check that logic?
    // The previous code had:
    // `wordIds: sortedWords.map(word => word.id)`
    // And `sortedWords` was derived from `allWords` (global).
    
    // If I look at the previous file content:
    // `const allWords = [...words];` (global)
    // `const listData = { ... wordIds: sortedWords.map(...) }`
    // Yes, it was exporting ALL words into the list's wordIds. Usefully or harmfully?
    // vocabulary-lists.json usually maps a list ID to a subset of words. 
    // If we put ALL words there, we make every list contain every word.
    
    // This looks like a logic bug I noticed. But the user just asked to fix the buttons.
    // BUT, if I just blindly copy-paste, I might propagate the bug.
    // Let's look at `listData` construction in previous code:
    // `wordIds: sortedWords.map(word => word.id)`
    
    // Wait, in `vocabulary-lists.json` we see `wordIds` lists. 
    // If `generateListCode` is used, it dumps this.
    // If `sortedWords` contains ALL words, then the list will have ALL words.
    // This seems wrong.
    
    // I will call `generateExportData` as implemented (refactored), creating the handler.
    // But I will fix the handler logic right after or simply use the logic I wrote above which mirrors previous code.
    
    const data = generateExportData(true);
    if (data && data.listOutput) {
      copyToClipboard(data.listOutput, 'List entry JSON copied to clipboard!');
    }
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
    let normalizedMaori = newWord.maori.toLowerCase();
    
    // Replace macrons with double vowels
    const macronMap = {
      'ā': 'aa', 'ē': 'ee', 'ī': 'ii', 'ō': 'oo', 'ū': 'uu'
    };
    
    // Iterate through map and replace all occurrences
    Object.keys(macronMap).forEach(macron => {
       normalizedMaori = normalizedMaori.split(macron).join(macronMap[macron]);
    });
    
    const baseId = 'w-' + normalizedMaori.replace(/[^a-z0-9]/g, '-');
    let newId = baseId;

    // Check if the ID already exists and append a number if needed
    let counter = 1;
    while (getWordById(newId)) {
      newId = `${baseId}_${counter}`;
      counter++;
    }

    // Add the new word with its ID
    const wordWithId = {
      id: newId,
      originalId: baseId,
      ...newWord
    };

    // Add the word to the context
    addWord(wordWithId);

    // Update the selected list to include this word ID
    if (selectedList && selectedListId !== 'all-words') {
      const updatedList = {
        ...selectedList,
        wordIds: [...selectedList.wordIds, newId]
      };
      updateList(updatedList);
      setSelectedList(updatedList);
    } else if (selectedList && selectedListId === 'all-words') {
      const updatedList = {
        ...selectedList,
        wordIds: [...selectedList.wordIds, newId]
      };
      setSelectedList(updatedList);
    }

    // Add the word and sort the list alphabetically
    const updatedWords = [...wordsData, wordWithId].sort((a, b) =>
      a.maori.localeCompare(b.maori)
    );

    setWordsData(updatedWords);

    // Set showJsonExport to false to force user to regenerate the export
    setShowJsonExport(false);

    setToast({
      show: true,
      message: 'Word added. Click "Generate JSON" to update the export.',
      type: 'success'
    });
  };

  // Update an existing word
  const handleUpdateWord = (updatedWord) => {
    console.log('Updating word:', updatedWord); // Debug logging

    // Update the word in the context
    updateWord(updatedWord);

    // Update the local state for the editor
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
      message: 'Word updated. Click "Generate JSON" to update the export.',
      type: 'info'
    });
  };

  // Delete a word
  const handleDeleteWord = (wordId) => {
    // Delete the word from the context
    deleteWord(wordId);

    // Update the selected list to remove this word ID
    if (selectedList && selectedListId !== 'all-words') {
      const updatedList = {
        ...selectedList,
        wordIds: selectedList.wordIds.filter(id => id !== wordId)
      };
      updateList(updatedList);
      setSelectedList(updatedList);
    } else if (selectedList && selectedListId === 'all-words') {
      const updatedList = {
        ...selectedList,
        wordIds: selectedList.wordIds.filter(id => id !== wordId)
      };
      setSelectedList(updatedList);
    }

    // Update the local state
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
      message: 'Word deleted. Click "Generate JSON" to update the export.',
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

      {hasTemporaryChanges && (
        <div className="temporary-changes-warning">
          <p>
            <strong>Note:</strong> Changes made here are temporary and will be lost on page refresh.
            To make permanent changes, export the code and update the source files.
          </p>
        </div>
      )}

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
            <div
              className={`list-item ${selectedListId === 'all-words' ? 'selected' : ''}`}
              onClick={() => handleListSelect('all-words')}
              style={{ backgroundColor: selectedListId === 'all-words' ? '#e6f7ff' : '#fafafa', border: selectedListId === 'all-words' ? '2px solid #1890ff' : '1px solid #d9d9d9' }}
            >
              <h4>All Words</h4>
              <p>{words.length} words</p>
              <span className="category-tag">global database</span>
            </div>
            {lists.filter(list => !list.isCustom).map(list => (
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
                onClick={handleCopyWords}
                className="export-btn"
              >
                Copy Words JSON
              </button>
              {selectedListId !== 'all-words' && (
                <button
                  onClick={handleCopyList}
                  className="export-btn"
                >
                  Copy List JSON
                </button>
              )}
              <button
                onClick={handleExportChangesOnly}
                className="export-btn secondary"
                title="Export only words that have been modified or added"
              >
                Export Changes Only
              </button>
            </div>
          </div>

          <VocabListEditor
            words={wordsData}
            allWords={words}
            onAddWord={handleAddWord}
            onAddExistingWord={(word) => {
              // Add existing word to the current list
              if (selectedList && word) {
                // Check if already in list
                if (selectedList.wordIds.includes(word.id)) {
                  setToast({
                    show: true,
                    message: 'Word is already in this list',
                    type: 'warning'
                  });
                  return;
                }

                const updatedList = {
                  ...selectedList,
                  wordIds: [...selectedList.wordIds, word.id]
                };
                updateList(updatedList);
                setSelectedList(updatedList);

                // Update local state
                const updatedWords = [...wordsData, word].sort((a, b) =>
                  a.maori.localeCompare(b.maori)
                );
                setWordsData(updatedWords);
                setShowJsonExport(false);

                setToast({
                  show: true,
                  message: 'Existing word added to list',
                  type: 'success'
                });
              }
            }}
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