import { useState, useRef, useEffect } from 'react';
import './ServicesAccordion.css';

function ServiceItem({ item, isActive, onClick, index }) {
  const contentRef = useRef(null);

  useEffect(() => {
    if (contentRef.current) {
      if (isActive) {
        contentRef.current.style.maxHeight = contentRef.current.scrollHeight + 'px';
      } else {
        contentRef.current.style.maxHeight = '0';
      }
    }
  }, [isActive]);

  return (
    <div className={`svc-item${isActive ? ' active' : ''}`}>
      <button className="svc-trigger" onClick={onClick} aria-expanded={isActive}>
        <div className="svc-trigger-icon">{item.icon}</div>
        <div className="svc-trigger-text">
          <h3>{item.title}</h3>
          <svg className="svc-trigger-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9"/>
          </svg>
        </div>
      </button>
      <div className="svc-content" ref={contentRef}>
        <div className="svc-content-inner">
          <p>{item.content}</p>
        </div>
      </div>
    </div>
  );
}

export default ServiceItem;
