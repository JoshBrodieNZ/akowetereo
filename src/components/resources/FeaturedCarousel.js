import React, { useState, useEffect, useRef, useCallback } from 'react';
import ResourceCard from './ResourceCard';
import { Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import './FeaturedCarousel.css';

/**
 * FeaturedCarousel - A component to display featured resources in a carousel
 * @param {Object} props Component props
 * @param {Array} props.resources Array of featured resource objects to display
 * @param {Boolean} props.showTemporary Flag to indicate if resources are temporary data
 */
const FeaturedCarousel = ({ resources, showTemporary }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const carouselRef = useRef(null);
  
  // Handle next slide
  const handleNext = useCallback(() => {
    if (isAnimating || resources.length <= 1) return;
    
    setIsAnimating(true);
    setCurrentIndex(prevIndex => 
      prevIndex === resources.length - 1 ? 0 : prevIndex + 1
    );
    
    // Allow next animation after transition finishes
    setTimeout(() => setIsAnimating(false), 500);
  }, [isAnimating, resources.length]);
  
  // Auto-advance the carousel every 7 seconds if not interacted with
  useEffect(() => {
    if (resources.length <= 1) return; // Don't set timer if only one item
    
    const timer = setTimeout(() => {
      if (!isAnimating) {
        handleNext();
      }
    }, 7000);
    
    // Clear timeout on component unmount
    return () => clearTimeout(timer);
  }, [currentIndex, isAnimating, resources.length, handleNext]);
  
  // Handle previous slide
  const handlePrev = useCallback(() => {
    if (isAnimating || resources.length <= 1) return;
    
    setIsAnimating(true);
    setCurrentIndex(prevIndex => 
      prevIndex === 0 ? resources.length - 1 : prevIndex - 1
    );
    
    // Allow next animation after transition finishes
    setTimeout(() => setIsAnimating(false), 500);
  }, [isAnimating, resources.length]);
  
  // Go directly to a specific slide
  const goToSlide = useCallback((index) => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    setCurrentIndex(index);
    
    // Allow next animation after transition finishes
    setTimeout(() => setIsAnimating(false), 500);
  }, [isAnimating]);
  
  if (resources.length === 0) {
    return null; // Don't show carousel if no featured resources
  }
  
  return (
    <div className="featured-carousel-container">
      <h2 className="featured-heading">Featured Resources</h2>
      
      <div className="featured-carousel" ref={carouselRef}>
        <div 
          className="carousel-inner" 
          style={{ 
            transform: `translateX(-${currentIndex * 100}%)`,
            transition: isAnimating ? 'transform 0.5s ease-in-out' : 'none'
          }}
        >
          {resources.map((resource, index) => (
            <div key={resource.id} className="carousel-item">
              <div className="featured-resource-layout">
                <div className="featured-card-container">
                  <ResourceCard 
                    resource={resource} 
                    isTemporary={showTemporary && resource._isTemporary}
                    hideButtons={true}
                  />
                </div>
                <div className="featured-description">
                  <h3>{resource.title}</h3>
                  
                  {/* Display description using ReactMarkdown (hidden on mobile) */}
                  <div className="featured-full-description">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {resource.description || 'No detailed description provided.'}
                    </ReactMarkdown>
                  </div>
                  
                  <div className="featured-buttons">
                    <Link 
                      to={`/resources/${resource.id}`} 
                      className="resource-link primary-link"
                    >
                      View Details
                    </Link>
                    
                    {resource.url && (
                      <a 
                        href={resource.url} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="resource-link secondary-link"
                      >
                        Visit Website
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {resources.length > 1 && (
          <>
            <button 
              className="carousel-control prev"
              onClick={handlePrev}
              aria-label="Previous slide"
            >
              ‹
            </button>
            
            <button 
              className="carousel-control next"
              onClick={handleNext}
              aria-label="Next slide"
            >
              ›
            </button>
            
            <div className="carousel-indicators">
              {resources.map((_, index) => (
                <button 
                  key={index}
                  className={`indicator ${index === currentIndex ? 'active' : ''}`}
                  onClick={() => goToSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default FeaturedCarousel;