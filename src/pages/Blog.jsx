import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FaCalendarAlt, FaUser, FaChevronRight, FaArrowLeft, FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';
import blogBatteryImg from '../assets/photos_optimized/blog_battery.png';
import blogSolarImg from '../assets/photos_optimized/blog_solar.png';
import blogInverterImg from '../assets/photos_optimized/blog_inverter.png';
import './Blog.css';

const blogPosts = [
  {
    id: "best-inverter-battery-for-home",
    title: "Best Inverter Battery For Home",
    excerpt: "Discover the top inverter battery choices for Indian homes. Compare tubular vs flat plate batteries, and see why Exide and Luminous dominate the market.",
    date: "May 18, 2026",
    author: "Shree Sainath Editorial",
    category: "Inverter Guides",
    readTime: "5 Min Read",
    image: blogBatteryImg,
    content: (
      <div className="blog-article-content">
        <p>Choosing the best inverter battery for your home is essential for uninterrupted power backup during long outages. In this guide, we explore why tall tubular batteries are the top recommendation for Indian households.</p>
        <h2>1. Why Tubular Batteries?</h2>
        <p>Tubular batteries are designed with a unique tube-like structure that safely stores active chemicals. This design ensures highly efficient power discharge and incredibly long life, easily lasting 5-7 years with basic maintenance. Popular models like Exide InvaTubular and Luminous RedCharge series are household favorites in Morena.</p>
        <h2>2. Sizing Your Battery</h2>
        <p>For a standard 2BHK home running fans, lights, and a TV, a 150Ah or 200Ah battery is ideal. This provides 4-6 hours of seamless backup depending on the load.</p>
      </div>
    )
  },
  {
    id: "how-to-increase-battery-life",
    title: "How To Increase Battery Life",
    excerpt: "Practical tips to extend your inverter and car battery life. Learn about water topping, terminal cleaning, and ideal load balancing.",
    date: "May 16, 2026",
    author: "Battery Experts",
    category: "Battery Guides",
    readTime: "4 Min Read",
    image: blogBatteryImg,
    content: (
      <div className="blog-article-content">
        <p>Batteries are significant investments. Extending their life saves you money and hassle. Here are pro tips from Shree Sainath Batteries to keep your battery healthy.</p>
        <h2>1. Regular Distilled Water Topping</h2>
        <p>Check the water level indicators monthly. Always use pure distilled water, never tap water, which contains minerals that destroy the internal plates.</p>
        <h2>2. Clean the Terminals</h2>
        <p>Carbon buildup and sulfation on battery terminals obstruct current flow. Clean them with a mix of baking soda and hot water, then apply petroleum jelly.</p>
      </div>
    )
  },
  {
    id: "tubular-battery-vs-normal-battery",
    title: "Tubular Battery vs Normal Battery",
    excerpt: "Confused between tubular and flat plate batteries? Read our comprehensive comparison to make the right purchase for your inverter.",
    date: "May 12, 2026",
    author: "Shree Sainath Editorial",
    category: "Battery Guides",
    readTime: "6 Min Read",
    image: blogBatteryImg,
    content: (
      <div className="blog-article-content">
        <p>When buying an inverter battery, you are faced with a choice: Tubular or Normal (Flat Plate). Here is the breakdown.</p>
        <h2>Tubular Batteries</h2>
        <p>Tubular batteries are tall, heavier, and more expensive. However, they are built for areas with long and frequent power cuts. They have a lifespan of up to 7 years and require very low maintenance.</p>
        <h2>Normal (Flat Plate) Batteries</h2>
        <p>Flat plate batteries are cheaper and charge faster. They are suitable for areas with rare, short power cuts. Their lifespan is typically 3-4 years and they require frequent water topping.</p>
      </div>
    )
  },
  {
    id: "which-battery-is-best-for-home-inverter",
    title: "Which Battery Is Best For Home Inverter",
    excerpt: "We analyze the top battery brands available in Morena, comparing Exide, Amaron, and Luminous to crown the best battery for home inverters.",
    date: "May 10, 2026",
    author: "Shree Sainath Editorial",
    category: "Inverter Guides",
    readTime: "7 Min Read",
    image: blogInverterImg,
    content: (
      <div className="blog-article-content">
        <p>The best battery depends entirely on your usage pattern, budget, and local climate. We consistently recommend 150Ah Tall Tubular batteries for standard homes.</p>
        <h2>Top Brands</h2>
        <p>1. <strong>Exide InvaTubular:</strong> Unmatched durability and excellent warranty terms.<br/>
           2. <strong>Luminous RedCharge:</strong> Highly reliable and perfectly paired with Luminous inverters.<br/>
           3. <strong>Amaron Current:</strong> Zero maintenance features and stylish design.</p>
      </div>
    )
  },
  {
    id: "best-solar-system-for-home",
    title: "Best Solar System For Home",
    excerpt: "Explore on-grid and off-grid solar systems. Learn which rooftop solar panel setup provides the best ROI for your house.",
    date: "May 5, 2026",
    author: "Solar Energy Council",
    category: "Solar Guides",
    readTime: "8 Min Read",
    image: blogSolarImg,
    content: (
      <div className="blog-article-content">
        <p>Solar energy is the future. For homes in Morena, reducing electricity bills is easier than ever with Luminous Solar solutions.</p>
        <h2>On-Grid Solar Systems</h2>
        <p>These systems are connected to the main electricity grid. You use solar power during the day and send excess power back to the grid, reducing your bill to near zero via Net Metering.</p>
        <h2>Off-Grid Solar Systems</h2>
        <p>These rely on solar batteries to store power. They are ideal for areas with frequent power outages, as they function completely independently of the grid.</p>
      </div>
    )
  },
  {
    id: "signs-your-car-battery-needs-replacement",
    title: "Signs Your Car Battery Needs Replacement",
    excerpt: "Don't get stranded! Learn the early warning signs of a dying car battery and when to visit your local automotive battery dealer.",
    date: "April 28, 2026",
    author: "Auto Expert",
    category: "Automotive Battery Tips",
    readTime: "5 Min Read",
    image: blogBatteryImg,
    content: (
      <div className="blog-article-content">
        <p>A dead car battery can ruin your day. Watch out for these crucial signs:</p>
        <h2>1. Slow Engine Crank</h2>
        <p>If your car takes longer than usual to start, the battery is losing its charge capacity.</p>
        <h2>2. Dim Headlights</h2>
        <p>If your headlights are dim when idling but brighten when you rev the engine, your battery and alternator are struggling.</p>
        <h2>3. Old Age</h2>
        <p>Car batteries typically last 3-5 years. If yours is older, get it tested immediately at Shree Sainath Batteries.</p>
      </div>
    )
  },
  {
    id: "why-inverter-battery-drains-fast",
    title: "Why Inverter Battery Drains Fast",
    excerpt: "Is your inverter battery dying too quickly? Discover common causes of fast battery drain and how to fix them immediately.",
    date: "April 20, 2026",
    author: "Technical Team",
    category: "Power Backup Solutions",
    readTime: "4 Min Read",
    image: blogInverterImg,
    content: (
      <div className="blog-article-content">
        <p>Fast battery drain is a common complaint. Here are the usual culprits:</p>
        <h2>1. Overloading</h2>
        <p>Running high-wattage appliances like geysers, ACs, or microwaves on a standard home UPS will drain the battery in minutes and potentially damage the inverter.</p>
        <h2>2. Aging Battery</h2>
        <p>If the battery is over 4 years old, its chemical cells have likely degraded and lost their storage capacity.</p>
      </div>
    )
  },
  {
    id: "best-battery-for-summer-season",
    title: "Best Battery For Summer Season",
    excerpt: "Prepare for summer power cuts! Find out which inverter batteries perform best in extreme heat conditions.",
    date: "April 10, 2026",
    author: "Shree Sainath Editorial",
    category: "Battery Guides",
    readTime: "5 Min Read",
    image: blogBatteryImg,
    content: (
      <div className="blog-article-content">
        <p>Summers in India mean extreme heat and frequent power cuts. You need a battery that can handle high temperatures without rapid water loss.</p>
        <h2>Heat Resistant Batteries</h2>
        <p>Tall tubular batteries from Exide and Luminous are designed with heat-resistant casings and larger water capacities, ensuring they don't dry out quickly during the blazing summer months.</p>
      </div>
    )
  }
];

const Blog = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  const selectedPost = slug ? blogPosts.find(p => p.id === slug) : null;

  // If a slug is provided but not found, redirect to blog home
  useEffect(() => {
    if (slug && !selectedPost) {
      navigate('/blog');
    }
  }, [slug, selectedPost, navigate]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  if (selectedPost) {
    const canonicalUrl = `https://shreesainathbatteries.com/blog/${selectedPost.id}`;

    const articleSchema = {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": selectedPost.title,
      "image": [
        `https://shreesainathbatteries.com${selectedPost.image}`
      ],
      "datePublished": new Date(selectedPost.date).toISOString(),
      "dateModified": new Date(selectedPost.date).toISOString(),
      "author": [{
          "@type": "Person",
          "name": selectedPost.author,
          "url": "https://shreesainathbatteries.com/blog"
        }]
    };

    return (
      <div className="blog-detail-page">
        <Helmet>
          <title>{`${selectedPost.title} | Shree Sainath Batteries Blog`}</title>
          <meta name="description" content={selectedPost.excerpt} />
          <link rel="canonical" href={canonicalUrl} />
          <meta property="og:title" content={selectedPost.title} />
          <meta property="og:description" content={selectedPost.excerpt} />
          <meta property="og:url" content={canonicalUrl} />
          <meta property="og:type" content="article" />
          <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
        </Helmet>

        <div className="blog-detail-hero" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.9)), url(${selectedPost.image})` }}>
          <div className="detail-hero-content">
            <Link to="/blog" className="back-to-blog">
              <FaArrowLeft /> Back to Articles
            </Link>
            <span className="post-category-badge">{selectedPost.category}</span>
            <h1>{selectedPost.title}</h1>
            <div className="post-meta">
              <span><FaCalendarAlt /> {selectedPost.date}</span>
              <span>•</span>
              <span><FaUser /> By {selectedPost.author}</span>
              <span>•</span>
              <span>{selectedPost.readTime}</span>
            </div>
          </div>
        </div>

        <article className="blog-main-article">
          {selectedPost.content}
          
          <div className="article-author-box glass">
            <div className="author-details">
              <h4>Written by Shree Sainath Batteries Editorial Team</h4>
              <p>We are Morena's authorized dealers for Luminous, Exide, Amaron, Microtek, and Blue Bird, providing trusted advice and expert energy setups since 2004.</p>
            </div>
          </div>

          <div className="article-cta-box glass">
            <h3>Need Expert Advice or a Fast Quote?</h3>
            <p>Get in touch with Morena's leading battery and energy showroom today. We serve Gwalior, Ambah, Banmore, Joura, and Sabalgarh with rapid doorstep delivery.</p>
            <div className="article-ctas">
              <a href="tel:+919039813822" className="btn-primary"><FaPhoneAlt /> Call Showroom</a>
              <a href={`https://wa.me/919039813822?text=Hi,%20I%20read%20your%20article%20on%20${selectedPost.category}%20and%20need%20a%20quote`} target="_blank" rel="noreferrer" className="btn-secondary whatsapp-btn"><FaWhatsapp /> Chat on WhatsApp</a>
            </div>
          </div>
        </article>
      </div>
    );
  }

  const blogHomeUrl = "https://shreesainathbatteries.com/blog";

  return (
    <div className="blog-directory-page">
      <Helmet>
        <title>Expert Energy & Battery Blog | Shree Sainath Batteries Morena</title>
        <meta name="description" content="Read expert advice on choosing the best battery shops, solar panels, pure sine wave inverters, and stabilizers in Morena. Proudly presented by Shree Sainath Batteries." />
        <link rel="canonical" href={blogHomeUrl} />
      </Helmet>

      <div className="blog-directory-hero">
        <div className="local-hero-bg">
          <div className="local-glow g1"></div>
          <div className="local-glow g2"></div>
        </div>
        <div className="directory-hero-content">
          <span className="subtitle">Expert Insights</span>
          <h1>Authorized <span className="text-gradient">Local Energy Blog</span></h1>
          <p>Read expert buying guides, solar installation tips, and technical resources curated specifically for homeowners, businesses, and auto owners in the Morena district.</p>
        </div>
      </div>

      <section className="blog-posts-grid-section section-padding">
        <div className="blog-posts-grid">
          {blogPosts.map((post) => (
            <Link to={`/blog/${post.id}`} key={post.id} className="blog-card clickable">
              <div className="blog-card-image">
                <img src={post.image} alt={post.title} loading="lazy" />
                <span className="blog-card-tag">{post.category}</span>
              </div>
              <div className="blog-card-content">
                <div className="blog-card-meta">
                  <span><FaCalendarAlt /> {post.date}</span>
                  <span style={{ margin: '0 8px', color: 'rgba(0,0,0,0.15)' }}>•</span>
                  <span>{post.readTime}</span>
                </div>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <span className="read-more-link">
                  Read Full Article <FaChevronRight />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Blog;
