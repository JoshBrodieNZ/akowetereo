import React, { useState, useEffect } from 'react';
import './InteractiveSentenceEditor.css';

/**
 * InteractiveSentenceEditor - Editor for creating slot-machine sentences
 *
 * @param {Object} props
 * @param {Object} props.element - The interactive sentence element
 * @param {Function} props.onChange - Callback with updated element
 */
const InteractiveSentenceEditor = ({ element, onChange }) => {
  const [parts, setParts] = useState(element.parts || []);
  const [translations, setTranslations] = useState(element.translations || {});

  useEffect(() => {
    setParts(element.parts || []);
    setTranslations(element.translations || {});
  }, [element]);

  const updateParts = (newParts) => {
    setParts(newParts);
    onChange({ ...element, parts: newParts, translations });
  };

  const updateTranslations = (newTranslations) => {
    setTranslations(newTranslations);
    onChange({ ...element, parts, translations: newTranslations });
  };

  const addPart = (type) => {
    const newPart = type === 'slot' 
      ? { type: 'slot', id: `slot-${Date.now()}`, options: ['option1'] }
      : { type: 'text', content: '' };
    updateParts([...parts, newPart]);
  };

  // Recursive update helper
  const updateNestedPart = (currentParts, path, updates) => {
    if (path.length === 1) {
      const index = path[0];
      const newParts = [...currentParts];
      newParts[index] = { ...newParts[index], ...updates };
      return newParts;
    }
    
    // Path has more depth
    const index = path[0];
    const restPath = path.slice(1);
    const newParts = [...currentParts];
    const targetPart = newParts[index];
    
    if (targetPart.type === 'group' && targetPart.parts) {
      const newGroupParts = updateNestedPart(targetPart.parts, restPath, updates);
      newParts[index] = { ...targetPart, parts: newGroupParts };
    }
    
    return newParts;
  };

  // Wrapper for updatePart that handles nested paths logic if needed
  // But for now, we'll keep the flat UI for top level and basic recursion for rendering
  
  // NOTE: A full nested editor UI is complex. 
  // For now, let's allow editing existing groups, but adding new groups via UI 
  // might be too much for this simple editor. 
  // Let's at least make sure it doesn't crash effectively and maybe allows basic property edits.
  
  // Actually, to support the user's request, we need to at least render the tree structure 
  // and allow editing the leaves (slots/text) even if they are deep.
  
  const updatePartAtPath = (path, updates) => {
    const newParts = updateNestedPart(parts, path, updates);
    updateParts(newParts);
  };

  const removePartAtPath = (path) => {
    // Recursive removal
    const removeRecursive = (currentParts, currentPath) => {
      const index = currentPath[0];
      if (currentPath.length === 1) {
        return currentParts.filter((_, i) => i !== index);
      }
      
      const newParts = [...currentParts];
      const targetPart = newParts[index];
      if (targetPart.type === 'group') {
        newParts[index] = {
          ...targetPart,
          parts: removeRecursive(targetPart.parts, currentPath.slice(1))
        };
      }
      return newParts;
    };
    
    const newParts = removeRecursive(parts, path);
    updateParts(newParts);
  };
  
  const addPartToPath = (path, type) => {
     // If path is empty, add to root
     if (path.length === 0) {
       addPart(type);
       return;
     }

     const addRecursive = (currentParts, currentPath) => {
        const index = currentPath[0];
        // If we reached the target group
        if (currentPath.length === 0) {
             const newPart = type === 'slot' 
              ? { type: 'slot', id: `slot-${Date.now()}`, options: ['option1'] }
              : type === 'group' 
                ? { type: 'group', label: 'New Group', kind: 'phrase', parts: [] }
                : { type: 'text', content: '' };
             return [...currentParts, newPart];
        }
        
        const newParts = [...currentParts];
        const targetPart = newParts[index];
        if (targetPart.type === 'group') {
            // If the path points to this group, we want to add inside it
            // Wait, path logic is tricky. 
            // Let's assume path points TO the group we want to append to.
            // Actually, let's simplify. We will pass a specialized add function to the recursive renderer.
             newParts[index] = {
               ...targetPart,
               parts: addRecursive(targetPart.parts, currentPath.slice(1))
             };
        }
        return newParts;
     };
     // Logic above is slightly flawed for generic path. 
     // Let's stick to: path identifies the GROUP's internal array location??
     // Easier: path identifies the group itself. We append to its parts. 
  };
  
  // Revised recursive update helper for adding to a group
  const appendToGroup = (currentParts, groupPath, type) => {
    const newPart = type === 'slot' 
      ? { type: 'slot', id: `slot-${Date.now()}`, options: ['option1'] }
      : type === 'group' 
        ? { type: 'group', label: 'New Group', kind: 'phrase', parts: [] }
        : { type: 'text', content: '' };

    if (groupPath.length === 0) {
       return [...currentParts, newPart];
    }
    
    const index = groupPath[0];
    const newParts = [...currentParts];
    const targetPart = newParts[index]; // This should be a group
    
    if (targetPart && targetPart.type === 'group') {
       newParts[index] = {
         ...targetPart,
         parts: appendToGroup(targetPart.parts, groupPath.slice(1), type)
       };
    }
    return newParts;
  };
  
  const handleAddPart = (path, type) => {
    const newParts = appendToGroup(parts, path, type);
    updateParts(newParts);
  };



  const generateDefaultKey = () => {
    // Recursive key generation for default key
    const buildKey = (currentParts) => {
        return currentParts.map(p => {
            if (p.type === 'slot') return (p.options[0] || '').trim();
            if (p.type === 'group') return buildKey(p.parts || []);
            return (p.content || '').trim();
        }).filter(s => s.length > 0).join(' ');
    };
    return buildKey(parts);
  };

  const findUniqueKey = (baseKey) => {
      let key = baseKey;
      let counter = 1;
      while (translations[key] !== undefined) {
          key = baseKey + ` (${counter})`;
          counter++;
      }
      return key;
  };

  const addTranslation = () => {
    // Generate a default key based on current parts
    const defaultKey = generateDefaultKey();
    const newKey = findUniqueKey(defaultKey);
    updateTranslations({ ...translations, [newKey]: '' });
  };

  const updateTranslationKey = (oldKey, newKey) => {
    if (oldKey === newKey) return;
    const newTrans = { ...translations };
    newTrans[newKey] = newTrans[oldKey];
    delete newTrans[oldKey];
    updateTranslations(newTrans);
  };
  
  const updateTranslationValue = (key, value) => {
      const newTrans = { ...translations, [key]: value };
      updateTranslations(newTrans);
  };

  const removeTranslation = (key) => {
    const newTrans = { ...translations };
    delete newTrans[key];
    updateTranslations(newTrans);
  };

  const generateAllKeys = () => {
    // Helper to recursively generate permutations from nested parts
    const generatePermutations = (currentParts) => {
      if (currentParts.length === 0) {
        return [''];
      }
      
      const firstPart = currentParts[0];
      const restPermutations = generatePermutations(currentParts.slice(1));
      
      let prefixes = [];
      
      if (firstPart.type === 'text') {
        const content = (firstPart.content || '').trim();
        prefixes = [content];
      } else if (firstPart.type === 'slot') {
         prefixes = (firstPart.options || []).map(o => o.trim());
      } else if (firstPart.type === 'group') {
         // Recursively generate permutations for the group's content
         prefixes = generatePermutations(firstPart.parts || []);
      }

      // Combine prefixes with restPermutations
      const results = [];
      prefixes.forEach(prefix => {
        restPermutations.forEach(suffix => {
           // Join with space, ensuring no double spaces or trailing/leading spaces
           const combined = [prefix, suffix].filter(s => s && s.length > 0).join(' ');
           results.push(combined);
        });
      });
      
      // Filter unique results to keep list clean
      return [...new Set(results)];
    };

    const allKeys = generatePermutations(parts);
    // ... existing key update logic ...
    const newTranslations = { ...translations };
    let addedCount = 0;
    
    allKeys.forEach(key => {
      if (newTranslations[key] === undefined) {
        newTranslations[key] = '';
        addedCount++;
      }
    });

    if (addedCount > 0) {
      updateTranslations(newTranslations);
    }
  };


  // Recursively render editor for parts
  const renderPartEditor = (part, index, path) => {
      const currentPath = [...path, index];
      
      return (
        <div key={index} className={`part-editor ${part.type}-editor`}>
          <div className="part-header">
            <span className="part-type-badge">{part.type}</span>
            {part.type === 'group' && <span className="group-kind-badge">{part.label}</span>}
            <button 
              className="remove-btn" 
              onClick={() => removePartAtPath(currentPath)}
              title="Remove part"
            >×</button>
          </div>
          
          {part.type === 'text' && (
            <>
              <div className="form-group">
                  <label style={{fontSize: '0.75rem', color: '#666'}}>Content:</label>
                  <input 
                    type="text" 
                    value={part.content || ''} 
                    onChange={(e) => updatePartAtPath(currentPath, { content: e.target.value })}
                    placeholder="Text content"
                    className="part-content-input"
                  />
              </div>
              <div className="form-group">
                  <label style={{fontSize: '0.75rem', color: '#666'}}>Annotation (opt):</label>
                  <input 
                    type="text" 
                    value={part.annotation || ''} 
                    onChange={(e) => updatePartAtPath(currentPath, { annotation: e.target.value })}
                    placeholder="Small text below"
                    className="part-content-input"
                  />
              </div>
            </>
          )}
          
          {part.type === 'slot' && (
             <div className="slot-editor">
                 <div className="form-group">
                   <label>ID:</label>
                   <input 
                     type="text" 
                     value={part.id || ''} 
                     onChange={(e) => updatePartAtPath(currentPath, { id: e.target.value })}
                     placeholder="slot-id"
                     className="part-content-input"
                   />
                 </div>
                 <div className="form-group">
                   <label>Options:</label>
                   <input 
                     type="text" 
                     value={part.options ? part.options.join(',') : ''} 
                     onChange={(e) => updatePartAtPath(currentPath, { options: e.target.value.split(',') })}
                     placeholder="opt1, opt2"
                     className="part-content-input"
                   />
                 </div>
             </div>
          )}
          
          {part.type === 'group' && (
              <div className="group-editor">
                  <div className="form-group">
                     <label>Label:</label>
                     <input 
                        type="text" 
                        value={part.label || ''} 
                        onChange={(e) => updatePartAtPath(currentPath, { label: e.target.value })}
                        className="part-content-input"
                     />
                  </div>
                  <div className="form-group">
                     <label>Kind (class):</label>
                     <input 
                        type="text" 
                        value={part.kind || ''} 
                        onChange={(e) => updatePartAtPath(currentPath, { kind: e.target.value })}
                        placeholder="clause, phrase..."
                        className="part-content-input"
                     />
                  </div>
                  
                  <div className="group-children">
                      <h4>Group Content</h4>
                      {part.parts && part.parts.map((p, i) => renderPartEditor(p, i, currentPath))}
                      
                      <div className="add-parts-actions mini">
                        <button onClick={() => handleAddPart(currentPath, 'text')}>+ Text</button>
                        <button onClick={() => handleAddPart(currentPath, 'slot')}>+ Slot</button>
                        <button onClick={() => handleAddPart(currentPath, 'group')}>+ Group</button>
                      </div>
                  </div>
              </div>
          )}
        </div>
      );
  };

  return (
    <div className="interactive-sentence-editor">
      <h3>Sentence Parts</h3>
      <div className="parts-container">
        {parts.map((part, index) => renderPartEditor(part, index, []))}
      </div>
      
      <div className="add-parts-actions">
        <button onClick={() => handleAddPart([], 'text')}>+ Text Part</button>
        <button onClick={() => handleAddPart([], 'slot')}>+ Slot Part</button>
        <button onClick={() => handleAddPart([], 'group')}>+ Group Part</button>
      </div>

      <h3>Translations</h3>
      <p className="help-text">
        Keys are constructed by combining text parts and selected slot options.
        e.g., "Hello world".
        The system uses the full sentence string as the key to look up the translation.
      </p>
      
      <div className="translations-container">
        {Object.entries(translations).map(([key, value]) => (
          <div key={key} className="translation-row">
            <div className="key-col">
                <input 
                    type="text" 
                    value={key} 
                    onChange={(e) => updateTranslationKey(key, e.target.value)}
                    placeholder="Sentence Key"
                />
            </div>
            <div className="value-col">
                <input 
                    type="text" 
                    value={value} 
                    onChange={(e) => updateTranslationValue(key, e.target.value)}
                    placeholder="Translation"
                />
            </div>
            <button 
                className="remove-btn" 
                onClick={() => removeTranslation(key)}
            >×</button>
          </div>
        ))}
        <div className="translation-row add-row">
             <button className="add-btn" onClick={addTranslation}>+ Add Translation</button>
             <button className="add-btn secondary" onClick={generateAllKeys}>⚡ Generate All Keys</button>
        </div>
      </div>
    </div>
  );
};

export default InteractiveSentenceEditor;
