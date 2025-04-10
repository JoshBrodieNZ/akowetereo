import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './ResourceCard.css';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const ResourceCard = ({ resource, isTemporary, hideButtons }) => {
  const { id, title, author, url, imageSrc, imageOffset, blurb, tags, favourite } = resource;
  const cardRef = useRef(null);
  
  // Debugging logs
  console.log(`Resource ${id}: ${title} has blurb:`, blurb);
  console.log(`Resource ${id}: ${title} favourite status:`, favourite);

  return (
    <div ref={cardRef} className={`resource-card ${isTemporary ? 'temporary-resource' : ''}`}>
      {imageSrc ? (
        <div className="resource-image-container">
          <img 
            src={imageSrc} 
            alt={title} 
            className="resource-image"
            style={imageOffset ? { transform: `translateY(${imageOffset}px)` } : undefined}
            onError={(e) => {
              e.target.onerror = null;
              e.target.style.display = 'none';
              e.target.parentNode.nextSibling.style.display = 'flex';
            }}
          />
        </div>
      ) : (
        <div className="resource-image-placeholder">
          No Image Available
        </div>
      )}
      
      <div className="resource-content">
        <div className="resource-title-row">
          <h3 className="resource-title">{title}</h3>
          {favourite && <span className="favourite-badge">★ Recommended</span>}
        </div>
        {author && <div className="resource-author">by {author}</div>}
        <div className="resource-description">
          {blurb ? (
            <p>{blurb}</p>
          ) : (
            <div className="missing-blurb">Click to view more details about this resource.</div>
          )}
        </div>
        
        {!hideButtons && (
          <div className="resource-buttons">
            <Link 
              to={`/resources/${id}`} 
              className="resource-link"
            >
              View Resource
            </Link>
            
            {url ? (
              <a 
                href={url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="resource-external-link"
                onClick={(e) => e.stopPropagation()}
              >
                Visit Website
              </a>
            ) : (
              <div className="button-spacer"></div>
            )}
          </div>
        )}
        
        {tags && tags.length > 0 && (
          <div className="resource-tags">
            {tags.map(tag => (
              <span key={tag} className="resource-tag">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ResourceCard;