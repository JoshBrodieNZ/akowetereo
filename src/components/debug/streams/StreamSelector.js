import React, { useState } from 'react';
import './StreamSelector.css';

const StreamSelector = ({ streams, selectedStreamId, onStreamSelect }) => {
  const [searchTerm, setSearchTerm] = useState('');
  
  // Filter streams based on search term
  const filteredStreams = streams.filter(stream =>
    stream.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    stream.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    stream.description.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  return (
    <div className="stream-selector">
      <div className="stream-search">
        <input
          type="text"
          placeholder="Search streams..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      
      <div className="streams-list">
        {filteredStreams.length > 0 ? (
          filteredStreams.map(stream => (
            <div
              key={stream.id}
              className={`stream-item ${selectedStreamId === stream.id ? 'selected' : ''}`}
              onClick={() => onStreamSelect(stream.id)}
            >
              <div className="stream-info">
                <h4>{stream.title}</h4>
                <div className="stream-meta">
                  <span className="stream-id">{stream.id}</span>
                  <span className="stream-level">Level {stream.level}</span>
                  <span className="stream-lessons-count">{stream.lessons.length} Lessons</span>
                </div>
                <p className="stream-description">{stream.description}</p>
              </div>
            </div>
          ))
        ) : (
          <div className="no-streams-found">
            <p>No streams match your search</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StreamSelector;