import React, { useState, useEffect, useRef } from 'react';
import { useResources } from '../../contexts/ResourcesContext';
import RichTextEditor from '../common/RichTextEditor/RichTextEditor';
import Toast from '../ui/Toast';
import './ResourceEditor.css';

const ResourceEditor = () => {
  const { 
    resources, 
    addResource, 
    updateResource, 
    deleteResource,  
    hasTemporaryChanges, 
    generateJsonExport
  } = useResources();
  
  const [editMode, setEditMode] = useState(false);
  const [selectedResourceId, setSelectedResourceId] = useState(null);
  const [formData, setFormData] = useState({
    id: '',
    title: '',
    author: '',
    url: '',
    imageSrc: '',
    imageOffset: 0,
    blurb: '',
    description: '',
    category: '',
    tags: '',
    favourite: false,
    featured: false
  });
  
  // Code export state
  // Code export state
  const [jsonExport, setJsonExport] = useState('');
  const [showExport, setShowExport] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'info' });
  const textAreaRef = useRef(null);
  
  // Reset form when switching resources
  useEffect(() => {
    if (selectedResourceId) {
      const resource = resources.find(r => r.id === selectedResourceId);
      if (resource) {
        setFormData({
          ...resource,
          tags: resource.tags ? resource.tags.join(', ') : ''
        });
        setEditMode(true);
      }
    } else {
      // Reset form for new resource
      setFormData({
        id: `resource-${Date.now()}`,
        title: '',
        author: '',
        url: '',
        imageSrc: '',
        imageOffset: 0,
        blurb: '',
        description: '',
        category: 'learning', // Default category
        tags: '',
        favourite: false,
        featured: false
      });
    }
  }, [selectedResourceId, resources]);



  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleDescriptionChange = (markdown) => {
    // Update the description value in form data
    setFormData(prev => ({ ...prev, description: markdown }));
    // Optionally log to check if this handler is being called
    console.log('Description changed:', markdown);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Process the form data
    const resourceData = {
      ...formData,
      tags: formData.tags
        ? formData.tags.split(',').map(tag => tag.trim()).filter(Boolean)
        : []
    };
    
    if (selectedResourceId) {
      updateResource(resourceData);
    } else {
      addResource(resourceData);
    }
    
    // Reset the form after submission
    setSelectedResourceId(null);
    setEditMode(false);
    setFormData({
      id: `resource-${Date.now()}`,
      title: '',
      author: '',
      url: '',
      imageSrc: '',
      blurb: '',
      description: '',
      category: 'learning',
      tags: '',
      imageOffset: 0,
      favourite: false,
      featured: false
    });
  };

  const handleGenerateExport = () => {
    const json = generateJsonExport();
    setJsonExport(json);
    setShowExport(true);
  };

  const handleCopyCode = () => {
    if (jsonExport) {
      navigator.clipboard.writeText(jsonExport);
      setToast({
        show: true,
        message: 'Code copied to clipboard!',
        type: 'success'
      });
    }
  };

  // Get unique categories from resources for the dropdown
  const uniqueCategories = [...new Set(resources.map(r => r.category))];

  return (
    <div className="resource-editor">
      <h2>Reading Resources Editor</h2>
      
      {hasTemporaryChanges && (
        <div className="temporary-changes-warning">
          <p>
            <strong>Note:</strong> Changes made here are temporary and will be lost on page refresh. 
            To make permanent changes, export the code and update the source files.
          </p>
        </div>
      )}
      
      <div className="resource-editor-controls">
        <button 
          onClick={() => { 
            setSelectedResourceId(null); 
            setEditMode(true); 
          }}
          className="btn-primary"
        >
          Add New Resource
        </button>
        
        <select 
          value={selectedResourceId || ''} 
          onChange={(e) => setSelectedResourceId(e.target.value)}
          className="resource-selector"
        >
          <option value="">Select a resource to edit...</option>
          {resources.map(resource => (
            <option key={resource.id} value={resource.id}>
              {resource.title}
            </option>
          ))}
        </select>
      </div>
      
      {editMode && (
        <form onSubmit={handleSubmit} className="resource-form">
          <div className="form-group">
            <label htmlFor="title">Title:</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="author">Author: (optional)</label>
            <input
              type="text"
              id="author"
              name="author"
              value={formData.author}
              onChange={handleInputChange}
              placeholder="Resource author or creator"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="url">URL: (optional)</label>
            <input
              type="url"
              id="url"
              name="url"
              value={formData.url}
              onChange={handleInputChange}
              placeholder="External website URL (optional)"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="imageSrc">Image URL:</label>
            <input
              type="text"
              id="imageSrc"
              name="imageSrc"
              value={formData.imageSrc}
              onChange={handleInputChange}
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="imageOffset">
              Image Vertical Offset (px):
              <span className="field-hint"> - Negative values move image up</span>
            </label>
            <input
              type="number"
              id="imageOffset"
              name="imageOffset"
              value={formData.imageOffset || 0}
              onChange={handleInputChange}
              placeholder="0"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="category">Category:</label>
            <input
              type="text"
              id="category"
              name="category"
              list="category-options"
              value={formData.category}
              onChange={handleInputChange}
              required
            />
            <datalist id="category-options">
              {uniqueCategories.map(category => (
                <option key={category} value={category} />
              ))}
            </datalist>
          </div>
          
          <div className="form-group">
            <label htmlFor="tags">Tags (comma-separated):</label>
            <input
              type="text"
              id="tags"
              name="tags"
              value={formData.tags}
              onChange={handleInputChange}
              placeholder="e.g. vocabulary, pronunciation, grammar"
            />
          </div>
          
          <div className="form-group checkbox-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                id="favourite"
                name="favourite"
                checked={formData.favourite}
                onChange={handleInputChange}
              />
              Mark as Favorite
            </label>
          </div>
          
          <div className="form-group checkbox-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                id="featured"
                name="featured"
                checked={formData.featured}
                onChange={handleInputChange}
              />
              Featured (Show in carousel at top of resources page)
            </label>
          </div>
          
          <div className="form-group">
            <label htmlFor="blurb">Blurb: (short summary for card view)</label>
            <input
              type="text"
              id="blurb"
              name="blurb"
              value={formData.blurb}
              onChange={handleInputChange}
              placeholder="Short description for card view (50-100 characters)"
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Full Description: (for detail view)</label>
            <RichTextEditor
              value={formData.description}
              onChange={handleDescriptionChange}
              placeholder="Enter full resource description with markdown formatting..."
              minHeight={250}
            />
          </div>
          
          <div className="form-buttons">
            <button type="submit" className="btn-save">
              {selectedResourceId ? 'Update Resource' : 'Add Resource'}
            </button>
            
            {selectedResourceId && (
              <button
                type="button"
                className="btn-delete"
                onClick={() => {
                  if (window.confirm('Are you sure you want to delete this resource?')) {
                    deleteResource(selectedResourceId);
                    setSelectedResourceId(null);
                    setEditMode(false);
                  }
                }}
              >
                Delete Resource
              </button>
            )}
            
            <button
              type="button"
              className="btn-cancel"
              onClick={() => {
                setEditMode(false);
                setSelectedResourceId(null);
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      )}
      
      {!editMode && resources.length > 0 && (
        <div className="resources-list">
          <h3>All Resources</h3>
          <table className="resources-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Author</th>
                <th>Category</th>
                <th>URL</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {resources.map(resource => (
                <tr key={resource.id}>
                  <td>{resource.title}</td>
                  <td>{resource.author || '-'}</td>
                  <td>{resource.category}</td>
                  <td>
                    <a href={resource.url} target="_blank" rel="noopener noreferrer">
                      {resource.url.substring(0, 30)}...
                    </a>
                  </td>
                  <td>
                    <button
                      onClick={() => setSelectedResourceId(resource.id)}
                      className="btn-edit"
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      
      <div className="code-export-section">
        <h3>Export Resources JSON</h3>
        <div className="code-export-controls">
          <button 
            onClick={handleGenerateExport}
            className="btn-generate-code"
          >
            Generate JSON
          </button>
          
          {showExport && (
            <button 
              onClick={handleCopyCode}
              className="btn-copy-code"
            >
              Copy JSON
            </button>
          )}
        </div>
        
        {showExport && (
          <>
            <textarea
              ref={textAreaRef}
              value={jsonExport}
              onChange={() => {}} // Read-only
              className="export-code-textarea"
              readOnly
            />
            
            <div className="export-instructions">
              <p>
                <strong>Instructions:</strong> Copy the JSON above and paste it into <code>/public/data/resources.json</code>.
              </p>
            </div>
          </>
        )}
      </div>
      
      {toast.show && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast({ ...toast, show: false })}
        />
      )}
    </div>
  );
};

export default ResourceEditor;