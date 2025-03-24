import React, { useState, useEffect } from 'react';
import { vocabularyLists, getWordsForList, getWordById, getAllWords } from '../../data/vocabulary';
import VocabListEditor from './VocabListEditor';
import './VocabDebugPage.css';

const VocabDebugPage = () => {
  const [selectedListId, setSelectedListId] = useState(null);
  const [selectedList, setSelectedList] = useState(null);
  const [wordsData, setWordsData] = useState([]);
  const [showJsonExport, setShowJsonExport] = useState(false);
  const [wordsFileExport, setWordsFileExport] = useState('');
  const [listEntryExport, setListEntryExport] = useState('');
  const [duplicateWordIds, setDuplicateWordIds] = useState([]);
  const [wordSources, setWordSources] = useState({});

  // Function to detect words defined in multiple word files (actual duplicates)
  const findDuplicateWords = () => {
    // Import all the word definition files separately to check for duplicates in source files
    const commonWords = require('../../data/vocabulary/words/common').default;
    const colorWords = require('../../data/vocabulary/words/colors').default;
    const familyWords = require('../../data/vocabulary/words/family').default;
    const feelingWords = require('../../data/vocabulary/words/feelings').default;
    const top1000Words = require('../../data/vocabulary/words/top1000').default;

    // Create a map to track which word IDs appear in which files
    const wordFileMap = {};
    
    // Helper function to record word source
    const recordWordSource = (wordCollection, sourceName) => {
      Object.keys(wordCollection).forEach(wordId => {
        if (!wordFileMap[wordId]) {
          wordFileMap[wordId] = [];
        }
        wordFileMap[wordId].push(`Defined in: ${sourceName}`);
      });
    };
    
    // Check each word file
    recordWordSource(commonWords, 'common.js');
    recordWordSource(colorWords, 'colors.js');
    recordWordSource(familyWords, 'family.js');
    recordWordSource(feelingWords, 'feelings.js');
    recordWordSource(top1000Words, 'top1000.js');
    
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
    
    // Load words for the selected list and sort alphabetically
    if (list) {
      const words = getWordsForList(listId);
      // Sort words alphabetically by Māori term
      const sortedWords = [...(words || [])].sort((a, b) => {
        return a.maori.localeCompare(b.maori);
      });
      setWordsData(sortedWords);
      setShowJsonExport(false);
    }
  };

  // Generate code export for the current list and words
  const generateJsonExport = () => {
    if (!selectedList || !wordsData.length) return;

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
      acc[id] = wordWithoutId;
      return acc;
    }, {});

    // Convert to JS object format (quotes around keys removed, but keep quotes around IDs)
    // This regex only removes quotes around keys while preserving the quotes in values
    const jsObjectConvert = (jsonStr) => {
      return jsonStr.replace(/\"([^\"]+)\":/g, '$1:');
    };
    
    // 1. Words file export - Keep quotes around IDs (keys) since that's the format used
    // Format the words file export with quoted keys
    let wordsFileContent = '{\n';
    
    // Add each word entry with proper formatting, keeping quotes around keys
    Object.entries(wordsDataForExport).sort().forEach(([wordId, wordData], index, array) => {
      // Format the word data with quotes removed from keys but preserved in values
      const formattedWordData = jsObjectConvert(JSON.stringify(wordData, null, 2))
        .split('\n')
        .map((line, i) => i === 0 ? line : '  ' + line)
        .join('\n');
      
      // Add the entry with quoted ID
      wordsFileContent += `  '${wordId}': ${formattedWordData}`;
      
      // Add comma if not the last entry
      if (index < array.length - 1) {
        wordsFileContent += ',';
      }
      
      wordsFileContent += '\n';
    });
    
    wordsFileContent += '}';
    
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
    // Make sure list wordIds are also deduplicated - use uniqueWords which is already deduped
    const uniqueWordIds = sortedWords.map(word => word.id);
    
    // List entry export
    const listOutput = `{
  id: '${listData.id}',
  title: '${listData.title}',
  description: '${listData.description}',
  category: '${listData.category}',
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
    navigator.clipboard.writeText(text);
    alert(successMessage);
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
  };

  // Delete a word
  const handleDeleteWord = (wordId) => {
    const updatedWords = wordsData.filter(word => word.id !== wordId);
    // Keep the list sorted
    const sortedWords = [...updatedWords].sort((a, b) => 
      a.maori.localeCompare(b.maori)
    );
    setWordsData(sortedWords);
  };

  return (
    <div className="vocab-debug-page">
      <h2 className="page-title">Vocabulary Debug Tool</h2>
      
      <div className="debug-warning">
        <p><strong>Note:</strong> This tool is for development purposes only. Changes made here 
        will not be saved to the application. You must copy the exported code and manually update 
        the appropriate files in the codebase.</p>
      </div>
      
      <div className="vocab-lists-selector">
        <h3>Select a Vocabulary List</h3>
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
      </div>
      
      {selectedList && (
        <>
          <div className="selected-list-actions">
            <h3>Editing: {selectedList.title}</h3>
            <button 
              onClick={generateJsonExport}
              className="export-btn"
            >
              Generate Code Export
            </button>
          </div>
          
          <VocabListEditor 
            words={wordsData}
            onAddWord={handleAddWord}
            onUpdateWord={handleUpdateWord}
            onDeleteWord={handleDeleteWord}
            duplicateWordIds={duplicateWordIds}
            wordSources={wordSources}
          />
          
          {showJsonExport && (
            <div className="json-export-container">
              <h3>Code Export</h3>
              <p className="export-instructions">
                Below you'll find formatted code ready to update your files. Each section can be copied separately:
              </p>
              
              <div className="export-section">
                <h4>1. Words File (e.g., words/{selectedList.category || 'custom'}.js):</h4>
                <div className="copy-container">
                  <button 
                    onClick={() => copyToClipboard(wordsFileExport, 'Words file code copied to clipboard!')}
                    className="copy-btn"
                  >
                    Copy Words File
                  </button>
                </div>
                <textarea 
                  className="export-textarea"
                  value={wordsFileExport}
                  readOnly
                />
              </div>
              
              <div className="export-section">
                <h4>2. List Entry (for lists.js):</h4>
                <div className="copy-container">
                  <button 
                    onClick={() => copyToClipboard(listEntryExport, 'List entry code copied to clipboard!')}
                    className="copy-btn"
                  >
                    Copy List Entry
                  </button>
                </div>
                <textarea 
                  className="export-textarea"
                  value={listEntryExport}
                  readOnly
                />
              </div>
              
              <div className="export-notes">
                <p>
                  <strong>Notes:</strong>
                  <ul>
                    <li>Make sure to import any new word files in <code>words/index.js</code> if you've created a new file</li>
                    <li>Words are sorted alphabetically by Māori term for easy maintenance</li>
                    <li>Duplicate word IDs have been automatically resolved in the export</li>
                  </ul>
                </p>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default VocabDebugPage;