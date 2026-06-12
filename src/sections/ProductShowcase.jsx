import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaBolt, FaSolarPanel, FaCar, FaBatteryFull, FaShieldAlt, FaTimes } from 'react-icons/fa';
import { getOptimizedCloudinaryUrl } from '../utils/cloudinary';
import batteryImg from '../assets/photos_optimized/batteryproduct.png';
import stabilizerImg from '../assets/photos_optimized/acstablizerproduct.png';
import automotiveImg from '../assets/photos_optimized/automotivebatteryproduct.png';
import solarImg from '../assets/photos_optimized/solarpanelproduct.png';
import inverterImg from '../assets/photos_optimized/inverterproduct.png';
import './ProductShowcase.css';

gsap.registerPlugin(ScrollTrigger);

const companyLogos = {
  'Exide': 'https://res.cloudinary.com/djg55ja8s/image/upload/v1778953155/exide_cpguex.png',
  'Amaron': 'https://res.cloudinary.com/djg55ja8s/image/upload/v1778953156/amaron_zosi2v.png',
  'Luminous': 'https://res.cloudinary.com/djg55ja8s/image/upload/v1778953155/Luminous_lucohn.jpg',
  'Blue Bird': 'https://res.cloudinary.com/djg55ja8s/image/upload/v1778953155/blue_bird_qg8czi.jpg',
  'Microtek': 'https://res.cloudinary.com/djg55ja8s/image/upload/v1778953156/microtek_blseth.jpg'
};

const categories = [
  { 
    title: 'Battery', 
    icon: <FaBatteryFull />, 
    image: batteryImg,
    desc: 'High-performance tubular & flat plate batteries for long-lasting power.',
    fullDesc: (
      <div className="full-description">
        <p>As the Best Battery Distributor In Morena and top Battery Supplier In Morena, we provide a wide range of batteries designed for Indian power conditions. Whether you need a Home Battery Dealer Morena or Commercial Battery Dealer Morena, we have you covered.</p>
        <h4>What we offer:</h4>
        <ul>
          <li><strong>Tubular Battery Dealer Morena:</strong> Batteries that bounce back even after frequent power cuts.</li>
          <li><strong>Low Maintenance:</strong> High-quality alloy grids that reduce water topping frequency.</li>
          <li><strong>Battery Installation Morena:</strong> Professional setup to ensure maximum battery life.</li>
        </ul>
        <p><strong>Our Brands:</strong> As a premier Luminous Battery Morena dealer and Exide Battery Dealer Morena, you get 100% genuine products with warranty support.</p>
      </div>
    ),
    companies: ['Exide', 'Amaron', 'Luminous'],
    color: '#25D366'
  },
  { 
    title: 'AC Stabilizer', 
    icon: <FaShieldAlt />, 
    image: stabilizerImg,
    desc: 'Advanced digital stabilizers to protect your AC from voltage swings.',
    fullDesc: (
      <div className="full-description">
        <p>As the Best AC Stabilizer Dealer Morena, we understand voltage fluctuations can severely damage your air conditioner's compressor. Our range of stabilizers ensures a constant and safe voltage flow.</p>
        <h4>Key Features:</h4>
        <ul>
          <li><strong>Intelligent Time Delay:</strong> Protects the compressor from frequent restarts.</li>
          <li><strong>Home Stabilizer Morena:</strong> Real-time monitoring of input and output voltage for residential use.</li>
          <li><strong>Commercial Stabilizer Morena:</strong> Automatically disconnects power during dangerous voltage levels for businesses.</li>
        </ul>
        <p>Trust Blue Bird and Luminous for the ultimate AC Voltage Stabilizer Morena protection.</p>
      </div>
    ),
    companies: ['Blue Bird', 'Luminous'],
    color: '#0066FF'
  },
  { 
    title: 'Automotive battery', 
    subtitle: '(Car Battery, Tractor Battery, Bike Battery)',
    icon: <FaCar />, 
    image: automotiveImg,
    desc: 'Heavy-duty maintenance-free batteries for all vehicle types.',
    fullDesc: (
      <div className="full-description">
        <p>Welcome to the top Automotive Battery Shop Morena. We are the premier Car Battery Dealer Morena and Bike Battery Dealer Morena, delivering the highest cranking power for your vehicles.</p>
        <h4>Service Highlights:</h4>
        <ul>
          <li><strong>Automotive Battery Replacement Morena:</strong> We install your new battery for free at our shop.</li>
          <li><strong>Two Wheeler Battery Morena:</strong> Get the best value for your old bike battery.</li>
          <li><strong>Four Wheeler Battery Morena:</strong> Quick on-site assistance for car battery issues.</li>
        </ul>
        <p>Available for Cars, SUVs, and Bikes. Get your Exide Car Battery Morena or Amaron Car Battery Morena from us today.</p>
      </div>
    ),
    companies: ['Exide', 'Amaron'],
    color: '#FF4400'
  },
  { 
    title: 'Solar Panel', 
    icon: <FaSolarPanel />, 
    image: solarImg,
    desc: 'Complete solar rooftop solutions for homes and businesses.',
    fullDesc: (
      <div className="full-description">
        <p>As the Best Solar Panel Shop In Morena, we provide complete Solar Energy Solutions Morena. Switch to clean energy with the top Solar Dealer In Morena and Solar Panel Wholesaler Morena.</p>
        <h4>Our Process:</h4>
        <ul>
          <li><strong>Residential Solar Morena:</strong> Expert analysis of your rooftop for optimal panel placement.</li>
          <li><strong>Commercial Solar Morena:</strong> High-quality structures and grid-tie/off-grid setups for businesses.</li>
          <li><strong>Solar Installation Morena:</strong> We help with net-metering and government subsidies.</li>
        </ul>
        <p>As a leading Luminous Solar Panel Morena distributor, we offer the best-in-class efficiency and durability.</p>
      </div>
    ),
    companies: ['Luminous'],
    color: '#FFCC00'
  },
  { 
    title: 'Inverter', 
    icon: <FaBolt />, 
    image: inverterImg,
    desc: 'Smart sine wave inverters for noise-free and reliable backup.',
    fullDesc: (
      <div className="full-description">
        <p>Experience uninterrupted Power Backup Solutions Morena. As the Best Inverter Dealer In Morena and top Inverter Wholesaler In Morena, we provide smart sine wave inverters for your home.</p>
        <h4>Why choose our inverters:</h4>
        <ul>
          <li><strong>Best Home UPS Morena:</strong> Quick battery recharge even at low input voltage.</li>
          <li><strong>Smart Inverter Morena:</strong> Pure sine wave technology for a peaceful environment.</li>
          <li><strong>Inverter Installation Morena:</strong> Easy manual bypass and professional setup.</li>
        </ul>
        <p>We are the top Luminous Dealer In Morena and authorized Microtek Distributor In Morena, offering premium Luminous Inverter Morena units.</p>
      </div>
    ),
    companies: ['Luminous', 'Microtek'],
    color: '#00D1FF'
  }
];

const ProductShowcase = () => {
  const sectionRef = useRef(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.product-card', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out'
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (selectedProduct) {
      document.body.style.overflow = 'hidden';
      document.body.classList.add('modal-open');
    } else {
      document.body.style.overflow = 'unset';
      document.body.classList.remove('modal-open');
    }
    return () => {
      document.body.style.overflow = 'unset';
      document.body.classList.remove('modal-open');
    };
  }, [selectedProduct]);

  const handleCardClick = (product) => {
    setSelectedProduct(product);
  };

  return (
    <section className="product-showcase section-padding" id="products" ref={sectionRef}>
      <div className="section-header">
        <span className="subtitle">Premium Range</span>
        <h2>Our Premium <span className="text-gradient">Products</span></h2>
        <p>Explore our high-performance energy products designed for efficiency and reliability.</p>
      </div>

      <div className="products-grid">
        {categories.map((item, index) => (
          <div 
            key={index} 
            className="product-card tilt-card clickable"
            onClick={() => handleCardClick(item)}
          >
            <div className="card-inner" style={{'--accent-color': item.color}}>
              <div className="card-glow"></div>
              <div className="card-icon">
                {item.icon}
              </div>
              <h3>{item.title}</h3>
              {item.subtitle && <span className="card-subtitle">{item.subtitle}</span>}
              <p>{item.desc}</p>
              <div className="brand-tags">
                {item.companies.map((brand, bIdx) => (
                  <span key={bIdx} className="brand-tag">
                    <img 
                      src={getOptimizedCloudinaryUrl(companyLogos[brand], 100)} 
                      alt={brand} 
                      className="tag-logo" 
                      loading="lazy"
                    />
                    {brand}
                  </span>
                ))}
              </div>
              <div className="card-actions">
                <button className="btn-enquire">Contact Now</button>
                <button className="btn-details">View Details</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedProduct && (
        <div className="modal-overlay" onClick={() => setSelectedProduct(null)} data-lenis-prevent>
          <div className="modal-content" onClick={e => e.stopPropagation()} data-lenis-prevent>
            <button className="modal-close" onClick={() => setSelectedProduct(null)}>
              <FaTimes />
            </button>
            <div className="modal-body">
              <div className="modal-info">
                <h2>{selectedProduct.title}</h2>
                <div className="modal-desc">
                  {selectedProduct.fullDesc}
                </div>
                <div className="highlighted-brands">
                  <h3>Our Top Brands:</h3>
                  <div className="brands-list">
                    {selectedProduct.companies.map((brand, index) => (
                      <div key={index} className="highlight-brand">
                        <img 
                          src={getOptimizedCloudinaryUrl(companyLogos[brand], 100)} 
                          alt={brand} 
                          className="highlight-logo" 
                        />
                        <span>{brand}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="modal-cta">
                  <a href="tel:+919039813822" className="btn-primary btn-call-now">
                    Contact Now
                  </a>
                </div>
              </div>
              <div className="modal-images">
                <div className="modal-image-container single-image">
                  <img 
                    src={getOptimizedCloudinaryUrl(selectedProduct.image, 1000)} 
                    alt={selectedProduct.title} 
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ProductShowcase;
