// pages/Resources.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";

const RESOURCES = [
  {
    id: 1,
    title: "Digital Transformation Guide 2024",
    description: "Comprehensive roadmap for successful digital transformation in the modern era",
    icon: "📈",
    pages: 45,
    size: "4.2 MB",
    downloadLink: "#",
    category: "Digital Transformation",
  },
  {
    id: 2,
    title: "Cybersecurity Best Practices",
    description: "Essential security measures and compliance guidelines for modern businesses",
    icon: "🛡️",
    pages: 32,
    size: "3.1 MB",
    downloadLink: "#",
    category: "Cybersecurity",
  },
  {
    id: 3,
    title: "Cloud Migration Toolkit",
    description: "Step-by-step guide to planning and executing a successful cloud migration",
    icon: "☁️",
    pages: 58,
    size: "5.7 MB",
    downloadLink: "#",
    category: "Cloud Computing",
  },
  {
    id: 4,
    title: "AI Implementation Playbook",
    description: "Practical guide to integrating AI solutions in your business operations",
    icon: "🤖",
    pages: 42,
    size: "3.8 MB",
    downloadLink: "#",
    category: "Artificial Intelligence",
  },
  {
    id: 5,
    title: "Mobile App Development Guide",
    description: "Best practices for building scalable and successful mobile applications",
    icon: "📱",
    pages: 38,
    size: "4.5 MB",
    downloadLink: "#",
    category: "App Development",
  },
  {
    id: 6,
    title: "Data Analytics Handbook",
    description: "Leverage data to drive smarter business decisions and accelerate growth",
    icon: "📊",
    pages: 52,
    size: "6.1 MB",
    downloadLink: "#",
    category: "Data Analytics",
  },
  {
    id: 7,
    title: "DevOps Best Practices Guide",
    description: "Streamline your development pipeline with proven DevOps strategies",
    icon: "🔄",
    pages: 48,
    size: "4.9 MB",
    downloadLink: "#",
    category: "DevOps",
  },
  {
    id: 8,
    title: "IoT Implementation Roadmap",
    description: "Navigate the complexities of IoT deployment and scaling",
    icon: "🌐",
    pages: 62,
    size: "7.2 MB",
    downloadLink: "#",
    category: "IoT",
  },
  {
    id: 9,
    title: "Blockchain Enterprise Guide",
    description: "Real-world blockchain applications beyond cryptocurrency",
    icon: "⛓️",
    pages: 44,
    size: "5.1 MB",
    downloadLink: "#",
    category: "Blockchain",
  },
];

const CATEGORIES = ["all", "Digital Transformation", "Cybersecurity", "Cloud Computing", "Artificial Intelligence", "App Development", "Data Analytics", "DevOps", "IoT", "Blockchain"];

const ResourceCard = ({ resource, index }) => {
  const [hovered, setHovered] = useState(false);
  
  return (
    <div 
      className={`resource-card${hovered ? " hovered" : ""}`}
      style={{ animationDelay: `${index * 0.05}s` }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="resource-icon-wrap">{resource.icon}</div>
      <span className="resource-category">{resource.category}</span>
      <h5 className="resource-title">{resource.title}</h5>
      <p className="resource-desc">{resource.description}</p>
      <div className="resource-meta">
        <span className="resource-meta-item">📄 {resource.pages} pages</span>
        <span className="resource-meta-item">📦 {resource.size}</span>
      </div>
      <a href={resource.downloadLink} className="download-btn" download>
        ⬇ Download Free
      </a>
    </div>
  );
};

const Resources = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredResources = RESOURCES.filter((r) => {
    const matchCat = activeCategory === "all" || r.category === activeCategory;
    const matchSearch = !searchTerm || 
      r.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCat && matchSearch;
  });

  const handleClearFilters = () => {
    setSearchTerm("");
    setActiveCategory("all");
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
        .res-hero {
          position: relative;
          min-height: 480px;
          background: linear-gradient(135deg, var(--color-dark) 0%, var(--color-secondary) 60%, var(--color-primary) 100%);
          display: flex;
          align-items: center;
          overflow: hidden;
          padding: 80px 0 60px;
          font-family: 'DM Sans', sans-serif;
        }
        .res-hero-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(122,178,178,.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(122,178,178,.08) 1px, transparent 1px);
          background-size: 60px 60px;
        }
        .res-hero-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(60px);
          pointer-events: none;
        }
        .res-hero-orb-1 { width:400px; height:400px; background:rgba(8,131,149,.3); top:-100px; right:-50px; }
        .res-hero-orb-2 { width:250px; height:250px; background:rgba(122,178,178,.2); bottom:-60px; left:10%; }
        .res-hero-content {
          position: relative;
          z-index: 2;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 40px;
          text-align: center;
        }
        .res-hero-badge {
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
          animation: resFadeUp .6s var(--ease) both;
        }
        .res-hero-badge::before {
          content: '';
          width: 8px; height: 8px;
          background: var(--color-blue);
          border-radius: 50%;
          box-shadow: 0 0 0 3px rgba(122,178,178,.3);
          animation: resPulse 2s infinite;
        }
        @keyframes resPulse {
          0%,100% { box-shadow: 0 0 0 3px rgba(122,178,178,.3); }
          50%      { box-shadow: 0 0 0 8px rgba(122,178,178,.1); }
        }
        .res-hero-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(2.5rem,5vw,4.5rem);
          font-weight: 800;
          color: #fff;
          line-height: 1.1;
          margin-bottom: 20px;
          animation: resFadeUp .6s .1s var(--ease) both;
        }
        .res-hero-title em {
          font-style: italic;
          font-family: 'Instrument Serif', serif;
          color: var(--color-blue);
        }
        .res-hero-subtitle {
          font-size: 18px;
          color: rgba(255,255,255,.75);
          max-width: 560px;
          margin: 0 auto 40px;
          line-height: 1.7;
          animation: resFadeUp .6s .2s var(--ease) both;
        }
        .res-hero-stats {
          display: flex;
          justify-content: center;
          gap: 40px;
          animation: resFadeUp .6s .3s var(--ease) both;
          flex-wrap: wrap;
        }
        .res-hero-stat { text-align: center; color: #fff; }
        .res-hero-stat-num {
          font-family: 'Syne', sans-serif;
          font-size: 2rem;
          font-weight: 800;
          color: var(--color-blue);
          line-height: 1;
        }
        .res-hero-stat-label {
          font-size: 12px;
          color: rgba(255,255,255,.6);
          text-transform: uppercase;
          letter-spacing: .08em;
          margin-top: 4px;
        }
        .res-hero-divider {
          width: 1px; height: 50px;
          background: rgba(255,255,255,.2);
          margin: auto 0;
        }
        @keyframes resFadeUp {
          from { opacity:0; transform:translateY(24px); }
          to   { opacity:1; transform:translateY(0); }
        }

        /* ── TOP ACCENT ── */
        .res-top-accent {
          height: 4px;
          background: linear-gradient(90deg, var(--color-primary), var(--color-blue), var(--color-primary));
          background-size: 200% 100%;
          animation: resShimmer 3s infinite linear;
        }
        @keyframes resShimmer {
          0%   { background-position: -200% 0; }
          100% { background-position:  200% 0; }
        }

        /* ── SEARCH SECTION ── */
        .res-search-section {
          background: #fff;
          padding: 50px 0 30px;
          font-family: 'DM Sans', sans-serif;
        }
        .res-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 40px;
        }
        .res-search-wrap {
          position: relative;
          max-width: 680px;
          margin: 0 auto 32px;
        }
        .res-search-input {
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
        .res-search-input:focus {
          border-color: var(--color-primary);
          background: #fff;
          box-shadow: 0 0 0 4px rgba(8,131,149,.1);
        }
        .res-search-icon {
          position: absolute;
          right: 20px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 18px;
          pointer-events: none;
        }
        .res-filter-row {
          display: flex;
          justify-content: center;
          gap: 10px;
          padding-bottom: 40px;
          flex-wrap: wrap;
        }
        .res-filter-btn {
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
          max-width: 200px;
        }
        .res-filter-btn:hover,
        .res-filter-btn.active {
          background: var(--color-primary);
          border-color: var(--color-primary);
          color: #fff;
          box-shadow: 0 4px 16px rgba(8,131,149,.3);
        }

        /* ── RESOURCES GRID ── */
        .res-resources-section {
          padding: 0 0 80px;
          background: #fff;
          font-family: 'DM Sans', sans-serif;
        }
        .res-results-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 32px;
          padding-bottom: 16px;
          border-bottom: 1px solid var(--color-border);
        }
        .res-results-count { font-family:'Syne',sans-serif; font-size:14px; color:var(--color-muted); }
        .res-results-count strong { color:var(--color-primary); font-size:18px; }
        .res-resources-grid {
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 28px;
        }
        .resource-card {
          background: var(--color-sky);
          border-radius: 20px;
          padding: 28px;
          border: 1px solid var(--color-border);
          transition: all .35s var(--ease);
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          animation: resFadeUp .5s var(--ease) both;
        }
        .resource-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 3px;
          background: linear-gradient(90deg, var(--color-primary), var(--color-blue));
          transform: scaleX(0);
          transition: transform .3s var(--ease);
        }
        .resource-card.hovered::before { transform: scaleX(1); }
        .resource-card.hovered {
          transform: translateY(-8px);
          box-shadow: 0 24px 48px rgba(8,99,126,.12);
          background: #fff;
          border-color: transparent;
        }
        .resource-icon-wrap {
          width: 64px; height: 64px;
          background: #fff;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 28px;
          margin-bottom: 20px;
          transition: all .3s;
        }
        .resource-card.hovered .resource-icon-wrap {
          background: var(--color-primary);
          transform: scale(1.05);
        }
        .resource-card.hovered .resource-icon-wrap span {
          filter: brightness(0) invert(1);
        }
        .resource-category {
          display: inline-block;
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: .06em;
          color: var(--color-primary);
          background: rgba(8,131,149,.1);
          padding: 4px 12px;
          border-radius: 100px;
          margin-bottom: 14px;
          width: fit-content;
        }
        .resource-title {
          font-family: 'Syne', sans-serif;
          font-size: 18px;
          font-weight: 700;
          color: var(--color-dark);
          margin-bottom: 12px;
          line-height: 1.4;
        }
        .resource-desc {
          font-size: 14px;
          color: var(--color-muted);
          line-height: 1.6;
          flex: 1;
          margin-bottom: 20px;
        }
        .resource-meta {
          display: flex;
          gap: 16px;
          margin-bottom: 20px;
          padding-bottom: 16px;
          border-bottom: 1px dashed var(--color-border);
        }
        .resource-meta-item {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 12px;
          color: var(--color-muted);
        }
        .download-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          padding: 12px 20px;
          background: var(--color-primary);
          color: #fff;
          border-radius: 12px;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
          border: none;
          cursor: pointer;
          transition: all .25s var(--ease);
          font-family: 'DM Sans', sans-serif;
          width: 100%;
        }
        .download-btn:hover {
          background: var(--color-secondary);
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(8,131,149,.25);
        }

        /* ── EMPTY STATE ── */
        .res-empty {
          text-align: center;
          padding: 80px 20px;
          grid-column: 1/-1;
        }
        .res-empty-icon { font-size:64px; margin-bottom:20px; opacity:.35; }
        .res-empty-title {
          font-family: 'Syne', sans-serif;
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--color-dark);
          margin-bottom: 10px;
        }
        .res-empty-desc { color:var(--color-muted); margin-bottom:24px; }
        .res-clear-btn {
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
        .res-clear-btn:hover { background:var(--color-secondary); transform:translateY(-2px); }

        /* ── CTA SECTION ── */
        .res-cta-section {
          padding: 80px 0;
          background: var(--color-sky);
          font-family: 'DM Sans', sans-serif;
        }
        .res-cta-card {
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
        .res-cta-card::before {
          content: '';
          position: absolute;
          top: -60px; right: -60px;
          width: 280px; height: 280px;
          background: radial-gradient(circle, rgba(122,178,178,.2) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
        }
        .res-cta-left { position:relative; z-index:2; }
        .res-cta-eyebrow {
          display: inline-block;
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: .1em;
          color: var(--color-blue);
          margin-bottom: 12px;
        }
        .res-cta-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(1.5rem,2.5vw,2rem);
          font-weight: 800;
          color: #fff;
          line-height: 1.2;
          max-width: 500px;
        }
        .res-cta-title em {
          font-family: 'Instrument Serif', serif;
          font-style: italic;
          color: var(--color-blue);
        }
        .res-cta-right { position:relative; z-index:2; display:flex; flex-direction:column; gap:12px; flex-shrink:0; }
        .res-cta-btn-white {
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
        .res-cta-btn-white:hover {
          background: var(--color-blue);
          color: var(--color-dark);
          transform: translateY(-2px);
          box-shadow: 0 12px 28px rgba(0,0,0,.2);
        }
        .res-cta-btn-ghost {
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
        .res-cta-btn-ghost:hover {
          border-color: rgba(255,255,255,.7);
          background: rgba(255,255,255,.1);
          color: #fff;
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 992px) {
          .res-resources-grid { grid-template-columns: repeat(2,1fr); }
        }
        @media (max-width: 768px) {
          .res-container { padding:0 20px; }
          .res-cta-card { flex-direction:column; padding:36px 24px; }
          .res-cta-right { align-items:stretch; width:100%; }
          .res-hero-stats { gap:20px; }
          .res-hero-divider { display:none; }
        }
        @media (max-width: 600px) {
          .res-resources-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      {/* ── HERO ── */}
      <section className="res-hero">
        <div className="res-hero-grid" />
        <div className="res-hero-orb res-hero-orb-1" />
        <div className="res-hero-orb res-hero-orb-2" />
        <div className="res-hero-content">
          <div className="res-hero-badge">✦ Free Resources</div>
          <h1 className="res-hero-title">
            Whitepapers &amp; <em>Guides</em>
          </h1>
          <p className="res-hero-subtitle">
            In-depth resources to help you navigate complex technology decisions with confidence.
          </p>
          <div className="res-hero-stats">
            <div className="res-hero-stat">
              <div className="res-hero-stat-num">50+</div>
              <div className="res-hero-stat-label">Resources</div>
            </div>
            <div className="res-hero-divider" />
            <div className="res-hero-stat">
              <div className="res-hero-stat-num">1K+</div>
              <div className="res-hero-stat-label">Downloads</div>
            </div>
            <div className="res-hero-divider" />
            <div className="res-hero-stat">
              <div className="res-hero-stat-num">100%</div>
              <div className="res-hero-stat-label">Free Access</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TOP ACCENT ── */}
      <div className="res-top-accent" />

      {/* ── SEARCH + FILTER ── */}
      <section className="res-search-section">
        <div className="res-container">
          <div className="res-search-wrap">
            <input
              className="res-search-input"
              type="text"
              placeholder="Search resources by title, topic, or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <span className="res-search-icon">🔍</span>
          </div>
          <div className="res-filter-row">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`res-filter-btn${activeCategory === cat ? " active" : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat === "all" ? "All Resources" : cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── RESOURCES GRID ── */}
      <section className="res-resources-section">
        <div className="res-container">
          <div className="res-results-bar">
            <div className="res-results-count">
              <strong>{filteredResources.length}</strong> resources found
            </div>
          </div>

          {filteredResources.length === 0 ? (
            <div className="res-resources-grid">
              <div className="res-empty">
                <div className="res-empty-icon">📚</div>
                <div className="res-empty-title">No resources found</div>
                <p className="res-empty-desc">
                  Try adjusting your search or filter criteria.
                </p>
                <button className="res-clear-btn" onClick={handleClearFilters}>
                  Clear Filters
                </button>
              </div>
            </div>
          ) : (
            <div className="res-resources-grid">
              {filteredResources.map((resource, i) => (
                <ResourceCard key={resource.id} resource={resource} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── CTA SECTION ── */}
      <section className="res-cta-section">
        <div className="res-container">
          <div className="res-cta-card">
            <div className="res-cta-left">
              <span className="res-cta-eyebrow">✦ Need Something Specific?</span>
              <h3 className="res-cta-title">
                Can't find what you're looking <em>for</em>?
              </h3>
            </div>
            <div className="res-cta-right">
              <Link to="/contact" className="res-cta-btn-white">
                📅 Contact Our Experts
              </Link>
              <Link to="/insights" className="res-cta-btn-ghost">
                ← Browse Articles
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Resources;