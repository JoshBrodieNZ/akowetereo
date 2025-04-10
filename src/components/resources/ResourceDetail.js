import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useResources } from '../../contexts/ResourcesContext';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import './ResourceDetail.css';

const ResourceDetail = () => {
  const { resourceId } = useParams();
  const { resources } = useResources();
  const navigate = useNavigate();
  
  // Find the resource by ID
  const resource = resources.find(r => r.id === resourceId);
  
  // If resource not found, show error
  if (!resource) {
    return (
      <div className="resource-detail-container">
        <div className="resource-detail-not-found">
          <h2>Resource Not Found</h2>
          <p>The resource you're looking for could not be found.</p>
          <button className="back-btn" onClick={() => navigate('/resources')}>
            Back to Resources
          </button>
        </div>
      </div>
    );
  }
  
  const { title, author, url, imageSrc, description, blurb, tags, category, favourite } = resource;
  
  return (
    <div className="resource-detail-container">
      <div className="resource-detail-header">
        <button className="back-btn" onClick={() => navigate('/resources')}>
          &larr; Back to Resources
        </button>
        <div className="resource-detail-title-row">
          <h1>{title}</h1>
          {favourite && <span className="resource-detail-favourite-badge">★ Recommended</span>}
        </div>
        {author && <div className="resource-detail-author">by {author}</div>}
        {category && (
          <div className="resource-detail-category">
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </div>
        )}
      </div>
      
      {imageSrc && (
        <div className="resource-detail-image-container">
          <img 
            src={imageSrc} 
            alt={title} 
            className="resource-detail-image"
            onError={(e) => {
              e.target.onerror = null;
              e.target.style.display = 'none';
            }}
          />
        </div>
      )}
      
      {tags && tags.length > 0 && (
        <div className="resource-detail-tags">
          {tags.map(tag => (
            <span key={tag} className="resource-detail-tag">
              {tag}
            </span>
          ))}
        </div>
      )}
      
      <div className="resource-detail-content">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {description}
        </ReactMarkdown>
      </div>
      
      {url && (
        <div className="resource-detail-external-link">
          <a 
            href={url} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="external-link-btn"
          >
            Visit External Website
          </a>
        </div>
      )}
    </div>
  );
};

export default ResourceDetail;