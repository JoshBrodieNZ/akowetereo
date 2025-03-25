import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { vocabularyLists, getWordsForList, getWordById, getAllWords } from '../../data/vocabulary';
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
      // Process fields that might need backticks
      const processedWordData = { ...wordData };
      
      // Convert fields with apostrophes or newlines to use backtick strings
      if (processedWordData.example && (processedWordData.example.includes("'") || processedWordData.example.includes('\n'))) {
        processedWordData._exampleUseBackticks = true;
      }
      
      if (processedWordData.exampleTranslation && (processedWordData.exampleTranslation.includes("'") || processedWordData.exampleTranslation.includes('\n'))) {
        processedWordData._translationUseBackticks = true;
      }
      
      if (processedWordData.note && (processedWordData.note.includes("'") || processedWordData.note.includes('\n'))) {
        processedWordData._noteUseBackticks = true;
      }
      
      // Format the word data with quotes removed from keys but preserved in values
      let formattedWordData = jsObjectConvert(JSON.stringify(processedWordData, null, 2))
        .split('\n')
        .map((line, i) => i === 0 ? line : '  ' + line)
        .join('\n');
      
      // Convert double quotes to single quotes for regular strings
      formattedWordData = formattedWordData.replace(/"([^"]+)"/g, "'$1'");
      
      // Apply backticks for fields that need them
      if (processedWordData._exampleUseBackticks) {
        formattedWordData = formattedWordData.replace(/example: '(.+?)'/gs, "example: `$1`");
      }
      
      if (processedWordData._translationUseBackticks) {
        formattedWordData = formattedWordData.replace(/exampleTranslation: '(.+?)'/gs, "exampleTranslation: `$1`");
      }
      
      if (processedWordData._noteUseBackticks) {
        formattedWordData = formattedWordData.replace(/note: '(.+?)'/gs, "note: `$1`");
      }
      
      // Remove the helper properties
      formattedWordData = formattedWordData
        .replace(/,\s*_exampleUseBackticks: true/g, '')
        .replace(/,\s*_translationUseBackticks: true/g, '')
        .replace(/,\s*_noteUseBackticks: true/g, '');
      
      // Add the entry with quoted ID
      wordsFileContent += `  '${wordId}': ${formattedWordData}`;
      
      // Add comma if not the last entry
      if (index < array.length - 1) {
        wordsFileContent += ',';
      }
      
      wordsFileContent += '\n';
    });
    
    wordsFileContent += '}';
    
    // We'll handle special characters in the regex replacements below
    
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