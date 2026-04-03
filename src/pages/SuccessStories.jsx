// pages/SuccessStories.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { 
  FaChartLine, FaUsers, FaRocket, FaStar, FaGlobe,
  FaArrowRight, FaQuoteLeft, FaCheckCircle, FaCalendar,
  FaClock, FaBriefcase, FaBuilding, FaIndustry,
  FaAward, FaTrophy, FaLightbulb, FaHeart, FaHandshake
} from "react-icons/fa";

const SUCCESS_STORIES = [
  {
    id: 1,
    title: "Digital Transformation for Fortune 500 Financial Institution",
    slug: "financial-digital-transformation",
    client: "Global Bank Corporation",
    industry: "Financial Services",
    duration: "12 months",
    year: "2024",
    challenge: "Legacy infrastructure causing 68% IT costs and 31% customer churn among millennials",
    solution: "Cloud-native microservices, AI customer service, omnichannel platform",
    results: [
      { metric: "40%", label: "Reduction in IT costs", icon: <FaChartLine /> },
      { metric: "99.99%", label: "System uptime", icon: <FaStar /> },
      { metric: "$280M", label: "Annual savings", icon: <FaRocket /> }
    ],
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop",
    testimonial: "Nex7 didn't just modernize our infrastructure — they transformed how we think about technology.",
    author: "John Smith, CTO"
  },
  {
    id: 2,
    title: "AI-Powered Inventory Optimization for Global Retailer",
    slug: "retail-ai-inventory",
    client: "RetailMax International",
    industry: "Retail & E-Commerce",
    duration: "8 months",
    year: "2024",
    challenge: "$340M annual loss from overstocking and stockouts",
    solution: "AI demand-sensing platform with 94% forecast accuracy",
    results: [
      { metric: "94%", label: "Forecast accuracy", icon: <FaChartLine /> },
      { metric: "$340M", label: "Cost savings", icon: <FaRocket /> },
      { metric: "78%", label: "Less manual work", icon: <FaUsers /> }
    ],
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop",
    testimonial: "The forecast accuracy we now achieve was considered impossible by our previous vendor.",
    author: "Maria Chen, CSCO"
  },
  {
    id: 3,
    title: "Cloud Migration for Healthcare Provider",
    slug: "healthcare-cloud-migration",
    client: "MedHealth Systems",
    industry: "Healthcare",
    duration: "10 months",
    year: "2023",
    challenge: "Outdated on-premise systems causing 15% downtime during peak hours",
    solution: "HIPAA-compliant cloud migration with disaster recovery",
    results: [
      { metric: "99.999%", label: "System reliability", icon: <FaStar /> },
      { metric: "65%", label: "Reduced costs", icon: <FaChartLine /> },
      { metric: "24/7", label: "Global access", icon: <FaGlobe /> }
    ],
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop",
    testimonial: "Nex7 made our cloud migration seamless and secure. Patient care never skipped a beat.",
    author: "Dr. Sarah Williams, CIO"
  },
  {
    id: 4,
    title: "E-Commerce Platform Transformation",
    slug: "ecommerce-platform",
    client: "ShopStream Retail",
    industry: "E-Commerce",
    duration: "6 months",
    year: "2024",
    challenge: "Slow load times causing 45% cart abandonment rate",
    solution: "Headless commerce architecture with CDN optimization",
    results: [
      { metric: "156%", label: "Conversion increase", icon: <FaChartLine /> },
      { metric: "62%", label: "Faster load times", icon: <FaRocket /> },
      { metric: "2.5M", label: "Daily users", icon: <FaUsers /> }
    ],
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop",
    testimonial: "Our online sales have never been better. Nex7 delivered beyond expectations.",
    author: "Emily Chen, CEO"
  },
  {
    id: 5,
    title: "Data Analytics Platform for Logistics",
    slug: "logistics-data-analytics",
    client: "Global Freight Solutions",
    industry: "Logistics",
    duration: "9 months",
    year: "2023",
    challenge: "Fragmented data across 12 systems preventing real-time tracking",
    solution: "Unified data lakehouse with real-time analytics dashboard",
    results: [
      { metric: "34%", label: "Faster delivery", icon: <FaRocket /> },
      { metric: "28%", label: "Fuel savings", icon: <FaChartLine /> },
      { metric: "100%", label: "Shipment visibility", icon: <FaGlobe /> }
    ],
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop",
    testimonial: "Real-time visibility transformed our operations completely.",
    author: "Michael Torres, COO"
  },
  {
    id: 6,
    title: "Cybersecurity Modernization",
    slug: "cybersecurity-modernization",
    client: "SecureTrust Bank",
    industry: "Financial Services",
    duration: "7 months",
    year: "2024",
    challenge: "Multiple security breaches and compliance violations",
    solution: "Zero-trust architecture with 24/7 SOC monitoring",
    results: [
      { metric: "0", label: "Security breaches", icon: <FaStar /> },
      { metric: "100%", label: "Compliance achieved", icon: <FaCheckCircle /> },
      { metric: "60%", label: "Faster response", icon: <FaRocket /> }
    ],
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=400&fit=crop",
    testimonial: "Nex7 gave us peace of mind with enterprise-grade security.",
    author: "Robert Chen, CISO"
  }
];

const CATEGORIES = ["all", ...new Set(SUCCESS_STORIES.map(s => s.industry))];

const INDUSTRY_ICONS = {
  "Financial Services": <FaBuilding />,
  "Retail & E-Commerce": <FaIndustry />,
  "Healthcare": <FaHeart />,
  "Logistics": <FaGlobe />,
  "E-Commerce": <FaIndustry />
};

const StoryCard = ({ story, index }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div 
      className={`success-card${hovered ? " hovered" : ""}`}
      style={{ animationDelay: `${index * 0.07}s` }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Link to={`/success-stories/${story.slug}`} className="success-card-img-wrap">
        <img src={story.image} alt={story.title} loading="lazy" />
        <span className="success-card-industry">{story.industry}</span>
      </Link>
      <div className="success-card-body">
        <div className="success-card-meta">
          <span><FaCalendar /> {story.year}</span>
          <span><FaClock /> {story.duration}</span>
        </div>
        <Link to={`/success-stories/${story.slug}`}>
          <h3 className="success-card-title">{story.title}</h3>
        </Link>
        <p className="success-card-client"><FaBuilding /> {story.client}</p>
        <div className="success-card-results">
          {story.results.slice(0, 2).map((result, i) => (
            <div key={i} className="success-card-result">
              <span className="success-card-result-icon">{result.icon}</span>
              <div>
                <div className="success-card-result-metric">{result.metric}</div>
                <div className="success-card-result-label">{result.label}</div>
              </div>
            </div>
          ))}
        </div>
        <Link to={`/success-stories/${story.slug}`} className="success-card-read">
          Read Case Study <FaArrowRight />
        </Link>
      </div>
    </div>
  );
};

const SuccessStories = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredStories = SUCCESS_STORIES.filter((story) => {
    const matchCat = activeCategory === "all" || story.industry === activeCategory;
    const matchSearch = !searchTerm || 
      story.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      story.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
      story.industry.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCat && matchSearch;
  });

  const handleClearFilters = () => {
    setActiveCategory("all");
    setSearchTerm("");
  };

  return (
    <>
      <style>{`
        :root {
          --color-primary:   #088395;
          --color-secondary: #09637e;
          --color-blue:      #7ab2b2;
          --color-sky:       #ebf4f6;
          --color-dark:      #0a1628;
          --color-mid:       #1e3a4a;
          --color-text:      #2d4a58;
          --color-muted:     #6b8fa0;
          --color-border:    #d8edf2;
          --color-light:     #f5fafc;
          --ease:            cubic-bezier(0.4,0,0.2,1);
        }

        /* ── HERO ── */
        .success-hero {
          position: relative;
          min-height: 480px;
          background: linear-gradient(135deg, var(--color-dark) 0%, var(--color-secondary) 60%, var(--color-primary) 100%);
          display: flex;
          align-items: center;
          overflow: hidden;
          padding: 80px 0 60px;
          font-family: 'DM Sans', sans-serif;
        }
        .success-hero-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(122,178,178,.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(122,178,178,.08) 1px, transparent 1px);
          background-size: 60px 60px;
        }
        .success-hero-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(60px);
          pointer-events: none;
        }
        .success-hero-orb-1 { width:400px; height:400px; background:rgba(8,131,149,.3); top:-100px; right:-50px; }
        .success-hero-orb-2 { width:250px; height:250px; background:rgba(122,178,178,.2); bottom:-60px; left:10%; }
        .success-hero-content {
          position: relative;
          z-index: 2;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 40px;
          text-align: center;
        }
        .success-hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255,255,255,.12);
          border: 1px solid rgba(255,255,255,.2);
          backdrop-filter: blur(10px);
          padding: 8px 20px;
          border-radius: 100px;
          color: rgba(255,255,255,.9);
          font-size: 13px;
          font-weight: 500;
          letter-spacing: .05em;
          text-transform: uppercase;
          margin-bottom: 28px;
          animation: sucFadeUp .6s var(--ease) both;
        }
        .success-hero-badge::before {
          content: '';
          width: 8px; height: 8px;
          background: var(--color-blue);
          border-radius: 50%;
          box-shadow: 0 0 0 3px rgba(122,178,178,.3);
          animation: sucPulse 2s infinite;
        }
        @keyframes sucPulse {
          0%,100% { box-shadow: 0 0 0 3px rgba(122,178,178,.3); }
          50%      { box-shadow: 0 0 0 8px rgba(122,178,178,.1); }
        }
        .success-hero-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(2.5rem,5vw,4.5rem);
          font-weight: 800;
          color: #fff;
          line-height: 1.1;
          margin-bottom: 20px;
          animation: sucFadeUp .6s .1s var(--ease) both;
        }
        .success-hero-title em {
          font-style: italic;
          font-family: 'Instrument Serif', serif;
          color: var(--color-blue);
        }
        .success-hero-subtitle {
          font-size: 18px;
          color: rgba(255,255,255,.75);
          max-width: 560px;
          margin: 0 auto 40px;
          line-height: 1.7;
          animation: sucFadeUp .6s .2s var(--ease) both;
        }
        .success-hero-stats {
          display: flex;
          justify-content: center;
          gap: 40px;
          animation: sucFadeUp .6s .3s var(--ease) both;
          flex-wrap: wrap;
        }
        .success-hero-stat { text-align: center; color: #fff; }
        .success-hero-stat-num {
          font-family: 'Syne', sans-serif;
          font-size: 2rem;
          font-weight: 800;
          color: var(--color-blue);
          line-height: 1;
        }
        .success-hero-stat-label {
          font-size: 12px;
          color: rgba(255,255,255,.6);
          text-transform: uppercase;
          letter-spacing: .08em;
          margin-top: 4px;
        }
        .success-hero-divider {
          width: 1px; height: 50px;
          background: rgba(255,255,255,.2);
          margin: auto 0;
        }
        @keyframes sucFadeUp {
          from { opacity:0; transform:translateY(24px); }
          to   { opacity:1; transform:translateY(0); }
        }

        /* ── TOP ACCENT ── */
        .success-top-accent {
          height: 4px;
          background: linear-gradient(90deg, var(--color-primary), var(--color-blue), var(--color-primary));
          background-size: 200% 100%;
          animation: sucShimmer 3s infinite linear;
        }
        @keyframes sucShimmer {
          0%   { background-position: -200% 0; }
          100% { background-position:  200% 0; }
        }

        /* ── CONTAINER ── */
        .success-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 40px;
          font-family: 'DM Sans', sans-serif;
        }

        /* ── SEARCH SECTION ── */
        .success-search-section {
          background: #fff;
          padding: 50px 0 30px;
          font-family: 'DM Sans', sans-serif;
        }
        .success-search-wrap {
          position: relative;
          max-width: 680px;
          margin: 0 auto 32px;
        }
        .success-search-input {
          width: 100%;
          padding: 18px 60px 18px 24px;
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
          border: 2px solid var(--color-border);
          border-radius: 16px;
          outline: none;
          background: var(--color-sky);
          color: var(--color-text);
          transition: all .3s var(--ease);
        }
        .success-search-input:focus {
          border-color: var(--color-primary);
          background: #fff;
          box-shadow: 0 0 0 4px rgba(8,131,149,.1);
        }
        .success-search-icon {
          position: absolute;
          right: 20px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 18px;
          pointer-events: none;
        }
        .success-filter-row {
          display: flex;
          justify-content: center;
          gap: 10px;
          padding-bottom: 40px;
        }
        .success-filter-btn {
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          font-weight: 500;
          padding: 9px 22px;
          border-radius: 100px;
          border: 1.5px solid var(--color-border);
          background: transparent;
          color: var(--color-muted);
          cursor: pointer;
          transition: all .25s var(--ease);
          letter-spacing: .02em;
        }
        .success-filter-btn:hover,
        .success-filter-btn.active {
          background: var(--color-primary);
          border-color: var(--color-primary);
          color: #fff;
          box-shadow: 0 4px 16px rgba(8,131,149,.3);
        }

        /* ── STORIES SECTION ── */
        .success-stories-section {
          padding: 0 0 80px;
          background: #fff;
        }
        .success-results-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 32px;
          padding-bottom: 16px;
          border-bottom: 1px solid var(--color-border);
        }
        .success-results-count {
          font-family: 'Syne', sans-serif;
          font-size: 14px;
          color: var(--color-muted);
        }
        .success-results-count strong {
          color: var(--color-primary);
          font-size: 18px;
        }
        .success-stories-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 28px;
        }

        /* ── STORY CARD ── */
        .success-card {
          background: var(--color-sky);
          border-radius: 20px;
          overflow: hidden;
          border: 1px solid var(--color-border);
          transition: all .35s var(--ease);
          display: flex;
          flex-direction: column;
          animation: sucFadeUp .5s var(--ease) both;
        }
        .success-card-img-wrap {
          position: relative;
          overflow: hidden;
          height: 200px;
          display: block;
          text-decoration: none;
        }
        .success-card-img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .success-card-industry {
          position: absolute;
          top: 16px;
          left: 16px;
          padding: 5px 14px;
          border-radius: 100px;
          background: var(--color-primary);
          color: #fff;
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: .06em;
        }
        .success-card-body {
          padding: 24px;
          flex: 1;
          display: flex;
          flex-direction: column;
        }
        .success-card-meta {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 14px;
        }
        .success-card-meta span {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          color: var(--color-muted);
        }
        .success-card-title {
          font-family: 'Syne', sans-serif;
          font-size: 17px;
          font-weight: 700;
          color: var(--color-dark);
          line-height: 1.4;
          margin-bottom: 10px;
          transition: color .2s;
          text-decoration: none;
          display: block;
        }
        .success-card:hover .success-card-title {
          color: var(--color-primary);
        }
        .success-card-client {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          color: var(--color-muted);
          margin-bottom: 20px;
        }
        .success-card-results {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
          margin-bottom: 20px;
          padding-top: 16px;
          border-top: 1px solid var(--color-border);
        }
        .success-card-result {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .success-card-result-icon {
          width: 40px;
          height: 40px;
          background: #fff;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 18px;
          color: var(--color-primary);
        }
        .success-card-result-metric {
          font-family: 'Syne', sans-serif;
          font-size: 18px;
          font-weight: 800;
          color: var(--color-primary);
          line-height: 1.2;
        }
        .success-card-result-label {
          font-size: 11px;
          color: var(--color-muted);
        }
        .success-card-read {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          font-weight: 600;
          color: var(--color-primary);
          text-decoration: none;
          margin-top: auto;
        }

        /* ── EMPTY STATE ── */
        .success-empty {
          text-align: center;
          padding: 80px 20px;
          grid-column: 1/-1;
        }
        .success-empty-icon { font-size: 64px; margin-bottom: 20px; opacity: .35; }
        .success-empty-title {
          font-family: 'Syne', sans-serif;
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--color-dark);
          margin-bottom: 10px;
        }
        .success-empty-desc {
          color: var(--color-muted);
          margin-bottom: 24px;
        }
        .success-clear-btn {
          padding: 12px 28px;
          background: var(--color-primary);
          color: #fff;
          border: none;
          border-radius: 100px;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all .3s;
        }
        .success-clear-btn:hover {
          background: var(--color-secondary);
        }

        /* ── CTA SECTION ── */
        .success-cta-section {
          padding: 80px 0;
          background: var(--color-sky);
          font-family: 'DM Sans', sans-serif;
        }
        .success-cta-card {
          background: linear-gradient(135deg, var(--color-dark) 0%, var(--color-secondary) 50%, var(--color-primary) 100%);
          border-radius: 28px;
          padding: 60px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 40px;
          position: relative;
          overflow: hidden;
        }
        .success-cta-card::before {
          content: '';
          position: absolute;
          top: -60px;
          right: -60px;
          width: 280px;
          height: 280px;
          background: radial-gradient(circle, rgba(122,178,178,.2) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
        }
        .success-cta-left {
          position: relative;
          z-index: 2;
        }
        .success-cta-eyebrow {
          display: inline-block;
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: .1em;
          color: var(--color-blue);
          margin-bottom: 12px;
        }
        .success-cta-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(1.5rem, 2.5vw, 2rem);
          font-weight: 800;
          color: #fff;
          line-height: 1.2;
          max-width: 500px;
        }
        .success-cta-title em {
          font-family: 'Instrument Serif', serif;
          font-style: italic;
          color: var(--color-blue);
        }
        .success-cta-right {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          gap: 12px;
          flex-shrink: 0;
        }
        .success-cta-btn-white {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 15px 32px;
          background: #fff;
          color: var(--color-primary);
          border: none;
          border-radius: 100px;
          font-family: 'Syne', sans-serif;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          text-decoration: none;
          transition: all .3s var(--ease);
          white-space: nowrap;
        }
        .success-cta-btn-white:hover {
          background: var(--color-blue);
          color: var(--color-dark);
        }
        .success-cta-btn-ghost {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 13px 28px;
          background: transparent;
          border: 1.5px solid rgba(255,255,255,.35);
          border-radius: 100px;
          color: rgba(255,255,255,.85);
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          text-decoration: none;
          transition: all .3s var(--ease);
          white-space: nowrap;
        }
        .success-cta-btn-ghost:hover {
          border-color: rgba(255,255,255,.7);
          background: rgba(255,255,255,.1);
          color: #fff;
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 992px) {
          .success-stories-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 768px) {
          .success-container {
            padding: 0 20px;
          }
          .success-stories-grid {
            grid-template-columns: 1fr;
          }
          .success-cta-card {
            flex-direction: column;
            padding: 36px 24px;
            text-align: center;
          }
          .success-cta-right {
            align-items: stretch;
            width: 100%;
          }
          .success-hero-stats {
            gap: 20px;
          }
          .success-hero-divider {
            display: none;
          }
        }
      `}</style>

      {/* ── HERO ── */}
      <section className="success-hero">
        <div className="success-hero-grid" />
        <div className="success-hero-orb success-hero-orb-1" />
        <div className="success-hero-orb success-hero-orb-2" />
        <div className="success-hero-content">
          <div className="success-hero-badge">✦ Client Success</div>
          <h1 className="success-hero-title">
            Real Results, <em>Real Impact</em>
          </h1>
          <p className="success-hero-subtitle">
            See how we've helped businesses transform their operations and achieve remarkable outcomes.
          </p>
          <div className="success-hero-stats">
            <div className="success-hero-stat">
              <div className="success-hero-stat-num">50+</div>
              <div className="success-hero-stat-label">Projects Delivered</div>
            </div>
            <div className="success-hero-divider" />
            <div className="success-hero-stat">
              <div className="success-hero-stat-num">98%</div>
              <div className="success-hero-stat-label">Client Satisfaction</div>
            </div>
            <div className="success-hero-divider" />
            <div className="success-hero-stat">
              <div className="success-hero-stat-num">15+</div>
              <div className="success-hero-stat-label">Industries Served</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TOP ACCENT ── */}
      <div className="success-top-accent" />

      {/* ── SEARCH + FILTER ── */}
      <section className="success-search-section">
        <div className="success-container">
          <div className="success-search-wrap">
            <input
              className="success-search-input"
              type="text"
              placeholder="Search success stories by title, client, or industry..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <span className="success-search-icon">🔍</span>
          </div>
          <div className="success-filter-row">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`success-filter-btn${activeCategory === cat ? " active" : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat === "all" ? "All Industries" : cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── STORIES GRID ── */}
      <section className="success-stories-section">
        <div className="success-container">
          <div className="success-results-bar">
            <div className="success-results-count">
              <strong>{filteredStories.length}</strong> success stories found
            </div>
          </div>

          {filteredStories.length === 0 ? (
            <div className="success-stories-grid">
              <div className="success-empty">
                <div className="success-empty-icon">📊</div>
                <div className="success-empty-title">No stories found</div>
                <p className="success-empty-desc">
                  Try adjusting your search or filter criteria.
                </p>
                <button className="success-clear-btn" onClick={handleClearFilters}>
                  Clear Filters
                </button>
              </div>
            </div>
          ) : (
            <div className="success-stories-grid">
              {filteredStories.map((story, i) => (
                <StoryCard key={story.id} story={story} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── CTA SECTION ── */}
      <section className="success-cta-section">
        <div className="success-container">
          <div className="success-cta-card">
            <div className="success-cta-left">
              <span className="success-cta-eyebrow">✦ Ready for Your Success Story?</span>
              <h3 className="success-cta-title">
                Let's write your <em>success story</em> together
              </h3>
            </div>
            <div className="success-cta-right">
              <Link to="/contact" className="success-cta-btn-white">
                Start Your Project
              </Link>
              <Link to="/case-studies" className="success-cta-btn-ghost">
                View Detailed Case Studies
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default SuccessStories;