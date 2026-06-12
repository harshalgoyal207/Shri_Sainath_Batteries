import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { FaArrowRight, FaWhatsapp, FaPhoneAlt } from 'react-icons/fa';
import hero1 from '../assets/photos_optimized/hero.webp';
import './Hero.css';

const Hero = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const contentRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        y: 100,
        opacity: 0,
        duration: 1,
        ease: 'power4.out',
        delay: 0.5
      });
      
      gsap.from(contentRef.current.children, {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        delay: 0.8
      });

      gsap.from(imageRef.current, {
        scale: 0.8,
        opacity: 0,
        duration: 1.5,
        ease: 'elastic.out(1, 0.5)',
        delay: 1
      });

      // Floating animation for images
      gsap.to('.hero-floating-img', {
        y: 20,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" id="hero" ref={heroRef}>
      <div className="hero-background">
        <div className="energy-particles"></div>
        <div className="glow-sphere s1"></div>
        <div className="glow-sphere s2"></div>
      </div>

      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-badges">
            <div className="hero-badge">
              <span className="pulse"></span>
              Premium Energy Solutions
            </div>
            <div className="hero-badge finance">
              <span className="pulse yellow"></span>
              0% Down Payment Finance Available
            </div>
          </div>
          <h1 ref={titleRef}>
            <span className="text-gradient">Best Battery Shop In Morena</span> & Top Inverter Dealer
          </h1>
          <div className="hero-text-wrapper" ref={contentRef}>
            <p className="hero-subheadline">
              Welcome to Shree Sainath Batteries Morena. Recognized as the Best Battery Wholesaler In Morena, Best Inverter Shop In Morena, and the Best Solar Panel Shop In Morena. We provide top-tier power and energy solutions.
            </p>
            <div className="hero-ctas">
              <a href="tel:+919039813822" className="btn-primary">
                Get Best Price <FaArrowRight />
              </a>
              <div className="hero-quick-contact">
                <a href="https://wa.me/919039813822" className="hero-contact-icon wa">
                  <FaWhatsapp />
                </a>
                <a href="tel:+919039813822" className="hero-contact-icon call">
                  <FaPhoneAlt />
                </a>
              </div>
            </div>
            <div className="hero-trust">
              <div className="trust-item">
                <strong>20+</strong>
                <span>Years of Exp.</span>
              </div>
              <div className="trust-divider"></div>
              <div className="trust-item">
                <strong>50000+</strong>
                <span>Happy Customers</span>
              </div>
              <div className="trust-divider"></div>
              <div className="trust-item">
                <strong>150000+</strong>
                <span>Products Sold</span>
              </div>
              <div className="trust-divider"></div>
              <div className="trust-item">
                <strong>24/7</strong>
                <span>Service Support</span>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-visual" ref={imageRef}>
          <div className="visual-container">
            <div className="product-frame main-product hero-floating-img">
               <img 
                 src={hero1} 
                 alt="Shree Sainath Batteries Premium Showroom" 
                 className="hero-img" 
                 fetchpriority="high" 
               />
            </div>
          </div>
          
          <div className="energy-lines-container">
            <div className="line l1"></div>
            <div className="line l2"></div>
            <div className="line l3"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
