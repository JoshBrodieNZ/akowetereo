import React, { useState } from 'react';
import './ModuleSelector.css';

const ModuleSelector = ({ modules, selectedModuleId, onModuleSelect }) => {
  const [searchTerm, setSearchTerm] = useState('');
  
  // Filter modules based on search term
  const filteredModules = modules.filter(module =>
    module.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    module.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    module.description.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  return (
    <div className="module-selector">
      <div className="module-search">
        <input
          type="text"
          placeholder="Search modules..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      
      <div className="modules-list">
        {filteredModules.length > 0 ? (
          filteredModules.map(module => (
            <div
              key={module.id}
              className={`module-item ${selectedModuleId === module.id ? 'selected' : ''}`}
              onClick={() => onModuleSelect(module.id)}
            >
              <div className="module-info">
                <h4>{module.title}</h4>
                <div className="module-meta">
                  <span className="module-id">{module.id}</span>
                  <span className="module-level">Level {module.level || '?' }</span>
                  <span className="module-lessons-count">{module.lessons.length} Lessons</span>
                </div>
                <p className="module-description">{module.description}</p>
              </div>
            </div>
          ))
        ) : (
          <div className="no-modules-found">
            <p>No modules match your search</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ModuleSelector;