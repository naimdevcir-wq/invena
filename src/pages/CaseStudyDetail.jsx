// pages/CaseStudyDetail.jsx
import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { 
  FaBuilding, FaIndustry, FaClock, FaUsers, FaCalendarAlt,
  FaChartLine, FaBolt, FaRocket, FaStar, FaMoneyBillWave, FaGlobe,
  FaCheckCircle, FaArrowLeft, FaArrowRight, FaThLarge,
  FaCalendar, FaUserTie, FaPuzzlePiece, FaLightbulb,
  FaTrophy, FaQuoteLeft, FaChevronRight, FaChevronLeft,
  FaHome, FaFolderOpen, FaServer, FaCloud, FaCode, FaDatabase,
  FaAws, FaPython, FaReact, FaDocker, FaRobot, FaChartBar,
  FaShieldAlt, FaMobileAlt, FaMicrochip, FaBrain, FaShoppingCart,
  FaWarehouse, FaBoxes, FaChartPie
} from "react-icons/fa";
import { 
  SiKubernetes, SiTerraform, SiApachekafka, SiTensorflow, 
  SiSnowflake, SiApacheairflow, SiGooglecloud,
  SiMongodb, SiDatadog 
} from "react-icons/si";

/* ─────────────────────────────────────────────
   DATA  (swap with API / WordPress hook later)
───────────────────────────────────────────── */
const CASE_STUDIES = {
  featured: {
    id: "featured",
    title: "Digital Transformation for Fortune 500 Financial Institution",
    client: "Global Bank Corporation",
    industry: "Financial Services",
    duration: "12 months",
    year: "2024",
    teamSize: "24 specialists",
    heroImage:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1400&h=700&fit=crop",
    clientLogo: <FaBuilding size={28} />,
    overview:
      "Global Bank Corporation, one of the world's leading financial institutions managing over $2 trillion in assets, faced a critical inflection point. Legacy infrastructure built over four decades was hemorrhaging operational capital while blocking the agility needed to compete in an era of digital-first banking.",
    challenge:
      "The client was entrenched in a web of monolithic legacy systems — COBOL-based core banking platforms, siloed data warehouses, and fragmented customer touchpoints spanning 48 countries. The result: release cycles measured in quarters, not weeks; a 31% customer churn rate among millennials; and IT operating costs consuming 68% of the total technology budget. Regulatory pressure was intensifying, with compliance teams spending thousands of hours manually reconciling data across disconnected systems.",
    solutionIntro:
      "Nex7 engineered a comprehensive, phased transformation roadmap designed to modernize the institution without disrupting ongoing operations — a critical constraint given 24/7 global transaction volumes exceeding $900 billion annually.",
    solutionPoints: [
      "Migrated core banking platform to cloud-native microservices architecture on AWS, enabling independent scaling and zero-downtime deployments",
      "Implemented AI-powered customer service suite including NLP chatbots handling 2.3M interactions monthly with 94% resolution rate",
      "Designed and launched an omnichannel digital banking platform spanning mobile, web, and in-branch kiosk experiences",
      "Deployed zero-trust cybersecurity framework with real-time threat intelligence and automated incident response",
      "Built a unified data lakehouse serving executive dashboards, compliance reporting, and ML model training pipelines",
      "Established a DevSecOps culture with CI/CD pipelines reducing deployment frequency from quarterly to daily",
    ],
    results: [
      { metric: "40%", description: "Reduction in IT operational costs", icon: <FaMoneyBillWave size={32} /> },
      { metric: "99.99%", description: "System uptime achieved", icon: <FaBolt size={32} /> },
      { metric: "3×", description: "Faster time-to-market for new features", icon: <FaRocket size={32} /> },
      { metric: "95%", description: "Customer satisfaction score", icon: <FaStar size={32} /> },
      { metric: "$280M", description: "Annual savings realized", icon: <FaChartLine size={32} /> },
      { metric: "48", description: "Countries successfully migrated", icon: <FaGlobe size={32} /> },
    ],
    technologies: ["AWS", "Kubernetes", "React", "Python", "MongoDB", "Terraform", "Kafka", "Datadog"],
    testimonial: {
      quote:
        "Nex7 didn't just modernize our infrastructure — they transformed how we think about technology. Their team embedded with ours, understood the nuances of our regulatory environment, and delivered results that exceeded every benchmark we set.",
      author: "John Smith",
      title: "Chief Technology Officer",
      company: "Global Bank Corporation",
      initials: "JS",
    },
    nextCase: { slug: "retail-ai", label: "Retail AI Transformation" },
    prevCase: null,
  },
  "retail-ai": {
    id: "retail-ai",
    title: "AI-Powered Inventory Optimization for Global Retailer",
    client: "RetailMax International",
    industry: "Retail & E-Commerce",
    duration: "8 months",
    year: "2024",
    teamSize: "16 specialists",
    heroImage:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1400&h=700&fit=crop",
    clientLogo: <FaShoppingCart size={28} />,
    overview:
      "RetailMax International operates 1,400+ stores across 22 countries. Overstocking and stockouts were costing the business an estimated $340M annually — a problem that traditional forecasting models, built on weekly aggregated data, simply could not solve at the required granularity.",
    challenge:
      "Manual, spreadsheet-driven forecasting was unable to account for regional demand variations, promotional uplift, or supply chain disruptions in real time. Warehouse teams were reactive rather than predictive, resulting in $180M in excess inventory and $160M in missed sales annually.",
    solutionIntro:
      "Nex7 designed a unified AI demand-sensing platform that ingests over 40 real-time data signals — POS transactions, weather, social sentiment, competitor pricing, and logistics telemetry — to generate SKU-level forecasts with rolling 13-week horizons.",
    solutionPoints: [
      "Built a proprietary demand-sensing ML model achieving 94% forecast accuracy at SKU/store level",
      "Integrated 40+ external data signals including weather APIs, social listening, and competitor pricing feeds",
      "Deployed automated replenishment engine reducing manual buyer intervention by 78%",
      "Created executive command center with real-time inventory health dashboards across all 22 countries",
      "Implemented dynamic safety-stock algorithms adapting to supply chain volatility",
    ],
    results: [
      { metric: "94%", description: "Forecast accuracy at SKU level", icon: <FaChartBar size={32} /> },
      { metric: "$340M", description: "Annual cost savings delivered", icon: <FaMoneyBillWave size={32} /> },
      { metric: "78%", description: "Reduction in manual interventions", icon: <FaRobot size={32} /> },
      { metric: "22", description: "Countries live simultaneously", icon: <FaGlobe size={32} /> },
    ],
    technologies: ["Python", "TensorFlow", "Snowflake", "dbt", "Airflow", "React", "GCP"],
    testimonial: {
      quote:
        "The forecast accuracy we now achieve was considered impossible by our previous vendor. Nex7 redefined what good looks like for our entire industry.",
      author: "Maria Chen",
      title: "Chief Supply Chain Officer",
      company: "RetailMax International",
      initials: "MC",
    },
    nextCase: null,
    prevCase: { slug: "featured", label: "Financial Digital Transformation" },
  },
};

// Map technology names to icons
const getTechIcon = (tech) => {
  const iconMap = {
    "AWS": <FaAws size={14} />,
    "Kubernetes": <SiKubernetes size={14} />,
    "React": <FaReact size={14} />,
    "Python": <FaPython size={14} />,
    "MongoDB": <SiMongodb size={14} />,
    "Terraform": <SiTerraform size={14} />,
    "Kafka": <SiApachekafka size={14} />,
    "Datadog": <SiDatadog size={14} />,
    "TensorFlow": <SiTensorflow size={14} />,
    "Snowflake": <SiSnowflake size={14} />,
    "dbt": <FaCode size={14} />,
    "Airflow": <SiApacheairflow size={14} />,
    "GCP": <SiGooglecloud size={14} />,
  };
  return iconMap[tech] || <FaCode size={14} />;
};

/* ─────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────── */
const CaseStudyDetail = () => {
  const { caseId } = useParams();
  const [readProgress, setReadProgress] = useState(0);
  const [activeTab, setActiveTab]       = useState("challenge");

  const cs = CASE_STUDIES[caseId] || CASE_STUDIES["featured"];

  /* ── Read progress ── */
  useEffect(() => {
    const onScroll = () => {
      const el    = document.documentElement;
      const total = el.scrollHeight - el.clientHeight;
      setReadProgress(total > 0 ? ((el.scrollTop || document.body.scrollTop) / total) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── Scroll to top on mount ── */
  useEffect(() => { window.scrollTo(0, 0); }, [caseId]);

  return (
    <>
      <style>{STYLES}</style>

      {/* ── READING PROGRESS ── */}
      <div className="csd-progress-bar" style={{ width: `${readProgress}%` }} />

      {/* ── HERO ── */}
      <section className="csd-hero" style={{ backgroundImage: `url(${cs.heroImage})` }}>
        <div className="csd-hero-overlay" />

        {/* Animated grid */}
        <div className="csd-hero-grid" />

        <div className="csd-hero-content">
          {/* Breadcrumb */}
          <div className="csd-breadcrumb">
            <Link to="/"            className="csd-bc-link"><FaHome size={12} /> Home</Link>
            <FaChevronRight size={10} className="csd-bc-sep-icon" />
            <Link to="/case-studies" className="csd-bc-link"><FaFolderOpen size={12} /> Case Studies</Link>
            <FaChevronRight size={10} className="csd-bc-sep-icon" />
            <span className="csd-bc-current">{cs.industry}</span>
          </div>

          {/* Badge */}
          <div className="csd-hero-badges">
            <span className="csd-hero-badge-industry">{cs.industry}</span>
            <span className="csd-hero-badge-duration"><FaClock size={11} /> {cs.duration}</span>
            <span className="csd-hero-badge-year"><FaCalendarAlt size={11} /> {cs.year}</span>
          </div>

          {/* Title */}
          <h1 className="csd-hero-title">{cs.title}</h1>

          {/* Client row */}
          <div className="csd-hero-client">
            <div className="csd-hero-client-logo">{cs.clientLogo}</div>
            <div>
              <div className="csd-hero-client-name">{cs.client}</div>
              <div className="csd-hero-client-sub"><FaUsers size={11} /> {cs.teamSize} · <FaClock size={11} /> {cs.duration}</div>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="csd-scroll-hint">
          <div className="csd-scroll-mouse"><div className="csd-scroll-dot" /></div>
          <span>Scroll to explore</span>
        </div>
      </section>

      {/* ── SHIMMER ACCENT ── */}
      <div className="csd-accent" />

      {/* ── PROJECT META STRIP ── */}
      <section className="csd-meta-strip">
        <div className="csd-container">
          <div className="csd-meta-grid">
            {[
              { label: "Client",     value: cs.client,    icon: <FaBuilding size={22} /> },
              { label: "Industry",   value: cs.industry,  icon: <FaIndustry size={22} /> },
              { label: "Duration",   value: cs.duration,  icon: <FaClock size={22} /> },
              { label: "Team Size",  value: cs.teamSize,  icon: <FaUsers size={22} /> },
              { label: "Year",       value: cs.year,      icon: <FaCalendarAlt size={22} /> },
            ].map((m) => (
              <div key={m.label} className="csd-meta-item">
                <div className="csd-meta-icon">{m.icon}</div>
                <div className="csd-meta-label">{m.label}</div>
                <div className="csd-meta-value">{m.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── OVERVIEW ── */}
      <section className="csd-overview-section">
        <div className="csd-container">
          <div className="csd-overview-grid">
            <div className="csd-overview-left">
              <div className="csd-section-eyebrow">Project Overview</div>
              <h2 className="csd-section-title">The <em>context</em> behind the work</h2>
              <p className="csd-overview-text">{cs.overview}</p>
              <div className="csd-tech-wrap">
                <div className="csd-tech-label"><FaServer size={12} /> Technologies Used</div>
                <div className="csd-tech-tags">
                  {cs.technologies.map((t) => (
                    <span key={t} className="csd-tech-tag">
                      {getTechIcon(t)} {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="csd-overview-right">
              <div className="csd-overview-img-card">
                <img src={cs.heroImage} alt={cs.title} />
                <div className="csd-overview-img-badge">
                  <span className="csd-oib-num">{cs.results.length}</span>
                  <span className="csd-oib-text">Key Results</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CHALLENGE / SOLUTION TABS ── */}
      <section className="csd-tabs-section">
        <div className="csd-container">
          <div className="csd-tabs-header">
            <div className="csd-section-eyebrow">Deep Dive</div>
            <h2 className="csd-section-title">Challenge &amp; <em>Solution</em></h2>
          </div>

          {/* Tab toggles */}
          <div className="csd-tab-toggles">
            {["challenge", "solution"].map((tab) => (
              <button
                key={tab}
                className={`csd-tab-toggle${activeTab === tab ? " active" : ""}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab === "challenge" ? <><FaPuzzlePiece /> The Challenge</> : <><FaLightbulb /> Our Solution</>}
              </button>
            ))}
          </div>

          {/* Challenge panel */}
          {activeTab === "challenge" && (
            <div className="csd-tab-panel" key="challenge">
              <div className="csd-challenge-grid">
                <div className="csd-challenge-text">
                  <p className="csd-body-text">{cs.challenge}</p>
                </div>
                <div className="csd-challenge-card">
                  <div className="csd-challenge-card-icon"><FaPuzzlePiece size={36} /></div>
                  <div className="csd-challenge-card-title">Core Problem</div>
                  <p className="csd-challenge-card-desc">
                    Legacy systems, rising costs, and inability to adapt to
                    modern digital demands across {cs.duration} of critical
                    business operations.
                  </p>
                  <div className="csd-challenge-stats">
                    <div className="csd-cs-stat">
                      <div className="csd-cs-stat-val">{cs.duration}</div>
                      <div className="csd-cs-stat-label">Project Duration</div>
                    </div>
                    <div className="csd-cs-stat">
                      <div className="csd-cs-stat-val">{cs.teamSize}</div>
                      <div className="csd-cs-stat-label">Nex7 Team</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Solution panel */}
          {activeTab === "solution" && (
            <div className="csd-tab-panel" key="solution">
              <p className="csd-body-text csd-solution-intro">{cs.solutionIntro}</p>
              <div className="csd-solution-list">
                {cs.solutionPoints.map((point, i) => (
                  <div key={i} className="csd-solution-item">
                    <div className="csd-solution-num">0{i + 1}</div>
                    <div className="csd-solution-body">
                      <p>{point}</p>
                    </div>
                    <div className="csd-solution-check"><FaCheckCircle size={16} /></div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── RESULTS ── */}
      <section className="csd-results-section">
        <div className="csd-container">
          <div className="csd-results-header">
            <div className="csd-section-eyebrow">Measurable Impact</div>
            <h2 className="csd-section-title">Results that <em>speak</em> for themselves</h2>
            <p className="csd-section-desc">
              Every metric below was independently verified post-implementation
            </p>
          </div>
          <div className="csd-results-grid">
            {cs.results.map((r, i) => (
              <div key={i} className="csd-result-card" style={{ animationDelay: `${i * 0.08}s` }}>
                <div className="csd-result-icon">{r.icon}</div>
                <div className="csd-result-metric">{r.metric}</div>
                <p className="csd-result-desc">{r.description}</p>
                <div className="csd-result-bar">
                  <div className="csd-result-bar-fill" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIAL ── */}
      <section className="csd-testimonial-section">
        <div className="csd-container">
          <div className="csd-testimonial-card">
            <FaQuoteLeft size={48} className="csd-quote-icon" />
            <blockquote className="csd-quote-text">
              {cs.testimonial.quote}
            </blockquote>
            <div className="csd-testimonial-author">
              <div className="csd-testimonial-avatar">
                {cs.testimonial.initials}
              </div>
              <div>
                <div className="csd-testimonial-name">{cs.testimonial.author}</div>
                <div className="csd-testimonial-role"><FaUserTie size={11} /> {cs.testimonial.title}</div>
                <div className="csd-testimonial-company"><FaBuilding size={11} /> {cs.testimonial.company}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── NAVIGATION ── */}
      <section className="csd-nav-section">
        <div className="csd-container">
          <div className="csd-nav-grid">
            <div className="csd-nav-left">
              {cs.prevCase ? (
                <Link to={`/case-studies/${cs.prevCase.slug}`} className="csd-nav-btn">
                  <FaArrowLeft className="csd-nav-arrow" />
                  <div>
                    <div className="csd-nav-btn-label">Previous Case</div>
                    <div className="csd-nav-btn-title">{cs.prevCase.label}</div>
                  </div>
                </Link>
              ) : (
                <Link to="/case-studies" className="csd-nav-btn">
                  <FaArrowLeft className="csd-nav-arrow" />
                  <div>
                    <div className="csd-nav-btn-label">Back to</div>
                    <div className="csd-nav-btn-title">All Case Studies</div>
                  </div>
                </Link>
              )}
            </div>
            <Link to="/case-studies" className="csd-nav-center-btn">
              <FaThLarge size={14} /> All Case Studies
            </Link>
            <div className="csd-nav-right">
              {cs.nextCase && (
                <Link to={`/case-studies/${cs.nextCase.slug}`} className="csd-nav-btn csd-nav-btn-right">
                  <div>
                    <div className="csd-nav-btn-label">Next Case</div>
                    <div className="csd-nav-btn-title">{cs.nextCase.label}</div>
                  </div>
                  <FaArrowRight className="csd-nav-arrow" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="csd-cta-section">
        <div className="csd-container">
          <div className="csd-cta-card">
            <div className="csd-cta-left">
              <span className="csd-cta-eyebrow"><FaTrophy size={12} /> Your Turn</span>
              <h3 className="csd-cta-title">
                Ready to write your own <em>success story</em>?
              </h3>
            </div>
            <div className="csd-cta-right">
              <Link to="/contact"      className="csd-cta-btn-white"><FaCalendarAlt /> Start Your Project</Link>
              <Link to="/case-studies" className="csd-cta-btn-ghost"><FaArrowLeft /> More Case Studies</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

/* ─────────────────────────────────────────────
   STYLES
───────────────────────────────────────────── */
const STYLES = `
  :root{--color-primary:#088395;--color-secondary:#09637e;--color-blue:#7ab2b2;--color-sky:#ebf4f6;--color-dark:#0a1628;--color-text:#2d4a58;--color-muted:#6b8fa0;--color-border:#d8edf2;--ease:cubic-bezier(0.4,0,0.2,1);}

  /* PROGRESS */
  .csd-progress-bar{position:fixed;top:0;left:0;z-index:9999;height:3px;background:linear-gradient(90deg,var(--color-primary),var(--color-blue));transition:width .1s linear;pointer-events:none;}

  /* HERO */
  .csd-hero{position:relative;min-height:620px;background-size:cover;background-position:center;display:flex;flex-direction:column;justify-content:flex-end;font-family:'DM Sans',sans-serif;overflow:hidden;}
  .csd-hero-overlay{position:absolute;inset:0;background:linear-gradient(to bottom,rgba(10,22,40,.25) 0%,rgba(10,22,40,.55) 45%,rgba(10,22,40,.95) 100%);}
  .csd-hero-grid{position:absolute;inset:0;background-image:linear-gradient(rgba(122,178,178,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(122,178,178,.06) 1px,transparent 1px);background-size:60px 60px;}
  .csd-hero-content{position:relative;z-index:2;max-width:1200px;margin:0 auto;padding:80px 40px 50px;width:100%;}
  .csd-breadcrumb{display:flex;align-items:center;gap:8px;margin-bottom:24px;flex-wrap:wrap;}
  .csd-bc-link{display:inline-flex;align-items:center;gap:6px;font-size:13px;color:rgba(255,255,255,.6);text-decoration:none;transition:color .2s;}
  .csd-bc-link:hover{color:var(--color-blue);}
  .csd-bc-sep-icon{color:rgba(255,255,255,.3);}
  .csd-bc-current{font-size:13px;color:var(--color-blue);font-weight:500;}
  .csd-hero-badges{display:flex;gap:10px;margin-bottom:20px;flex-wrap:wrap;}
  .csd-hero-badge-industry{padding:5px 14px;border-radius:100px;background:rgba(8,131,149,.78);backdrop-filter:blur(8px);color:#fff;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.06em;display:inline-flex;align-items:center;gap:6px;}
  .csd-hero-badge-duration,.csd-hero-badge-year{padding:5px 14px;border-radius:100px;background:rgba(255,255,255,.14);backdrop-filter:blur(8px);color:rgba(255,255,255,.85);font-size:11px;font-weight:500;border:1px solid rgba(255,255,255,.2);display:inline-flex;align-items:center;gap:6px;}
  .csd-hero-title{font-family:'Syne',sans-serif;font-size:clamp(1.9rem,4vw,3.2rem);font-weight:800;color:#fff;line-height:1.15;margin-bottom:30px;max-width:800px;}
  .csd-hero-client{display:flex;align-items:center;gap:16px;padding-top:24px;border-top:1px solid rgba(255,255,255,.15);}
  .csd-hero-client-logo{width:52px;height:52px;border-radius:14px;background:rgba(255,255,255,.15);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.25);display:flex;align-items:center;justify-content:center;}
  .csd-hero-client-name{font-family:'Syne',sans-serif;font-size:16px;font-weight:700;color:#fff;}
  .csd-hero-client-sub{display:flex;align-items:center;gap:8px;font-size:13px;color:rgba(255,255,255,.6);margin-top:3px;}
  .csd-scroll-hint{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;gap:8px;padding-bottom:28px;color:rgba(255,255,255,.45);font-size:12px;font-family:'DM Sans',sans-serif;}
  .csd-scroll-mouse{width:22px;height:34px;border:2px solid rgba(255,255,255,.3);border-radius:100px;display:flex;align-items:flex-start;justify-content:center;padding-top:5px;}
  .csd-scroll-dot{width:4px;height:8px;background:rgba(255,255,255,.5);border-radius:100px;animation:csdScrollDot 1.8s infinite;}
  @keyframes csdScrollDot{0%,100%{opacity:1;transform:translateY(0);}50%{opacity:.3;transform:translateY(6px);}}

  /* ACCENT */
  .csd-accent{height:4px;background:linear-gradient(90deg,var(--color-primary),var(--color-blue),var(--color-primary));background-size:200% 100%;animation:csdShimmer 3s infinite linear;}
  @keyframes csdShimmer{0%{background-position:-200% 0;}100%{background-position:200% 0;}}

  /* CONTAINER */
  .csd-container{max-width:1200px;margin:0 auto;padding:0 40px;font-family:'DM Sans',sans-serif;}

  /* META STRIP */
  .csd-meta-strip{background:var(--color-sky);border-bottom:1px solid var(--color-border);padding:0;}
  .csd-meta-grid{display:grid;grid-template-columns:repeat(5,1fr);}
  .csd-meta-item{padding:28px 20px;text-align:center;border-right:1px solid var(--color-border);transition:background .25s;}
  .csd-meta-item:last-child{border-right:none;}
  .csd-meta-item:hover{background:#fff;}
  .csd-meta-icon{margin-bottom:8px;}
  .csd-meta-label{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.07em;color:var(--color-muted);margin-bottom:5px;}
  .csd-meta-value{font-family:'Syne',sans-serif;font-size:15px;font-weight:700;color:var(--color-dark);}

  /* SECTION HEADERS */
  .csd-section-eyebrow{display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:.1em;color:var(--color-primary);margin-bottom:12px;}
  .csd-section-eyebrow::before,.csd-section-eyebrow::after{content:'';width:24px;height:1px;background:var(--color-primary);opacity:.5;}
  .csd-section-title{font-family:'Syne',sans-serif;font-size:clamp(1.8rem,3vw,2.5rem);font-weight:800;color:var(--color-dark);line-height:1.15;margin-bottom:16px;}
  .csd-section-title em{font-family:'Instrument Serif',serif;font-style:italic;color:var(--color-primary);}
  .csd-section-desc{font-size:16px;color:var(--color-muted);max-width:560px;margin:0 auto;line-height:1.7;}
  .csd-body-text{font-size:17px;color:var(--color-text);line-height:1.85;}

  /* OVERVIEW */
  .csd-overview-section{padding:80px 0;background:#fff;}
  .csd-overview-grid{display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:center;}
  .csd-overview-text{font-size:17px;color:var(--color-text);line-height:1.85;margin-bottom:36px;}
  .csd-tech-label{display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:.07em;color:var(--color-muted);margin-bottom:12px;}
  .csd-tech-tags{display:flex;flex-wrap:wrap;gap:8px;}
  .csd-tech-tag{display:inline-flex;align-items:center;gap:6px;padding:7px 16px;border-radius:100px;background:var(--color-sky);color:var(--color-primary);font-size:13px;font-weight:600;border:1.5px solid var(--color-border);transition:all .25s var(--ease);}
  .csd-tech-tag:hover{background:var(--color-primary);color:#fff;border-color:var(--color-primary);}
  .csd-overview-img-card{position:relative;border-radius:24px;overflow:hidden;box-shadow:0 24px 60px rgba(8,99,126,.15);}
  .csd-overview-img-card img{width:100%;height:340px;object-fit:cover;display:block;}
  .csd-overview-img-badge{position:absolute;bottom:20px;left:20px;background:#fff;border-radius:14px;padding:14px 20px;display:flex;align-items:center;gap:12px;box-shadow:0 8px 24px rgba(8,99,126,.2);}
  .csd-oib-num{font-family:'Syne',sans-serif;font-size:2rem;font-weight:800;color:var(--color-primary);line-height:1;}
  .csd-oib-text{font-size:13px;color:var(--color-muted);font-weight:500;}

  /* TABS */
  .csd-tabs-section{padding:80px 0;background:var(--color-sky);}
  .csd-tabs-header{text-align:center;margin-bottom:36px;}
  .csd-tab-toggles{display:flex;justify-content:center;gap:12px;margin-bottom:48px;flex-wrap:wrap;}
  .csd-tab-toggle{font-family:'DM Sans',sans-serif;font-size:14px;font-weight:600;padding:13px 32px;border-radius:100px;border:1.5px solid var(--color-border);background:#fff;color:var(--color-muted);cursor:pointer;transition:all .25s var(--ease);display:inline-flex;align-items:center;gap:8px;}
  .csd-tab-toggle.active,.csd-tab-toggle:hover{background:var(--color-primary);border-color:var(--color-primary);color:#fff;box-shadow:0 4px 16px rgba(8,131,149,.3);transform:translateY(-2px);}
  .csd-tab-panel{animation:csdFadeUp .4s var(--ease) both;}
  @keyframes csdFadeUp{from{opacity:0;transform:translateY(16px);}to{opacity:1;transform:translateY(0);}}

  /* Challenge panel */
  .csd-challenge-grid{display:grid;grid-template-columns:1fr 380px;gap:48px;align-items:start;}
  .csd-challenge-card{background:linear-gradient(135deg,var(--color-dark) 0%,var(--color-secondary) 100%);border-radius:24px;padding:32px;position:relative;overflow:hidden;}
  .csd-challenge-card::before{content:'';position:absolute;top:-40px;right:-40px;width:160px;height:160px;background:radial-gradient(circle,rgba(122,178,178,.2) 0%,transparent 70%);border-radius:50%;}
  .csd-challenge-card-icon{margin-bottom:16px;}
  .csd-challenge-card-title{font-family:'Syne',sans-serif;font-size:18px;font-weight:700;color:#fff;margin-bottom:10px;}
  .csd-challenge-card-desc{font-size:14px;color:rgba(255,255,255,.7);line-height:1.65;margin-bottom:24px;}
  .csd-challenge-stats{display:grid;grid-template-columns:1fr 1fr;gap:16px;border-top:1px solid rgba(255,255,255,.15);padding-top:20px;}
  .csd-cs-stat-val{font-family:'Syne',sans-serif;font-size:1.4rem;font-weight:800;color:var(--color-blue);}
  .csd-cs-stat-label{font-size:12px;color:rgba(255,255,255,.55);margin-top:3px;}

  /* Solution panel */
  .csd-solution-intro{margin-bottom:40px;max-width:760px;}
  .csd-solution-list{display:flex;flex-direction:column;gap:16px;}
  .csd-solution-item{display:flex;align-items:flex-start;gap:20px;background:#fff;border-radius:18px;padding:22px 26px;border:1px solid var(--color-border);transition:all .3s var(--ease);}
  .csd-solution-item:hover{transform:translateX(6px);border-color:var(--color-blue);box-shadow:0 8px 24px rgba(8,99,126,.08);}
  .csd-solution-num{font-family:'Syne',sans-serif;font-size:1.4rem;font-weight:800;color:var(--color-primary);opacity:.35;flex-shrink:0;line-height:1;margin-top:2px;}
  .csd-solution-body{flex:1;font-size:15px;color:var(--color-text);line-height:1.65;}
  .csd-solution-check{width:28px;height:28px;border-radius:50%;background:rgba(8,131,149,.1);color:var(--color-primary);display:flex;align-items:center;justify-content:center;flex-shrink:0;}
  .csd-solution-item:hover .csd-solution-check{background:var(--color-primary);color:#fff;}

  /* RESULTS */
  .csd-results-section{padding:80px 0;background:#fff;}
  .csd-results-header{text-align:center;margin-bottom:56px;}
  .csd-results-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;}
  .csd-result-card{background:var(--color-sky);border-radius:22px;padding:36px 28px;text-align:center;border:1px solid var(--color-border);position:relative;overflow:hidden;transition:all .35s var(--ease);animation:csdFadeUp .5s var(--ease) both;}
  .csd-result-card::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,var(--color-primary),var(--color-blue));transform:scaleX(0);transition:transform .3s var(--ease);}
  .csd-result-card:hover::before{transform:scaleX(1);}
  .csd-result-card:hover{transform:translateY(-8px);box-shadow:0 24px 48px rgba(8,99,126,.12);background:#fff;border-color:transparent;}
  .csd-result-icon{margin-bottom:16px;display:inline-block;}
  .csd-result-metric{font-family:'Syne',sans-serif;font-size:clamp(2rem,4vw,3rem);font-weight:800;color:var(--color-primary);line-height:1;margin-bottom:10px;}
  .csd-result-desc{font-size:14px;color:var(--color-muted);line-height:1.5;margin-bottom:20px;}
  .csd-result-bar{height:3px;background:var(--color-border);border-radius:100px;overflow:hidden;}
  .csd-result-bar-fill{height:100%;width:100%;background:linear-gradient(90deg,var(--color-primary),var(--color-blue));transform:scaleX(0);transform-origin:left;animation:csdBarFill 1.2s var(--ease) forwards .3s;}
  @keyframes csdBarFill{to{transform:scaleX(1);}}

  /* TESTIMONIAL */
  .csd-testimonial-section{padding:80px 0;background:var(--color-sky);}
  .csd-testimonial-card{background:linear-gradient(135deg,var(--color-dark) 0%,var(--color-secondary) 50%,var(--color-primary) 100%);border-radius:28px;padding:64px;text-align:center;position:relative;overflow:hidden;max-width:860px;margin:0 auto;}
  .csd-testimonial-card::before{content:'';position:absolute;top:-60px;right:-60px;width:280px;height:280px;background:radial-gradient(circle,rgba(122,178,178,.18) 0%,transparent 70%);border-radius:50%;pointer-events:none;}
  .csd-testimonial-card::after{content:'';position:absolute;bottom:-60px;left:-40px;width:220px;height:220px;background:radial-gradient(circle,rgba(8,131,149,.2) 0%,transparent 70%);border-radius:50%;pointer-events:none;}
  .csd-quote-icon{color:rgba(122,178,178,.35);margin-bottom:16px;}
  .csd-quote-text{font-family:'Instrument Serif',serif;font-style:italic;font-size:clamp(1.1rem,2vw,1.45rem);color:#fff;line-height:1.7;margin-bottom:40px;position:relative;z-index:1;max-width:680px;margin-left:auto;margin-right:auto;}
  .csd-testimonial-author{display:flex;align-items:center;justify-content:center;gap:18px;position:relative;z-index:1;}
  .csd-testimonial-avatar{width:56px;height:56px;border-radius:50%;background:linear-gradient(135deg,var(--color-blue),rgba(255,255,255,.4));display:flex;align-items:center;justify-content:center;font-family:'Syne',sans-serif;font-size:18px;font-weight:800;color:var(--color-dark);border:2px solid rgba(255,255,255,.3);}
  .csd-testimonial-name{font-family:'Syne',sans-serif;font-size:16px;font-weight:700;color:#fff;text-align:left;}
  .csd-testimonial-role{display:flex;align-items:center;gap:6px;font-size:13px;color:rgba(255,255,255,.65);margin-top:2px;text-align:left;}
  .csd-testimonial-company{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--color-blue);margin-top:2px;font-weight:500;text-align:left;}

  /* NAV */
  .csd-nav-section{padding:48px 0;background:#fff;border-top:1px solid var(--color-border);}
  .csd-nav-grid{display:grid;grid-template-columns:1fr auto 1fr;gap:20px;align-items:center;}
  .csd-nav-left{display:flex;justify-content:flex-start;}
  .csd-nav-right{display:flex;justify-content:flex-end;}
  .csd-nav-btn{display:flex;align-items:center;gap:16px;text-decoration:none;padding:18px 24px;border-radius:16px;border:1.5px solid var(--color-border);background:var(--color-sky);transition:all .3s var(--ease);}
  .csd-nav-btn:hover{border-color:var(--color-primary);background:#fff;box-shadow:0 8px 24px rgba(8,99,126,.1);transform:translateY(-2px);}
  .csd-nav-btn-right{flex-direction:row-reverse;}
  .csd-nav-arrow{font-size:18px;color:var(--color-primary);}
  .csd-nav-btn-label{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.06em;color:var(--color-muted);margin-bottom:3px;}
  .csd-nav-btn-title{font-family:'Syne',sans-serif;font-size:14px;font-weight:700;color:var(--color-dark);}
  .csd-nav-center-btn{display:inline-flex;align-items:center;gap:8px;padding:13px 28px;background:var(--color-sky);color:var(--color-primary);border-radius:100px;font-family:'Syne',sans-serif;font-size:13px;font-weight:700;text-decoration:none;border:1.5px solid var(--color-border);transition:all .3s var(--ease);white-space:nowrap;text-align:center;}
  .csd-nav-center-btn:hover{background:var(--color-primary);color:#fff;border-color:var(--color-primary);}

  /* CTA */
  .csd-cta-section{padding:0 0 80px;font-family:'DM Sans',sans-serif;}
  .csd-cta-card{background:linear-gradient(135deg,var(--color-dark) 0%,var(--color-secondary) 50%,var(--color-primary) 100%);border-radius:28px;padding:60px;display:flex;align-items:center;justify-content:space-between;gap:40px;position:relative;overflow:hidden;}
  .csd-cta-card::before{content:'';position:absolute;top:-60px;right:-60px;width:280px;height:280px;background:radial-gradient(circle,rgba(122,178,178,.2) 0%,transparent 70%);border-radius:50%;pointer-events:none;}
  .csd-cta-left{position:relative;z-index:2;}
  .csd-cta-eyebrow{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:.1em;color:var(--color-blue);margin-bottom:12px;}
  .csd-cta-title{font-family:'Syne',sans-serif;font-size:clamp(1.5rem,2.5vw,2rem);font-weight:800;color:#fff;line-height:1.2;max-width:500px;}
  .csd-cta-title em{font-family:'Instrument Serif',serif;font-style:italic;color:var(--color-blue);}
  .csd-cta-right{position:relative;z-index:2;display:flex;flex-direction:column;gap:12px;flex-shrink:0;}
  .csd-cta-btn-white{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:15px 32px;background:#fff;color:var(--color-primary);border:none;border-radius:100px;font-family:'Syne',sans-serif;font-size:14px;font-weight:700;cursor:pointer;text-decoration:none;transition:all .3s var(--ease);white-space:nowrap;}
  .csd-cta-btn-white:hover{background:var(--color-blue);color:var(--color-dark);transform:translateY(-2px);box-shadow:0 12px 28px rgba(0,0,0,.2);}
  .csd-cta-btn-ghost{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:13px 28px;background:transparent;border:1.5px solid rgba(255,255,255,.35);border-radius:100px;color:rgba(255,255,255,.85);font-family:'DM Sans',sans-serif;font-size:14px;font-weight:500;cursor:pointer;text-decoration:none;transition:all .3s var(--ease);white-space:nowrap;}
  .csd-cta-btn-ghost:hover{border-color:rgba(255,255,255,.7);background:rgba(255,255,255,.1);color:#fff;}

  /* RESPONSIVE */
  @media(max-width:1024px){.csd-overview-grid{grid-template-columns:1fr;}.csd-challenge-grid{grid-template-columns:1fr;}.csd-results-grid{grid-template-columns:repeat(2,1fr);}.csd-meta-grid{grid-template-columns:repeat(3,1fr);}  .csd-meta-item:nth-child(3){border-right:none;}}
  @media(max-width:768px){.csd-container{padding:0 20px;}.csd-results-grid{grid-template-columns:repeat(2,1fr);}.csd-cta-card{flex-direction:column;padding:36px 24px;}.csd-cta-right{align-items:stretch;width:100%;}.csd-hero-content{padding:60px 20px 40px;}.csd-nav-grid{grid-template-columns:1fr;gap:12px;}.csd-nav-left,.csd-nav-right{justify-content:center;}.csd-nav-center-btn{order:-1;}.csd-testimonial-card{padding:40px 28px;}.csd-meta-grid{grid-template-columns:repeat(2,1fr);}.csd-meta-item:nth-child(3){border-right:1px solid var(--color-border);}.csd-meta-item:nth-child(2n){border-right:none;}}
  @media(max-width:500px){.csd-results-grid{grid-template-columns:1fr;}}
`;

export default CaseStudyDetail;