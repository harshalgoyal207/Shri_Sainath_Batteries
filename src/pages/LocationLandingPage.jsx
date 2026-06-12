import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { 
  FaBatteryFull, FaSolarPanel, FaBolt, FaShieldAlt, FaCar, 
  FaPhoneAlt, FaWhatsapp, FaMapMarkerAlt, FaCheckCircle, FaAward, FaTruck, FaTools, FaInfoCircle
} from 'react-icons/fa';
import './LocationLandingPage.css';

// City definitions and display names
const cityMap = {
  morena: "Morena",
  gwalior: "Gwalior",
  ambah: "Ambah",
  banmore: "Banmore",
  joura: "Joura",
  sabalgarh: "Sabalgarh"
};

// Category definitions
const categoryMap = {
  "battery-shop": {
    name: "Battery Solutions",
    titlePattern: "Top Battery Dealers near me - {City} | Exide & Amaron",
    h1Pattern: "Best Battery Dealers near me in <span class='text-gradient'>{City}</span>",
    desc: "Shree Sainath Batteries is your premier battery supplier, dealer, and wholesaler in {City}. We provide 100% genuine tubular, flat plate, and home UPS batteries directly from Exide, Amaron, and Luminous at direct wholesale prices with free delivery. If you are searching for the 'best battery shop in {City}', 'battery dealer in {City}', or 'battery wholesaler in {City}', your search ends here. We offer a massive stock of tubular inverter batteries, home UPS batteries, and commercial batteries. With over 20 years of experience, we guarantee the most competitive rates and fastest paperless warranty resolutions in the region.",
    features: [
      "Authorized Dealer for Exide, Amaron, & Luminous",
      "Direct Battery Wholesaler & Distributor Rates",
      "Free Doorstep Delivery & Professional Setup in {City}",
      "Instant Paperless Warranty Support",
      "Wide Range of Tubular and Flat Plate Batteries",
      "Free Health Checkup for Old Batteries"
    ],
    faqs: [
      {
        q: "Who is the best battery wholesaler and dealer in {City}?",
        a: "Shree Sainath Batteries is widely recognized as the best battery shop, wholesaler, and dealer serving {City}. We offer certified factory-fresh batteries directly from leading brands like Exide, Amaron, and Luminous at unbeatable distributor rates."
      },
      {
        q: "Do you offer battery replacement and doorstep installation in {City}?",
        a: "Yes! Shree Sainath Batteries offers free doorstep battery delivery, quick replacement, and professional installation across {City} and surrounding areas. Our technicians ensure your setup is perfectly configured for maximum life."
      },
      {
        q: "Which battery is best for a home inverter in {City}?",
        a: "For {City}'s climate and power cut patterns, we highly recommend tall tubular batteries (like Exide InvaTubular or Luminous RedCharge) because they offer longer backup, faster recharge, and require very low maintenance compared to flat plate batteries."
      }
    ],
    schemaType: "BatteryShop"
  },
  "solar-panel-shop": {
    name: "Solar Solutions",
    titlePattern: "Best Solar Panel Shop in {City} | Rooftop Installation & Dealer",
    h1Pattern: "Best Solar Panel Shop in <span class='text-gradient'>{City}</span>",
    desc: "Switch to clean energy with the leading solar panel shop and solar dealer serving {City}. Shree Sainath Batteries provides complete end-to-end solar panel solutions, high-efficiency mono/poly panel mounting, and full net-metering subsidy support. If you're looking for 'rooftop solar {City}', 'solar dealer in {City}', or 'solar products in {City}', we are the most trusted authorized partners. We supply Luminous solar panels, solar inverters, solar batteries, and custom GI mounting structures. Save up to 90% on your electricity bills with our expert residential and commercial solar installations.",
    features: [
      "High-Efficiency Rooftop Solar Panel Installations",
      "Authorized Luminous Solar Panel & Inverter Dealer",
      "Complete Site Survey & Custom Structure Fabrication in {City}",
      "Government Solar Subsidy & Net-Metering Documentation Support",
      "Tier-1 Mono PERC and Polycrystalline Solar Panels",
      "Zero Down Payment Financing Options Available"
    ],
    faqs: [
      {
        q: "Which is the best company for rooftop solar panel installation in {City}?",
        a: "Shree Sainath Batteries is the premier solar dealer and company serving {City}. We provide high-performance Luminous solar panel systems, robust mounting structures, off-grid/on-grid solar inverters, and complete installation by certified technicians."
      },
      {
        q: "How much can I save with a home rooftop solar panel system in {City}?",
        a: "A professional rooftop solar installation from Shree Sainath Batteries can reduce your monthly grid electricity bills by up to 90% in {City}. We help you acquire maximum government subsidies to quicken your return on investment."
      },
      {
        q: "Do you provide off-grid and on-grid solar solutions in {City}?",
        a: "Yes, we provide both. On-grid systems are great for reducing electricity bills with net-metering, while off-grid systems with solar batteries are perfect for areas in {City} experiencing frequent power cuts."
      }
    ],
    schemaType: "SolarEnergySystemNode"
  },
  "inverter-shop": {
    name: "Inverter Solutions",
    titlePattern: "Top Inverter Battery Dealers in {City} near me",
    h1Pattern: "Top Inverter Battery Dealers in <span class='text-gradient'>{City}</span>",
    desc: "Never let sudden power cuts disrupt your life. Shree Sainath Batteries is the best inverter shop and authorized inverter dealer in {City}. We offer smart, noise-free pure sine wave home UPS setups and heavy-duty battery backups. As the premier 'inverter distributor {City}', 'UPS inverter dealer {City}', and 'home inverter shop {City}', we cater to all residential and commercial load requirements. From basic 900VA home inverters to heavy-duty 10KVA commercial UPS systems, we guarantee factory prices, free installation, and the best after-sales service in the region.",
    features: [
      "Authorized Luminous & Microtek Inverter Specialist",
      "Pure Sine Wave Technology for Sensitive Electronics",
      "Custom Load Calculation & Battery Matching in {City}",
      "Rapid Charging and Noiseless Home UPS Backups",
      "Heavy Duty Commercial Inverters and Three-Phase UPS",
      "Smart WiFi-Enabled Inverters Available"
    ],
    faqs: [
      {
        q: "Where can I find the best inverter dealer and shop in {City}?",
        a: "Shree Sainath Batteries is the top authorized dealer, distributor, and shop for Luminous and Microtek inverters serving {City}. We stock a vast inventory of pure sine wave home UPS and high-capacity tubular batteries at wholesale rates."
      },
      {
        q: "How do I choose the right inverter and battery size for my house in {City}?",
        a: "Our experts at Shree Sainath Batteries provide a free power load analysis to determine the exact inverter capacity (VA) and battery backup hours (Ah) required for your electrical appliances in {City}. Contact us to get a personalized quote."
      },
      {
        q: "Is a Pure Sine Wave inverter better than a Square Wave inverter?",
        a: "Absolutely. Pure Sine Wave inverters provide clean grid-like power, which prevents humming noises in fans and protects sensitive electronics like TVs, computers, and refrigerators from damage in {City}."
      }
    ],
    schemaType: "InverterStore"
  },
  "ac-stabilizer-shop": {
    name: "AC Stabilizers",
    titlePattern: "Best AC Stabilizer Dealer in {City} | Voltage Stabilizer Shop",
    h1Pattern: "Best AC Stabilizer Shop in <span class='text-gradient'>{City}</span>",
    desc: "Protect your high-end cooling systems and home appliances from severe grid voltage swings. As the premier AC stabilizer shop and voltage stabilizer dealer serving {City}, we supply heavy-duty digital stabilizers at factory direct rates. We are the trusted 'stabilizer shop {City}' and 'AC stabilizer dealer {City}' for Blue Bird, Luminous, and Microtek. Don't let low voltage or sudden high voltage spikes ruin your expensive air conditioners or refrigerators. We stock mainline stabilizers, AC stabilizers, and TV stabilizers with smart time delay systems.",
    features: [
      "Authorized Blue Bird & Luminous Stabilizer Dealer",
      "Intelligent High/Low Voltage Cut-off Protection",
      "Digital Real-Time Voltage Monitoring Displays",
      "Built-in Smart Time Delay for AC Compressor Safety in {City}",
      "Mainline Stabilizers for Entire Home Protection",
      "Copper Wound Heavy Duty Transformers"
    ],
    faqs: [
      {
        q: "Why do I need a digital AC voltage stabilizer for my home in {City}?",
        a: "Grid voltage fluctuations in {City} can cause severe, irreversible damage to your air conditioner's expensive compressor. An automatic stabilizer from Shree Sainath Batteries safeguards your AC by delivering a constant, safe flow of electricity."
      },
      {
        q: "Which are the best brands of stabilizers available in {City}?",
        a: "Shree Sainath Batteries is the authorized direct dealer and wholesaler for Blue Bird and Luminous digital stabilizers in the district, ensuring maximum protection and a full factory replacement warranty."
      }
    ],
    schemaType: "StabilizerDealer"
  },
  "automotive-battery-shop": {
    name: "Automotive Batteries",
    titlePattern: "Exide & Amaron Car & SUV's Batteries in {City} near me",
    h1Pattern: "Car & SUV Battery Shop in <span class='text-gradient'>{City}</span>",
    desc: "Get premium cranking power for your vehicle. Shree Sainath Batteries is the top automotive battery shop and car battery dealer serving {City}. We supply durable, maintenance-free vehicle batteries with free on-site fitting. If you need a 'car battery dealer {City}', 'bike battery dealer {City}', or 'truck battery {City}', we have the complete range. We are authorized partners for Exide, Amaron, SF Sonic, and Tata Green. Our technicians will test your old battery, check your alternator charging rate, and install the new battery directly at your location.",
    features: [
      "Direct Exide & Amaron Car Battery Dealer",
      "Bike, SUV, Tractor, and Heavy Truck Battery Stockists",
      "Free Doorstep Delivery & Instant Roadside Fitting in {City}",
      "Best Exchange Value for Old Scrap Batteries",
      "Advanced AGM and Maintenance-Free (MF) Batteries",
      "Free Alternator and Cranking Voltage Testing"
    ],
    faqs: [
      {
        q: "Which is the best shop to buy a car or tractor battery in {City}?",
        a: "Shree Sainath Batteries is the premier automotive battery shop serving {City}. We are direct partners with Exide, Amaron, SF Sonic, and Tata Green, offering factory-fresh batteries with direct paperless brand warranty."
      },
      {
        q: "How do I claim a warranty on my vehicle battery in {City}?",
        a: "With Shree Sainath Batteries, claiming a warranty is 100% paperless and instant. Simply bring your vehicle or battery to us, or contact our helpline, and we will handle the official brand replacement process in {City} immediately."
      },
      {
        q: "Do you provide roadside battery assistance or jumpstarts in {City}?",
        a: "Yes! If your car breaks down due to a dead battery in {City}, just give us a call. We offer rapid doorstep delivery and roadside installation services to get you back on the road."
      }
    ],
    schemaType: "AutoBatteryDealer"
  }
};

const LocationLandingPage = ({ category: propCategory }) => {
  const { city } = useParams();
  const navigate = useNavigate();

  const activeCityKey = city ? city.toLowerCase() : "morena";
  const activeCategoryKey = propCategory ? propCategory.toLowerCase() : "battery-shop";

  const cityName = cityMap[activeCityKey];
  const categoryData = categoryMap[activeCategoryKey];

  // Redirect to home if city or category is invalid
  useEffect(() => {
    if (!cityName || !categoryData) {
      navigate('/');
    }
  }, [cityName, categoryData, navigate]);

  if (!cityName || !categoryData) {
    return null;
  }

  const pageTitle = categoryData.titlePattern.replace("{City}", cityName);
  const pageH1 = categoryData.h1Pattern.replace("{City}", cityName);
  const pageDesc = categoryData.desc.replace("{City}", cityName);
  
  // Format features and FAQs with the city name
  const formattedFeatures = categoryData.features.map(f => f.replace("{City}", cityName));
  const formattedFaqs = categoryData.faqs.map(faq => ({
    q: faq.q.replace("{City}", cityName),
    a: faq.a.replace("{City}", cityName)
  }));

  const canonicalUrl = `https://shreesainathbatteries.com/${activeCategoryKey}-in-${activeCityKey}`;

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Shree Sainath Batteries",
    "image": "https://shreesainathbatteries.com/favicon.jpeg",
    "telephone": "+919039813822",
    "url": canonicalUrl,
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "KK Gupta Ke Bagal Se, Mill Area Road, Morena",
      "addressLocality": "Morena",
      "addressRegion": "Madhya Pradesh",
      "postalCode": "476001",
      "addressCountry": "IN"
    },
    "areaServed": [
      { "@type": "AdministrativeArea", "name": cityName },
      { "@type": "AdministrativeArea", "name": "Morena" }
    ],
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 26.495,
      "longitude": 77.992
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      "opens": "09:00",
      "closes": "21:00"
    }
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://shreesainathbatteries.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": `${categoryData.name} in ${cityName}`,
        "item": canonicalUrl
      }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": formattedFaqs.map(faq => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a
      }
    }))
  };

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activeCityKey, activeCategoryKey]);

  const getCategoryIcon = () => {
    switch (activeCategoryKey) {
      case "battery-shop": return <FaBatteryFull />;
      case "solar-panel": return <FaSolarPanel />;
      case "inverter-dealer": return <FaBolt />;
      case "ac-stabilizer": return <FaShieldAlt />;
      case "automotive-battery": return <FaCar />;
      default: return <FaBatteryFull />;
    }
  };

  return (
    <div className="local-landing-page">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDesc} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDesc} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">
          {JSON.stringify(localBusinessSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
      </Helmet>

      {/* Local Page Hero */}
      <section className="local-hero">
        <div className="local-hero-bg">
          <div className="local-glow g1"></div>
          <div className="local-glow g2"></div>
        </div>
        <div className="local-hero-container">
          <div className="local-hero-content">
            <div className="local-badge-row">
              <span className="local-badge"><FaMapMarkerAlt /> Serving {cityName}</span>
              <span className="local-badge finance">0% Down Payment Finance Available</span>
            </div>
            <h1 dangerouslySetInnerHTML={{ __html: pageH1 }}></h1>
            <p className="local-hero-desc">{pageDesc}</p>
            
            <div className="local-hero-ctas">
              <a href="tel:+919039813822" className="btn-primary"><FaPhoneAlt /> Call Local Helpline</a>
              <a href={`https://wa.me/919039813822?text=Hi%20Shree%20Sainath%20Batteries,%20I%20am%20from%20${cityName}%20and%20looking%20for%20${categoryData.name}`} target="_blank" rel="noreferrer" className="btn-secondary whatsapp-btn"><FaWhatsapp /> WhatsApp Quote</a>
            </div>
          </div>
          <div className="local-hero-visual">
            <div className="visual-card glass">
              <span className="visual-icon-box">{getCategoryIcon()}</span>
              <h3>Authorized Partner</h3>
              <p>Certified distributor for Luminous, Exide, Amaron, Microtek, and Blue Bird.</p>
              <div className="brands-mini-grid">
                <span>Exide</span>
                <span>Amaron</span>
                <span>Luminous</span>
                <span>Microtek</span>
                <span>Blue Bird</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Core Value Features Section */}
      <section className="local-features-section section-padding">
        <div className="section-header">
          <span className="subtitle">Premium Quality Services</span>
          <h2>Top Rated Power Hub Serving <span className="text-gradient">{cityName}</span></h2>
          <p>Why domestic, commercial, and agricultural clients in {cityName} prefer Shree Sainath Batteries for their energy needs.</p>
        </div>

        <div className="local-features-grid">
          {formattedFeatures.map((feature, idx) => (
            <div key={idx} className="local-feature-card">
              <span className="feature-check-icon"><FaCheckCircle /></span>
              <p>{feature}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Deep Dive Content Section for SEO */}
      <section className="seo-content-section section-padding">
        <div className="seo-content-container">
          <h2>Why Choose Our {categoryData.name} in {cityName}?</h2>
          <p>
            Finding reliable and durable power backup solutions or automotive batteries is critical. At Shree Sainath Batteries, we pride ourselves on being the foremost destination for <strong>{categoryData.name.toLowerCase()} in {cityName}</strong>. 
            Whether you need a high-capacity tubular battery for your home inverter, an advanced solar panel setup for your rooftop, or a maintenance-free car battery, our vast inventory ensures you get exactly what you need.
          </p>
          <div className="seo-text-grid">
            <div className="seo-text-box">
              <FaAward className="seo-icon" />
              <h3>100% Genuine Products</h3>
              <p>We source directly from manufacturing giants like Exide, Amaron, Luminous, and Microtek. This ensures you receive factory-fresh products with valid serial numbers and full paperless warranty protection.</p>
            </div>
            <div className="seo-text-box">
              <FaTools className="seo-icon" />
              <h3>Expert Installation in {cityName}</h3>
              <p>Our team of certified technicians provides seamless, free doorstep installation across {cityName}. We ensure proper terminal greasing, water level checks, and load balancing for maximum product lifespan.</p>
            </div>
            <div className="seo-text-box">
              <FaInfoCircle className="seo-icon" />
              <h3>Wholesale Pricing</h3>
              <p>As a leading authorized distributor, we bypass the middlemen. This allows us to pass massive savings directly to you, offering the best {categoryData.name.toLowerCase()} prices in the entire {cityName} district.</p>
            </div>
          </div>
          <p className="seo-closing-text">
            Don't compromise on your power needs. Call our local {cityName} helpline today for a free consultation or drop by our main showroom for an exclusive demonstration of the latest {categoryData.name.toLowerCase()} technologies.
          </p>
        </div>
      </section>

      {/* Localized FAQ Accordion */}
      <section className="local-faq-section section-padding">
        <div className="section-header">
          <span className="subtitle">FAQ</span>
          <h2>Frequently Asked <span className="text-gradient">Questions in {cityName}</span></h2>
          <p>Commonly asked questions regarding batteries, inverters, solar setups, and stabilizers in the {cityName} region.</p>
        </div>

        <div className="local-faq-list">
          {formattedFaqs.map((faq, idx) => (
            <div key={idx} className="local-faq-card glass">
              <h4>{faq.q}</h4>
              <p>{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Localized Contact & Location Trust Segment */}
      <section className="local-trust-section section-padding">
        <div className="local-trust-card glass">
          <div className="trust-info">
            <h2>Authorized Showroom & Distribution Center</h2>
            <p>We are centrally located in Morena, providing free rapid doorstep shipping, replacement, and warranty services directly to {cityName} and nearby locations.</p>
            <div className="trust-points">
              <div className="t-point"><FaTruck /> <span>Free Shipping & Delivery to {cityName}</span></div>
              <div className="t-point"><FaAward /> <span>20+ Years Trusted Brand Experience</span></div>
              <div className="t-point"><FaTools /> <span>Free Installation & Support</span></div>
            </div>
            <div className="trust-ctas">
              <a href="tel:+919039813822" className="btn-primary"><FaPhoneAlt /> Call Showroom</a>
              <Link to="/" className="btn-secondary">Explore Main Site</Link>
            </div>
          </div>
          <div className="trust-showroom-card">
            <div className="showroom-address">
              <FaMapMarkerAlt />
              <div>
                <h4>Main Showroom Address</h4>
                <p>KK Gupta Ke Bagal Se, Mill Area Road, Morena, Madhya Pradesh – 476001</p>
                <a href="https://maps.app.goo.gl/oNXABWHTYL4fE4hr5" target="_blank" rel="noreferrer" className="get-directions-btn">Get Map Directions</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEO Internal Linking Hub */}
      <section className="local-linking-hub section-padding">
        <div className="section-header">
          <span className="subtitle">Explore Other Service Zones</span>
          <h2>Our Local <span className="text-gradient">Service Locations</span></h2>
          <p>Select your location and find authorized energy, inverter, stabilizer, and solar panel shops near you.</p>
        </div>

        <div className="linking-grid">
          {Object.keys(cityMap).map((cityKey) => (
            <div key={cityKey} className="linking-city-col">
              <h4>{cityMap[cityKey]} Links</h4>
              <div className="city-links">
                {Object.keys(categoryMap).map((catKey) => (
                  <Link key={catKey} to={`/${catKey}-in-${cityKey}`} className="city-link">
                    {categoryMap[catKey].name} in {cityMap[cityKey]}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default LocationLandingPage;
