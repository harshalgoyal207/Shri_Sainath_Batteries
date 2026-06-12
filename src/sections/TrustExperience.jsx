import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaUserCheck, FaAward, FaBuilding, FaHandshake } from 'react-icons/fa';
import './TrustExperience.css';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 20, suffix: '+', label: 'Years of Experience', icon: <FaAward /> },
  { value: 25000, suffix: '+', label: 'Happy Customers', icon: <FaUserCheck /> },
  { value: 150000, suffix: '+', label: 'Products Sold', icon: <FaBuilding /> },
  { value: 24, suffix: '/7', label: 'Service Support', icon: <FaHandshake /> },
];

const TrustExperience = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      stats.forEach((_, i) => {
        gsap.from(`.stat-card-${i}`, {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
          scale: 0.8,
          opacity: 0,
          duration: 0.8,
          delay: i * 0.1,
          ease: 'back.out(1.7)'
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="trust-experience section-padding" ref={sectionRef}>
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className={`stat-card stat-card-${index}`}>
            <div className="stat-icon-wrapper">
              <div className="stat-icon">{stat.icon}</div>
              <div className="icon-glow"></div>
            </div>
            <div className="stat-info">
              <h2 className="stat-value">{stat.value}{stat.suffix}</h2>
              <p className="stat-label">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TrustExperience;
