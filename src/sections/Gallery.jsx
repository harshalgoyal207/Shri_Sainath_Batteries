import g1 from '../assets/photos_optimized/Our Showroom1.webp';
import g2 from '../assets/photos_optimized/Our Showroom2.webp';
import g3 from '../assets/photos_optimized/Our Showroom3.webp';
import g4 from '../assets/photos_optimized/Our Showroom4.webp';
import g5 from '../assets/photos_optimized/Our Showroom5.webp';
import g6 from '../assets/photos_optimized/Our Showroom6.webp';
import './Gallery.css';

const images = [
  { src: g1, title: 'Main Showroom' },
  { src: g2, title: 'Battery Inventory' },
  { src: g3, title: 'Certificate' },
  { src: g4, title: 'Inverter Inventory' },
  { src: g5, title: 'Inside View' },
  { src: g6, title: 'Trophy' }
];

const Gallery = () => {
  return (
    <section className="gallery section-padding">
      <div className="section-header">
        <span className="subtitle">Visual Tour</span>
        <h2>Our <span className="text-gradient">Showroom</span> & Projects</h2>
        <p>A glimpse into our high-tech showroom and successful energy installations in Morena.</p>
      </div>

      <div className="gallery-grid">
        {images.map((img, index) => (
          <div key={index} className={`gallery-item item-${index}`}>
            <img 
              src={img.src} 
              alt={img.title} 
              className="gallery-img" 
              loading="lazy"
            />
            <div className="img-overlay">
              <span>{img.title}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
