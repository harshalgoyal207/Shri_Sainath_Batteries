import { useState, useEffect } from 'react';
import { FaSun, FaHome, FaCity, FaLeaf, FaTimes } from 'react-icons/fa';
import { getOptimizedCloudinaryUrl } from '../utils/cloudinary';
import solarImg from '../assets/photos_optimized/solarpanel section.webp';
import './SolarSolutions.css';

const SolarSolutions = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (isModalOpen) {
      document.body.classList.add('modal-open');
    } else {
      document.body.classList.remove('modal-open');
    }
    return () => document.body.classList.remove('modal-open');
  }, [isModalOpen]);

  return (
    <section className="solar-solutions" id="solar">
      <div className="solar-overlay"></div>
      
      <div className="solar-container">
        <div className="solar-visuals">
          <div className="solar-panel-graphic">
            <img 
              src={getOptimizedCloudinaryUrl(solarImg, 600)} 
              alt="Solar Installation" 
              className="solar-img" 
              loading="lazy"
            />
            <div className="sun-glow"></div>
          </div>
          <div className="energy-stats">
            <div className="stat-bubble b1">
              <FaLeaf /> <span>Eco Friendly</span>
            </div>
            <div className="stat-bubble b2">
              <FaSun /> <span>100% Clean</span>
            </div>
          </div>
        </div>

        <div className="solar-content">
          <span className="subtitle">Sustainable Energy</span>
          <h2>The Future is <span className="text-yellow">Solar</span></h2>
          <p>Switch to clean, renewable energy with our premium solar installation services. Reduce your electricity bills and carbon footprint simultaneously.</p>
          
          <div className="solar-features">
            <div className="feature-item">
              <div className="feature-icon"><FaHome /></div>
              <div className="feature-text">
                <h4>Residential Solar</h4>
                <p>Custom solar solutions for homes and apartments.</p>
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon"><FaCity /></div>
              <div className="feature-text">
                <h4>Commercial Solar</h4>
                <p>Large scale solar setups for businesses and industries.</p>
              </div>
            </div>
          </div>

          <button className="btn-primary" onClick={() => setIsModalOpen(true)}>
            Learn More About Solar
          </button>
        </div>
      </div>

      {isModalOpen && (
        <div className="solar-modal-overlay" onClick={() => setIsModalOpen(false)} data-lenis-prevent>
          <div className="solar-modal-card" onClick={e => e.stopPropagation()}>
            <button className="solar-modal-close" onClick={() => setIsModalOpen(false)}>
              <FaTimes />
            </button>
            <div className="solar-modal-content">
              <span className="modal-subtitle">Expert Solutions</span>
              <h3>Solar Excellence</h3>
              <p className="modal-long-desc">
                At Shree Sainath Batteries, we are dedicated to bringing you the most efficient and reliable solar energy solutions. Our team of experts handles everything from initial site consultation and system design to professional installation and government subsidy documentation. By choosing our solar rooftop systems, you not only drastically reduce your monthly electricity bills but also contribute to a greener planet. We use only high-quality panels and inverters from trusted brands like Luminous to ensure your investment delivers maximum power for decades to come.
              </p>
              <div className="modal-actions">
                <a href="tel:+919039813822" className="btn-primary">
                  Contact Now
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default SolarSolutions;
