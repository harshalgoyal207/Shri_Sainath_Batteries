import { getOptimizedCloudinaryUrl } from '../utils/cloudinary';
import './BrandMarquee.css';

const brands = [
  { name: 'EXIDE', logo: 'https://res.cloudinary.com/djg55ja8s/image/upload/v1778953155/exide_cpguex.png' },
  { name: 'AMARON', logo: 'https://res.cloudinary.com/djg55ja8s/image/upload/v1778953156/amaron_zosi2v.png' },
  { name: 'LUMINOUS', logo: 'https://res.cloudinary.com/djg55ja8s/image/upload/v1778953155/Luminous_lucohn.jpg' },
  { name: 'BLUE BIRD', logo: 'https://res.cloudinary.com/djg55ja8s/image/upload/v1778953155/blue_bird_qg8czi.jpg' },
  { name: 'MICROTEK', logo: 'https://res.cloudinary.com/djg55ja8s/image/upload/v1778953156/microtek_blseth.jpg' }
];

const BrandMarquee = () => {
  return (
    <section className="brand-marquee">
      <div className="marquee-container">
        <div className="marquee-content">
          {brands.concat(brands).concat(brands).map((brand, index) => (
            <div key={index} className="brand-item">
              <div className="brand-logo-wrapper">
                <img 
                  src={getOptimizedCloudinaryUrl(brand.logo, 150)} 
                  alt={brand.name} 
                  className="brand-logo" 
                  loading="lazy"
                />
              </div>
              <span>{brand.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandMarquee;
