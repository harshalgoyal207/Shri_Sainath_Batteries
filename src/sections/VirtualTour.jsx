import React, { useState, useEffect, useRef } from 'react';
import { Pannellum } from 'pannellum-react';
import insideView from '../assets/paranoma/20260522_120526.jpg';
import outsideView from '../assets/paranoma/20260522_115906.jpg';
import './VirtualTour.css';

const VirtualTour = () => {
  const [activeView, setActiveView] = useState('outside');
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    // Lazy load the panorama only when it gets close to the viewport
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '300px' }
    );
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    
    return () => observer.disconnect();
  }, []);

  const handleViewChange = (view) => {
    if (view !== activeView) {
      setActiveView(view);
    }
  };

  return (
    <section className="virtual-tour section-padding" ref={sectionRef}>
      <div className="section-header">
        <span className="subtitle">360° Experience</span>
        <h2>Explore Our <span className="text-gradient">Shop</span></h2>
        <p>Take an interactive 360-degree tour of our showroom from the inside and outside.</p>
      </div>

      <div className="tour-controls">
        <button 
          className={`tour-btn ${activeView === 'outside' ? 'active' : ''}`}
          onClick={() => handleViewChange('outside')}
        >
          Outside View
        </button>
        <button 
          className={`tour-btn ${activeView === 'inside' ? 'active' : ''}`}
          onClick={() => handleViewChange('inside')}
        >
          Inside View
        </button>
      </div>

      <div className="tour-container">
        {isInView && activeView === 'inside' && (
          <Pannellum
            width="100%"
            height="100%"
            image={insideView}
            pitch={0}
            minPitch={0}
            maxPitch={0}
            yaw={90}
            hfov={80}
            minHfov={40}
            maxHfov={80}
            autoLoad
            showZoomCtrl={true}
            mouseZoom={false}
          />
        )}
        
        {isInView && activeView === 'outside' && (
          <Pannellum
            width="100%"
            height="100%"
            image={outsideView}
            pitch={0}
            minPitch={0}
            maxPitch={0}
            yaw={180}
            hfov={80}
            minHfov={40}
            maxHfov={80}
            autoLoad
            showZoomCtrl={true}
            mouseZoom={false}
          />
        )}
      </div>
    </section>
  );
};

export default VirtualTour;
