import React, { useState, useEffect, useRef } from 'react';
import MarkdownWithGlossary from '../../common/MarkdownWithGlossary';
import './InteractiveSentenceElement.css';

/**
 * InteractiveSentenceElement - A component that allows swapping parts of a sentence
 * to see how the translation changes.
 * 
 * @param {Object} props
 * @param {Object[]} props.parts - Array of sentence parts (text or slot)
 * @param {Object} props.translations - Map of combined slot values to translations
 * @param {string} [props.note] - Optional note to display below the sentence
 * @param {string} props.className - CSS class
 */
const InteractiveSentenceElement = ({ parts, translations, note, className = '' }) => {
  // Recursive helper to extract initial slot values
  const getInitialSlotValues = (items) => {
    let values = {};
    items.forEach(part => {
      if (part.type === 'slot') {
        values[part.id] = part.options[0];
      } else if (part.type === 'group' && part.parts) {
        values = { ...values, ...getInitialSlotValues(part.parts) };
      }
    });
    return values;
  };

  // Initialize state with the first option for each slot
  const [slotValues, setSlotValues] = useState(() => getInitialSlotValues(parts));

  // Reset slot values when parts change (e.g. navigating to new slide with different sentence)
  useEffect(() => {
    setSlotValues(getInitialSlotValues(parts));
  }, [parts]);

  const getTranslation = () => {
    // Generate key based on the full sentence content
    // Recursive helper to flatten the sentence structure
    const buildKey = (items) => {
      const parts = items.map(p => {
        if (p.type === 'slot') {
          return (slotValues[p.id] || '').trim();
        } else if (p.type === 'group' && p.parts) {
          return buildKey(p.parts);
        }
        return (p.content || '').trim();
      });
      return parts.filter(s => s && s.length > 0).join(' ');
    };
    
    const key = buildKey(parts);
    return translations[key] || translations['default'] || 'Translation not available';
  };

  const handleSlotChange = (id, value) => {
    setSlotValues(prev => ({
      ...prev,
      [id]: value
    }));
  };

  // Recursive renderer for sentence parts
  const renderPart = (part, index) => {
    if (part.type === 'slot') {
      return (
        <Slot 
          key={part.id || index}
          id={part.id}
          options={part.options}
          value={slotValues[part.id]}
          onChange={handleSlotChange}
        />
      );
    } else if (part.type === 'group') {
      return (
        <div key={index} className={`sentence-group ${part.kind || 'phrase'}`}>
          {part.label && <div className="group-label">{part.label}</div>}
          <div className="group-content">
            {part.parts.map((p, i) => renderPart(p, i))}
          </div>
        </div>
      );
    }
    
    if (part.annotation) {
      return (
        <span key={index} className="text-part-container">
          <span className="text-content">{part.content?.trim()}</span>
          <span className="text-annotation">{part.annotation}</span>
        </span>
      );
    }
    
    return (
      <span key={index} className="static-text">
        {part.content?.trim()}
      </span>
    );
  };

  return (
    <div className={`interactive-sentence-container ${className}`}>
      <div className="sentence-display">
        {parts.map((part, index) => renderPart(part, index))}
      </div>
      
      <div className="translation-display">
        {getTranslation()}
      </div>

      {note && (
        <div className="sentence-note">
          <MarkdownWithGlossary text={note} />
        </div>
      )}
    </div>
  );
};

/**
 * Scrollable Slot Component
 */
const Slot = ({ id, options, value, onChange }) => {
  const containerRef = useRef(null);
  // Store the active index to highlight the correct item
  // We can derive this from value, but strictly tracking scroll might be smoother visually
  const [activeIndex, setActiveIndex] = useState(options.indexOf(value));
  
  // Update local active index when prop value changes
  useEffect(() => {
    setActiveIndex(options.indexOf(value));
  }, [value, options]);

  // Handle scroll to snap to option
  const handleScroll = (e) => {
    if (containerRef.current) {
      // With spacers, the scrollable height is different. 
      // The spacers are 0.5em each. The items are 2em each.
      // But scrollTop is purely pixel based.
      // We need to measure DOM elements to be robust.
      // The container has spacer + items + spacer.
      
      const scrollTop = containerRef.current.scrollTop;
      const itemHeight = containerRef.current.querySelector('.slot-item')?.offsetHeight || 32;
      
      // Calculate index. Center of view is scrollTop + wrapperHeight/2 (1.5em).
      // Center of first item is at spacerHeight (0.5em) + itemHeight/2 (1em) = 1.5em.
      // So scrollTop 0 means first item is centered.
      // Exactly! That's how center alignment with spacers works.
      
      const index = Math.round(scrollTop / itemHeight);
      
      if (index >= 0 && index < options.length) {
        if (index !== activeIndex) {
           setActiveIndex(index);
        }
        
        const newValue = options[index];
        if (newValue !== value) {
          onChange(id, newValue);
        }
      }
    }
  };
  
  // Handle manual wheel scroll to prevent bouncing and ensure step-by-step movement
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let isScrolling = false;

    const onWheel = (e) => {
      e.preventDefault();
      
      // Debounce rapid wheel events to prevent multi-step jumps if desired, 
      // or just handle the direction.
      if (isScrolling) return;

      const direction = e.deltaY > 0 ? 1 : -1;
      const nextIndex = activeIndex + direction;

      if (nextIndex >= 0 && nextIndex < options.length) {
        isScrolling = true;
        scrollToIndex(nextIndex);
        
        // Reset lock after a short delay (animation time)
        setTimeout(() => {
          isScrolling = false;
        }, 300);
      }
    };

    container.addEventListener('wheel', onWheel, { passive: false });
    return () => container.removeEventListener('wheel', onWheel);
  }, [activeIndex, options.length]); // Re-bind when activeIndex changes to ensure correct next/prev calculation

  // Arrow handlers
  const scrollToIndex = (index) => {
    // Only scroll if valid index
    if (index >= 0 && index < options.length && containerRef.current) {
      const itemHeight = containerRef.current.querySelector('.slot-item')?.offsetHeight || 32;
      containerRef.current.scrollTo({
        top: index * itemHeight,
        behavior: 'smooth'
      });
    }
  };

  const handlePrev = () => {
    scrollToIndex(activeIndex - 1);
  };
  
  const handleNext = () => {
    scrollToIndex(activeIndex + 1);
  };

  // Sync scroll position with value on mount/external change
  useEffect(() => {
    if (containerRef.current) {
      const index = options.indexOf(value);
      if (index !== -1) {
        const itemHeight = containerRef.current.querySelector('.slot-item')?.offsetHeight || 32;
        const targetScrollTop = index * itemHeight;
        
        const currentScroll = containerRef.current.scrollTop;
        if (Math.abs(currentScroll - targetScrollTop) > 5) { // 5px tolerance
           containerRef.current.scrollTop = targetScrollTop;
        }
      }
    }
  }, [value, options]);

  // Mouse Drag Logic for Desktop
  const isDragging = useRef(false);
  const startY = useRef(0);
  const startScrollTop = useRef(0);

  const handleMouseDown = (e) => {
    isDragging.current = true;
    startY.current = e.pageY;
    if (containerRef.current) {
        startScrollTop.current = containerRef.current.scrollTop;
    }
    // Change cursor to grabbing
    e.currentTarget.style.cursor = 'grabbing';
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current || !containerRef.current) return;
    
    e.preventDefault();
    const y = e.pageY;
    const walk = (y - startY.current) * 1.5; // Scroll-fastness multiplier
    containerRef.current.scrollTop = startScrollTop.current - walk;
  };

  const handleDragEnd = (e) => {
    isDragging.current = false;
    e.currentTarget.style.cursor = 'grab';
  };

  return (
    <div className="slot-component">
       <div 
         className={`slot-arrow slot-arrow-up ${activeIndex <= 0 ? 'disabled' : ''}`}
         onClick={handlePrev}
       >
         {/* Simple Chevron Up */}
         <svg width="12" height="8" viewBox="0 0 12 8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
           <polyline points="1 7 6 2 11 7" />
         </svg>
       </div>
       
       <div className="slot-wrapper">
        <div 
          className="slot-container" 
          ref={containerRef}
          onScroll={handleScroll}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleDragEnd}
          onMouseLeave={handleDragEnd}
        >
          {/* Top Spacer to allow first item to be centered */}
          <div className="slot-spacer" />
          
          {options.map((opt, i) => (
            <div 
              key={i} 
              className={`slot-item ${i === activeIndex ? 'active' : ''}`}
              style={{ opacity: i === activeIndex ? 1 : 0.4 }}
            >
              {opt}
            </div>
          ))}
          
          {/* Bottom Spacer to allow last item to be centered */}
          <div className="slot-spacer" />
        </div>
      </div>
      
      <div 
         className={`slot-arrow slot-arrow-down ${activeIndex >= options.length - 1 ? 'disabled' : ''}`}
         onClick={handleNext}
       >
         {/* Simple Chevron Down */}
         <svg width="12" height="8" viewBox="0 0 12 8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
           <polyline points="1 1 6 6 11 1" />
         </svg>
       </div>
    </div>
  );
};

export default InteractiveSentenceElement;
