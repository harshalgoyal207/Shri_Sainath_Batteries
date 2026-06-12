import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaPhoneAlt } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import './Catalog.css';

gsap.registerPlugin(ScrollTrigger);

// Load images using import.meta.glob
const batteryModules = import.meta.glob('../assets/Battery photo/*.{jpg,jpeg,png,webp,gif,svg}', { eager: true });
const inverterModules = import.meta.glob('../assets/Inverter photo/*.{jpg,jpeg,png,webp,gif,svg}', { eager: true });

const parsePath = (path, modules, category) => {
  const filename = path.split('/').pop();
  const name = filename.replace(/\.[^/.]+$/, "").replace(/_/g, " ").trim();
  const module = modules[path];
  const image = module.default ? module.default : module;
  return {
    name,
    image,
    category
  };
};

const batteries = Object.keys(batteryModules).map(path => parsePath(path, batteryModules, 'Battery'));
const inverters = Object.keys(inverterModules).map(path => parsePath(path, inverterModules, 'Inverter'));

// Interleave batteries and inverters so the Home Page preview shows a mix of both
const allProducts = [];
const maxLength = Math.max(batteries.length, inverters.length);
for (let i = 0; i < maxLength; i++) {
  if (i < batteries.length) allProducts.push(batteries[i]);
  if (i < inverters.length) allProducts.push(inverters[i]);
}

const Catalog = ({ limit, showExploreButton, showSearch = false }) => {
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const sectionRef = useRef(null);
  const navigate = useNavigate();

  const filteredProducts = allProducts.filter(product => {
    const matchesCategory = filter === 'All' || product.category === filter;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const displayedProducts = limit ? filteredProducts.slice(0, limit) : filteredProducts;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.catalog-item', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
        y: 40,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out'
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [filter]);

  return (
    <section className="catalog-section section-padding" id="catalog" ref={sectionRef}>
      <div className="section-header">
        <span className="subtitle">Our Catalog</span>
        <h2>Explore Our <span className="text-gradient">Products</span></h2>
        <p>Browse through our extensive range of batteries and inverters.</p>
      </div>

      <div className="catalog-filters">
        {['All', 'Battery', 'Inverter'].map(category => (
          <button 
            key={category} 
            className={`filter-btn ${filter === category ? 'active' : ''}`}
            onClick={() => setFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {showSearch && (
        <div className="catalog-search">
          <input 
            type="text" 
            placeholder="Search for a specific model..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>
      )}

      <div className="catalog-grid">
        {displayedProducts.map((product, index) => (
          <div key={index} className="catalog-item">
            <div className="catalog-image-wrapper">
              <img src={product.image} alt={product.name} loading="lazy" className="catalog-image" />
            </div>
            <div className="catalog-content">
              <h3>{product.name}</h3>
              <p className="catalog-category">{product.category}</p>
              <a href="tel:+919039813822" className="btn-primary contact-btn">
                <FaPhoneAlt /> Contact Now
              </a>
            </div>
          </div>
        ))}
      </div>

      {showExploreButton && (
        <div className="explore-more-container" style={{ textAlign: 'center', marginTop: '4rem' }}>
          <button className="btn-primary" onClick={() => navigate('/products')} style={{ padding: '15px 40px', fontSize: '1.1rem' }}>
            Explore All Products
          </button>
        </div>
      )}
    </section>
  );
};

export default Catalog;
