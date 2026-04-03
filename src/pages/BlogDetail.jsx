// // pages/BlogDetail.jsx
// import React from "react";
// import { useParams, Link } from "react-router-dom";
// import { FaUser, FaCalendar, FaTag, FaFacebook, FaTwitter, FaLinkedin, FaEnvelope } from "react-icons/fa";

// const BlogDetail = () => {
//   const { blogId } = useParams();

//   const blogData = {
//     "1": {
//       title: "The Future of Digital Transformation in 2024",
//       category: "Articles",
//       author: "Sarah Johnson",
//       date: "January 15, 2024",
//       readTime: "5 min read",
//       image: "/assets/images/blog/digital-transformation-trends.webp",
//       content: `
//         <p>As we move further into 2024, digital transformation continues to evolve at an unprecedented pace. Organizations that embrace emerging technologies and adapt their strategies accordingly will be best positioned for success in the digital economy.</p>

//         <h3>Key Trends Shaping Digital Transformation</h3>
//         <p>The landscape of digital transformation is being reshaped by several key trends that business leaders need to understand and leverage:</p>

//         <h4>1. AI-Powered Automation</h4>
//         <p>Artificial intelligence is moving from experimentation to mainstream adoption. Companies are using AI to automate complex processes, enhance decision-making, and create personalized customer experiences at scale.</p>

//         <h4>2. Edge Computing</h4>
//         <p>With the proliferation of IoT devices, edge computing has become critical for processing data closer to its source. This reduces latency, improves performance, and enables real-time analytics.</p>

//         <h4>3. Cybersecurity Integration</h4>
//         <p>Security is no longer an afterthought but a fundamental component of digital transformation initiatives. Organizations are adopting zero-trust architectures and embedding security throughout the development lifecycle.</p>

//         <h3>Strategies for Success</h3>
//         <p>To succeed in digital transformation, organizations need to:</p>
//         <ul>
//           <li>Develop clear, measurable objectives aligned with business goals</li>
//           <li>Invest in talent and upskilling programs</li>
//           <li>Adopt agile methodologies and DevOps practices</li>
//           <li>Focus on customer experience as a competitive differentiator</li>
//           <li>Build scalable, cloud-native architectures</li>
//         </ul>

//         <p>The journey of digital transformation is ongoing. Organizations that view it as a continuous process of improvement and innovation will be the ones that thrive in the digital age.</p>
//       `,
//       tags: ["Digital Transformation", "Technology Trends", "Business Strategy"]
//     },
//     "2": {
//       title: "Cybersecurity Best Practices for Remote Workforces",
//       category: "Whitepapers",
//       author: "David Williams",
//       date: "January 10, 2024",
//       readTime: "10 min read",
//       image: "/assets/images/blog/cybersecurity-remote.webp",
//       content: `
//         <p>The shift to remote and hybrid work models has fundamentally changed the cybersecurity landscape. Organizations must adapt their security strategies to protect distributed workforces while maintaining productivity.</p>

//         <h3>Key Security Challenges</h3>
//         <p>Remote work introduces several unique security challenges:</p>
//         <ul>
//           <li>Securing home networks and personal devices</li>
//           <li>Managing access controls for distributed teams</li>
//           <li>Protecting sensitive data outside traditional network perimeters</li>
//           <li>Preventing phishing and social engineering attacks</li>
//           <li>Ensuring compliance with industry regulations</li>
//         </ul>

//         <h3>Essential Security Practices</h3>
//         <p>Implement these best practices to protect your remote workforce:</p>

//         <h4>1. Zero-Trust Security Model</h4>
//         <p>Adopt a zero-trust approach that verifies every access request, regardless of whether it comes from inside or outside the network.</p>

//         <h4>2. Multi-Factor Authentication (MFA)</h4>
//         <p>Require MFA for all remote access to company systems and data. This adds a critical layer of protection against compromised credentials.</p>

//         <h4>3. Endpoint Protection</h4>
//         <p>Deploy advanced endpoint detection and response (EDR) solutions to monitor and protect remote devices.</p>

//         <h4>4. Security Awareness Training</h4>
//         <p>Regular training helps employees recognize and avoid phishing attempts and other social engineering tactics.</p>

//         <h3>Conclusion</h3>
//         <p>Securing a remote workforce requires a comprehensive approach that combines technology, processes, and people. By implementing these best practices, organizations can significantly reduce their security risks while enabling productive remote work.</p>
//       `,
//       tags: ["Cybersecurity", "Remote Work", "Security Best Practices"]
//     }
//   };

//   const blog = blogData[blogId] || blogData["1"];

//   return (
//     <>
//       {/* Banner */}
//       <div className="blog-details-banner-large-image" style={{ backgroundImage: `url(${blog.image})` }}>
//         <div className="container h-100">
//           <div className="row h-100 align-items-center">
//             <div className="col-lg-12">
//               <div className="title-area-left text-center text-white">
//                 <h1 className="title text-white">{blog.title}</h1>
//                 <div className="meta d-flex justify-content-center gap-3 mt-3">
//                   <span><FaUser className="me-1" /> {blog.author}</span>
//                   <span><FaCalendar className="me-1" /> {blog.date}</span>
//                   <span><FaTag className="me-1" /> {blog.category}</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Blog Content */}
//       <div className="rts-section-gap">
//         <div className="container">
//           <div className="row">
//             <div className="col-lg-8 mx-auto">
//               <div className="blog-details-area-inner-content">
//                 <div dangerouslySetInnerHTML={{ __html: blog.content }} />

//                 {/* Tags */}
//                 <div className="details-tag mt-5 pt-4 border-top">
//                   <h6>Tags:</h6>
//                   {blog.tags.map((tag, idx) => (
//                     <button key={idx}>{tag}</button>
//                   ))}
//                 </div>

//                 {/* Share Section */}
//                 <div className="details-share mt-4">
//                   <h6>Share:</h6>
//                   <button><FaFacebook /></button>
//                   <button><FaTwitter /></button>
//                   <button><FaLinkedin /></button>
//                   <button><FaEnvelope /></button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Related Posts */}
//       <div className="rts-section-gap pt--0">
//         <div className="container">
//           <div className="row">
//             <div className="col-lg-12">
//               <div className="title-style-one center">
//                 <h2 className="title">Related Posts</h2>
//               </div>
//             </div>
//           </div>
//           <div className="row g-4 mt--20">
//             <div className="col-md-4">
//               <div className="single-blog-card-6">
//                 <Link to="/insights/2" className="thumbnail d-block overflow-hidden rounded-top">
//                   <img src="/assets/images/blog/related-1.webp" alt="Related Post" className="w-100" />
//                 </Link>
//                 <div className="inner-content p-4">
//                   <h4 className="title">The ROI of Digital Transformation</h4>
//                   <Link to="/insights/2" className="rts-read-more">Read More</Link>
//                 </div>
//               </div>
//             </div>
//             <div className="col-md-4">
//               <div className="single-blog-card-6">
//                 <Link to="/insights/2" className="thumbnail d-block overflow-hidden rounded-top">
//                   <img src="/assets/images/blog/related-2.webp" alt="Related Post" className="w-100" />
//                 </Link>
//                 <div className="inner-content p-4">
//                   <h4 className="title">Cloud Migration Strategies</h4>
//                   <Link to="/insights/2" className="rts-read-more">Read More</Link>
//                 </div>
//               </div>
//             </div>
//             <div className="col-md-4">
//               <div className="single-blog-card-6">
//                 <Link to="/insights/2" className="thumbnail d-block overflow-hidden rounded-top">
//                   <img src="/assets/images/blog/related-3.webp" alt="Related Post" className="w-100" />
//                 </Link>
//                 <div className="inner-content p-4">
//                   <h4 className="title">AI in Business: A Practical Guide</h4>
//                   <Link to="/insights/2" className="rts-read-more">Read More</Link>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default BlogDetail;
// pages/BlogDetail.jsx
import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getBlogPostBySlug, getBlogPosts } from "../services/api";
import { 
  FaCalendar, FaClock, FaUser, FaTag, FaEnvelope, 
  FaLinkedin, FaTwitter, FaFacebook, FaLink, FaCheck,
  FaArrowLeft, FaNewspaper, FaHome, FaFolderOpen,
  FaBookOpen, FaSpinner, FaExclamationTriangle
} from "react-icons/fa";

/* ─────────────────────────────────────────────
   HELPERS
───────────────────────────────────────────── */
const formatDate = (d) =>
  new Date(d).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

const getAuthorName = (post) =>
  post?._embedded?.author?.[0]?.name || post?.author || "Nex7 Team";

const getCategories = (post) => {
  if (post?._embedded?.["wp:term"]?.[0])
    return post._embedded["wp:term"][0].map((t) => t.name);
  if (post?.category) return [post.category];
  return ["Article"];
};

const getFeaturedImage = (post) =>
  post?._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
  post?.featuredImage ||
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1400&h=600&fit=crop";

const getTitle = (post) => post?.title?.rendered || post?.title || "";
const getContent = (post) => post?.content?.rendered || post?.content || "";

const getExcerpt = (post) => {
  const raw = post?.excerpt?.rendered || post?.excerpt || "";
  return raw.replace(/<[^>]*>/g, "").substring(0, 130) + "…";
};

const getReadTime = (post) => {
  if (post?.readTime) return post.readTime;
  const words = getContent(post)
    .replace(/<[^>]*>/g, "")
    .split(/\s+/).length;
  return `${Math.ceil(words / 200)} min read`;
};

const getInitials = (name) =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();

/* ─────────────────────────────────────────────
   FALLBACK DATA
───────────────────────────────────────────── */
const FALLBACK_POSTS = [
  {
    id: 1,
    title: "The Future of Digital Transformation: Trends to Watch in 2024",
    slug: "future-digital-transformation-trends-2024",
    excerpt:
      "Explore the key trends shaping digital transformation in 2024, from AI integration to sustainable tech practices.",
    date: "2024-03-15",
    author: "Sarah Johnson",
    authorTitle: "CEO & Digital Transformation Expert",
    category: "Digital Transformation",
    readTime: "8 min read",
    featuredImage:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1400&h=600&fit=crop",
    content: `
      <p>Digital transformation is no longer optional — it's a survival imperative. As we move through 2024, the convergence of artificial intelligence, cloud computing, and data analytics is fundamentally reshaping how businesses operate and compete.</p>
      <h2>The Acceleration of AI Integration</h2>
      <p>Artificial intelligence has moved from a buzzword to a core business tool. Companies that have successfully embedded AI into their workflows report productivity gains of 30–40%, with some sectors seeing even more dramatic improvements. The key lies not in deploying AI for its own sake, but in identifying specific pain points where intelligent automation delivers measurable value.</p>
      <p>From predictive maintenance in manufacturing to personalized customer experiences in retail, the applications are as diverse as the industries adopting them. The organizations leading this charge share a common trait: they started with a clear business problem, not a technology solution.</p>
      <h2>Cloud-Native Architectures Take Center Stage</h2>
      <p>The debate between on-premise and cloud has largely been settled — the question now is how to architect cloud environments for maximum agility and resilience. Multi-cloud strategies are becoming the norm, with 87% of enterprises reporting they use services from more than one cloud provider.</p>
      <p>This shift demands new skill sets from IT teams and new governance frameworks from leadership. Organizations that invest in cloud literacy across all levels of the business — not just IT — are consistently outperforming those that treat cloud as a purely technical initiative.</p>
      <h2>Data as a Strategic Asset</h2>
      <p>The organizations winning in 2024 are those that have learned to treat data not as a byproduct of business operations, but as a primary strategic asset. This means investing in data governance, building data literacy across the workforce, and creating the infrastructure to turn raw data into actionable insights in near real-time.</p>
      <blockquote>The companies that will thrive in the next decade are not necessarily the ones with the most data — they're the ones that can act on it fastest.</blockquote>
      <h2>The Human Element</h2>
      <p>Technology is only half the equation. The most sophisticated digital transformation initiatives fail when they ignore the cultural and organizational dimensions of change. Leaders who invest as heavily in change management and workforce development as they do in technology are seeing far better returns on their transformation investments.</p>
      <p>As you plan your digital strategy for the coming year, remember that sustainable transformation is a continuous journey — not a destination. The organizations that build adaptability into their DNA, rather than chasing individual technology trends, are the ones that will still be thriving a decade from now.</p>
    `,
  },
  {
    id: 2,
    title: "Cybersecurity Best Practices for Remote Workforce",
    slug: "cybersecurity-best-practices-remote-workforce",
    excerpt:
      "Essential security measures to protect your organization in the era of hybrid work environments.",
    date: "2024-03-10",
    author: "David Williams",
    category: "Cybersecurity",
    readTime: "6 min read",
    featuredImage:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=500&fit=crop",
    content: "<p>Cybersecurity content here...</p>",
  },
  {
    id: 3,
    title: "Maximizing ROI with Cloud Migration",
    slug: "maximizing-roi-cloud-migration",
    excerpt:
      "Learn how to optimize your cloud investment and achieve maximum return on your migration strategy.",
    date: "2024-03-05",
    author: "Michael Chen",
    category: "Cloud Computing",
    readTime: "10 min read",
    featuredImage:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=500&fit=crop",
    content: "<p>Cloud migration content here...</p>",
  },
  {
    id: 4,
    title: "Implementing AI in Manufacturing: A Case Study",
    slug: "implementing-ai-manufacturing-case-study",
    excerpt:
      "Real-world examples of how artificial intelligence is revolutionizing manufacturing processes.",
    date: "2024-02-28",
    author: "Dr. Priya Patel",
    category: "Artificial Intelligence",
    readTime: "12 min read",
    featuredImage:
      "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=800&h=500&fit=crop",
    content: "<p>AI manufacturing content here...</p>",
  },
];

/* ─────────────────────────────────────────────
   RELATED CARD SUB-COMPONENT
───────────────────────────────────────────── */
const RelatedCard = ({ post, index }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className={`bd-related-card${hovered ? " hovered" : ""}`}
      style={{ animationDelay: `${index * 0.1}s` }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Link to={`/insights/${post.slug}`} className="bd-related-img-wrap">
        <img src={getFeaturedImage(post)} alt={getTitle(post)} loading="lazy" />
        <span className="bd-related-cat">{getCategories(post)[0]}</span>
      </Link>
      <div className="bd-related-body">
        <div className="bd-related-meta">
          <FaCalendar size={12} /> {formatDate(post.date)}
          <span className="bd-dot" /> <FaClock size={12} /> {getReadTime(post)}
        </div>
        <Link to={`/insights/${post.slug}`}>
          <h4 className="bd-related-title">{getTitle(post)}</h4>
        </Link>
        <p className="bd-related-excerpt">{getExcerpt(post)}</p>
        <Link to={`/insights/${post.slug}`} className="bd-related-read">
          Read More <span className="bd-related-arrow">→</span>
        </Link>
      </div>
    </div>
  );
};

/* ─────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────── */
const BlogDetail = () => {
  const { blogId } = useParams();
  const [blog, setBlog] = useState(null);
  const [relatedPosts, setRelatedPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [copySuccess, setCopySuccess] = useState(false);
  const [readProgress, setReadProgress] = useState(0);

  /* ── Fetch ── */
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        let post = await getBlogPostBySlug(blogId).catch(() => null);
        if (!post) {
          post =
            FALLBACK_POSTS.find(
              (p) => p.slug === blogId || String(p.id) === blogId,
            ) || null;
        }
        if (!post) {
          setError("Blog post not found");
          setLoading(false);
          return;
        }
        setBlog(post);

        let all = [];
        try {
          all = await getBlogPosts(1, 4);
        } catch {
          all = FALLBACK_POSTS;
        }
        setRelatedPosts(
          all
            .filter((p) => p.id !== post.id && String(p.slug) !== blogId)
            .slice(0, 3),
        );
      } catch {
        setError("Failed to load blog post");
      } finally {
        setLoading(false);
      }
    };
    if (blogId) fetchData();
  }, [blogId]);

  /* ── Read progress ── */
  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const total = el.scrollHeight - el.clientHeight;
      setReadProgress(
        total > 0
          ? ((el.scrollTop || document.body.scrollTop) / total) * 100
          : 0,
      );
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── Share ── */
  const shareUrl = typeof window !== "undefined" ? window.location.href : "";
  const shareTitle = blog ? getTitle(blog) : "";

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(shareUrl);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  /* ── States ── */
  if (loading)
    return (
      <>
        <style>{STYLES}</style>
        <div className="bd-loading-screen">
          <div className="bd-spinner"><FaSpinner /></div>
          <p className="bd-loading-text">Loading article…</p>
        </div>
      </>
    );

  if (error || !blog)
    return (
      <>
        <style>{STYLES}</style>
        <div className="bd-error-screen">
          <div className="bd-error-icon"><FaNewspaper size={48} /></div>
          <h2 className="bd-error-title">Post Not Found</h2>
          <p className="bd-error-desc">
            {error || "The article you're looking for doesn't exist."}
          </p>
          <Link to="/insights" className="bd-back-btn">
            <FaArrowLeft /> Back to Insights
          </Link>
        </div>
      </>
    );

  const cats = getCategories(blog);
  const authorName = getAuthorName(blog);

  return (
    <>
      <style>{STYLES}</style>

      {/* ── READING PROGRESS ── */}
      <div className="bd-progress-bar" style={{ width: `${readProgress}%` }} />

      {/* ── HERO ── */}
      <section
        className="bd-hero"
        style={{ backgroundImage: `url(${getFeaturedImage(blog)})` }}
      >
        <div className="bd-hero-overlay" />
        <div className="bd-hero-content">
          <div className="bd-breadcrumb">
            <Link to="/" className="bd-bc-link">
              <FaHome size={12} /> Home
            </Link>
            <span className="bd-bc-sep">›</span>
            <Link to="/insights" className="bd-bc-link">
              <FaBookOpen size={12} /> Insights
            </Link>
            <span className="bd-bc-sep">›</span>
            <span className="bd-bc-current">{cats[0]}</span>
          </div>

          <div className="bd-hero-cats">
            {cats.map((c) => (
              <span key={c} className="bd-hero-cat-badge">
                {c}
              </span>
            ))}
            <span className="bd-hero-read-badge"><FaClock size={11} /> {getReadTime(blog)}</span>
          </div>

          <h1 className="bd-hero-title">{getTitle(blog)}</h1>

          <div className="bd-hero-meta">
            <div className="bd-hero-author">
              <div className="bd-author-avatar">{getInitials(authorName)}</div>
              <div>
                <div className="bd-author-name">{authorName}</div>
                {blog.authorTitle && (
                  <div className="bd-author-role">{blog.authorTitle}</div>
                )}
              </div>
            </div>
            <div className="bd-hero-meta-right">
              <span><FaCalendar size={12} /> {formatDate(blog.date)}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── SHIMMER ACCENT ── */}
      <div className="bd-accent" />

      {/* ── CONTENT ── */}
      <section className="bd-main-section">
        <div className="bd-container">
          <div className="bd-content-grid">
            {/* ARTICLE */}
            <article className="bd-article">
              <div
                className="bd-prose"
                dangerouslySetInnerHTML={{ __html: getContent(blog) }}
              />

              {/* Tags */}
              {cats.length > 0 && (
                <div className="bd-tags-row">
                  <span className="bd-tags-label">Topics:</span>
                  <div className="bd-tags">
                    {cats.map((c) => (
                      <Link
                        key={c}
                        to={`/insights?category=${encodeURIComponent(c)}`}
                        className="bd-tag"
                      >
                        {c}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Share card */}
              <div className="bd-share-card">
                <div className="bd-share-left">
                  <div className="bd-share-title">Found this useful?</div>
                  <div className="bd-share-sub">Share it with your network</div>
                </div>
                <div className="bd-share-btns">
                  <a
                    href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(shareTitle)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="bd-share-btn bd-share-li"
                    title="LinkedIn"
                  >
                    <FaLinkedin size={16} />
                  </a>
                  <a
                    href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareTitle)}&url=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="bd-share-btn bd-share-tw"
                    title="X / Twitter"
                  >
                    <FaTwitter size={16} />
                  </a>
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="bd-share-btn bd-share-fb"
                    title="Facebook"
                  >
                    <FaFacebook size={16} />
                  </a>
                  <a
                    href={`mailto:?subject=${encodeURIComponent(shareTitle)}&body=${encodeURIComponent(shareUrl)}`}
                    className="bd-share-btn bd-share-em"
                    title="Email"
                  >
                    <FaEnvelope size={16} />
                  </a>
                  <button
                    onClick={handleCopyLink}
                    className={`bd-share-btn bd-share-copy${copySuccess ? " copied" : ""}`}
                    title="Copy link"
                  >
                    {copySuccess ? <FaCheck size={14} /> : <FaLink size={14} />}
                  </button>
                </div>
              </div>

              {/* Author bio */}
              <div className="bd-author-card">
                <div className="bd-author-card-avatar">
                  {getInitials(authorName)}
                </div>
                <div className="bd-author-card-body">
                  <div className="bd-author-card-name">{authorName}</div>
                  {blog.authorTitle && (
                    <div className="bd-author-card-role">
                      {blog.authorTitle}
                    </div>
                  )}
                  <p className="bd-author-card-bio">
                    Expert at Nex7 specializing in {cats[0]}. Helping
                    organizations navigate complex technology decisions and
                    build future-ready digital infrastructure.
                  </p>
                </div>
              </div>

              {/* Back */}
              <div className="bd-back-row">
                <Link to="/insights" className="bd-back-btn">
                  <FaArrowLeft /> Back to All Insights
                </Link>
              </div>
            </article>

            {/* SIDEBAR */}
            <aside className="bd-sidebar">
              {/* Article Info */}
              <div className="bd-sidebar-card">
                <div className="bd-sidebar-card-title">Article Info</div>
                <div className="bd-sidebar-rows">
                  {[
                    {
                      icon: <FaCalendar size={16} />,
                      label: "Published",
                      val: formatDate(blog.date),
                    },
                    {
                      icon: <FaClock size={16} />,
                      label: "Read Time",
                      val: getReadTime(blog),
                    },
                    {
                      icon: <FaUser size={16} />,
                      label: "Author",
                      val: authorName,
                    },
                    {
                      icon: <FaTag size={16} />,
                      label: "Category",
                      val: cats[0],
                    },
                  ].map((r) => (
                    <div key={r.label} className="bd-sidebar-row">
                      <div className="bd-sidebar-row-icon">{r.icon}</div>
                      <div>
                        <div className="bd-sidebar-row-label">{r.label}</div>
                        <div className="bd-sidebar-row-val">{r.val}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Share */}
              <div className="bd-sidebar-card">
                <div className="bd-sidebar-card-title">Share Article</div>
                <div className="bd-sidebar-share">
                  <a
                    href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="bd-ss-btn bd-ss-li"
                  >
                    <FaLinkedin size={14} /> LinkedIn
                  </a>
                  <a
                    href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareTitle)}&url=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="bd-ss-btn bd-ss-tw"
                  >
                    <FaTwitter size={14} /> X / Twitter
                  </a>
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="bd-ss-btn bd-ss-fb"
                  >
                    <FaFacebook size={14} /> Facebook
                  </a>
                  <button
                    onClick={handleCopyLink}
                    className={`bd-ss-btn bd-ss-copy${copySuccess ? " copied" : ""}`}
                  >
                    {copySuccess ? <FaCheck size={14} /> : <FaLink size={14} />} {copySuccess ? "Copied!" : "Copy Link"}
                  </button>
                </div>
              </div>

              {/* Newsletter */}
              <div className="bd-sidebar-nl">
                <div className="bd-sidebar-nl-icon"><FaEnvelope size={24} /></div>
                <div className="bd-sidebar-nl-title">Stay Informed</div>
                <p className="bd-sidebar-nl-desc">
                  Get the latest insights delivered to your inbox weekly.
                </p>
                <input
                  className="bd-sidebar-nl-input"
                  type="email"
                  placeholder="Your email address"
                />
                <button className="bd-sidebar-nl-btn">Subscribe →</button>
                <div className="bd-sidebar-nl-note">
                  No spam. Unsubscribe anytime.
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ── RELATED POSTS ── */}
      {relatedPosts.length > 0 && (
        <section className="bd-related-section">
          <div className="bd-container">
            <div className="bd-related-header">
              <div className="bd-section-eyebrow">Keep Reading</div>
              <h2 className="bd-section-title">
                Related <em>Articles</em>
              </h2>
              <p className="bd-section-desc">
                More insights you might find valuable
              </p>
            </div>
            <div className="bd-related-grid">
              {relatedPosts.map((post, i) => (
                <RelatedCard key={post.id || post.slug} post={post} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA ── */}
      <section className="bd-cta-section">
        <div className="bd-container">
          <div className="bd-cta-card">
            <div className="bd-cta-left">
              <span className="bd-cta-eyebrow">✦ Next Step</span>
              <h3 className="bd-cta-title">
                Ready to put these insights into <em>action</em>?
              </h3>
            </div>
            <div className="bd-cta-right">
              <Link to="/contact" className="bd-cta-btn-white">
                <FaCalendar /> Book a Free Consultation
              </Link>
              <Link to="/insights" className="bd-cta-btn-ghost">
                <FaArrowLeft /> More Articles
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
/* ─────────────────────────────────────────────
   STYLES  (scoped with bd- prefix)
───────────────────────────────────────────── */
const STYLES = `
  :root{--color-primary:#088395;--color-secondary:#09637e;--color-blue:#7ab2b2;--color-sky:#ebf4f6;--color-dark:#0a1628;--color-text:#2d4a58;--color-muted:#6b8fa0;--color-border:#d8edf2;--ease:cubic-bezier(0.4,0,0.2,1);}

  /* PROGRESS */
  .bd-progress-bar{position:fixed;top:0;left:0;z-index:9999;height:3px;background:linear-gradient(90deg,var(--color-primary),var(--color-blue));transition:width .1s linear;pointer-events:none;}

  /* LOADING */
  .bd-loading-screen{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:60vh;gap:20px;font-family:'DM Sans',sans-serif;}
  .bd-spinner{width:44px;height:44px;border:3px solid var(--color-sky);border-top-color:var(--color-primary);border-radius:50%;animation:bdSpin .7s linear infinite;}
  @keyframes bdSpin{to{transform:rotate(360deg);}}
  .bd-loading-text{font-size:15px;color:var(--color-muted);}

  /* ERROR */
  .bd-error-screen{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:60vh;text-align:center;padding:40px;font-family:'DM Sans',sans-serif;}
  .bd-error-icon{font-size:64px;margin-bottom:20px;opacity:.35;}
  .bd-error-title{font-family:'Syne',sans-serif;font-size:1.8rem;font-weight:800;color:var(--color-dark);margin-bottom:12px;}
  .bd-error-desc{color:var(--color-muted);margin-bottom:28px;}

  /* HERO */
  .bd-hero{position:relative;min-height:560px;background-size:cover;background-position:center;display:flex;align-items:flex-end;font-family:'DM Sans',sans-serif;}
  .bd-hero-overlay{position:absolute;inset:0;background:linear-gradient(to bottom,rgba(10,22,40,.25) 0%,rgba(10,22,40,.6) 50%,rgba(10,22,40,.93) 100%);}
  .bd-hero-content{position:relative;z-index:2;max-width:1200px;margin:0 auto;padding:80px 40px 60px;width:100%;}
  .bd-breadcrumb{display:flex;align-items:center;gap:8px;margin-bottom:22px;flex-wrap:wrap;}
  .bd-bc-link{font-size:13px;color:rgba(255,255,255,.6);text-decoration:none;transition:color .2s;}
  .bd-bc-link:hover{color:var(--color-blue);}
  .bd-bc-sep{color:rgba(255,255,255,.3);font-size:12px;}
  .bd-bc-current{font-size:13px;color:var(--color-blue);font-weight:500;}
  .bd-hero-cats{display:flex;gap:10px;margin-bottom:20px;flex-wrap:wrap;}
  .bd-hero-cat-badge{padding:5px 14px;border-radius:100px;background:rgba(8,131,149,.78);backdrop-filter:blur(8px);color:#fff;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.06em;}
  .bd-hero-read-badge{padding:5px 14px;border-radius:100px;background:rgba(255,255,255,.14);backdrop-filter:blur(8px);color:rgba(255,255,255,.85);font-size:11px;font-weight:500;border:1px solid rgba(255,255,255,.2);}
  .bd-hero-title{font-family:'Syne',sans-serif;font-size:clamp(1.8rem,4vw,3rem);font-weight:800;color:#fff;line-height:1.18;margin-bottom:28px;max-width:820px;}
  .bd-hero-meta{display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap;padding-top:24px;border-top:1px solid rgba(255,255,255,.15);}
  .bd-hero-author{display:flex;align-items:center;gap:14px;}
  .bd-author-avatar{width:46px;height:46px;border-radius:50%;background:linear-gradient(135deg,var(--color-primary),var(--color-blue));display:flex;align-items:center;justify-content:center;font-family:'Syne',sans-serif;font-size:16px;font-weight:700;color:#fff;flex-shrink:0;border:2px solid rgba(255,255,255,.3);}
  .bd-author-name{font-size:15px;font-weight:600;color:#fff;}
  .bd-author-role{font-size:12px;color:rgba(255,255,255,.6);margin-top:2px;}
  .bd-hero-meta-right{font-size:13px;color:rgba(255,255,255,.65);display:flex;align-items:center;gap:16px;}

  /* ACCENT */
  .bd-accent{height:4px;background:linear-gradient(90deg,var(--color-primary),var(--color-blue),var(--color-primary));background-size:200% 100%;animation:bdShimmer 3s infinite linear;}
  @keyframes bdShimmer{0%{background-position:-200% 0;}100%{background-position:200% 0;}}

  /* MAIN */
  .bd-main-section{padding:60px 0 80px;background:#fff;font-family:'DM Sans',sans-serif;}
  .bd-container{max-width:1200px;margin:0 auto;padding:0 40px;}
  .bd-content-grid{display:grid;grid-template-columns:1fr 340px;gap:56px;align-items:start;}

  /* PROSE */
  .bd-prose{font-size:17px;line-height:1.85;color:var(--color-text);margin-bottom:48px;}
  .bd-prose h2{font-family:'Syne',sans-serif;font-size:1.7rem;font-weight:800;color:var(--color-dark);margin:48px 0 18px;padding-bottom:12px;border-bottom:2px solid var(--color-sky);}
  .bd-prose h3{font-family:'Syne',sans-serif;font-size:1.3rem;font-weight:700;color:var(--color-dark);margin:36px 0 14px;}
  .bd-prose p{margin-bottom:22px;}
  .bd-prose a{color:var(--color-primary);text-decoration:underline;}
  .bd-prose ul,.bd-prose ol{margin:16px 0 22px 24px;display:flex;flex-direction:column;gap:8px;}
  .bd-prose li::marker{color:var(--color-primary);}
  .bd-prose blockquote{margin:36px 0;padding:24px 32px;border-left:4px solid var(--color-primary);background:var(--color-sky);border-radius:0 16px 16px 0;font-family:'Instrument Serif',serif;font-style:italic;font-size:1.15rem;color:var(--color-secondary);line-height:1.7;}
  .bd-prose img{width:100%;border-radius:16px;margin:28px 0;box-shadow:0 8px 32px rgba(8,99,126,.12);}
  .bd-prose pre{background:var(--color-dark);color:#e2e8f0;border-radius:14px;padding:24px;overflow-x:auto;font-size:14px;line-height:1.7;margin:28px 0;}
  .bd-prose code{background:var(--color-sky);color:var(--color-secondary);padding:2px 8px;border-radius:6px;font-size:14px;}
  .bd-prose pre code{background:none;color:inherit;padding:0;}

  /* TAGS */
  .bd-tags-row{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:36px;padding:20px 0;border-top:1px solid var(--color-border);border-bottom:1px solid var(--color-border);}
  .bd-tags-label{font-size:13px;font-weight:600;text-transform:uppercase;letter-spacing:.06em;color:var(--color-muted);}
  .bd-tags{display:flex;gap:8px;flex-wrap:wrap;}
  .bd-tag{padding:6px 16px;border-radius:100px;background:var(--color-sky);color:var(--color-primary);font-size:13px;font-weight:500;text-decoration:none;border:1.5px solid var(--color-border);transition:all .25s var(--ease);}
  .bd-tag:hover{background:var(--color-primary);color:#fff;border-color:var(--color-primary);}

  /* SHARE CARD */
  .bd-share-card{background:var(--color-sky);border-radius:20px;padding:24px 28px;display:flex;align-items:center;justify-content:space-between;gap:24px;margin-bottom:40px;flex-wrap:wrap;border:1px solid var(--color-border);}
  .bd-share-title{font-family:'Syne',sans-serif;font-size:16px;font-weight:700;color:var(--color-dark);}
  .bd-share-sub{font-size:13px;color:var(--color-muted);margin-top:3px;}
  .bd-share-btns{display:flex;gap:10px;flex-wrap:wrap;}
  .bd-share-btn{width:42px;height:42px;border-radius:12px;border:none;display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:700;cursor:pointer;text-decoration:none;transition:all .25s var(--ease);}
  .bd-share-li{background:#0077b5;color:#fff;}
  .bd-share-tw{background:#000;color:#fff;}
  .bd-share-fb{background:#1877f2;color:#fff;}
  .bd-share-em{background:#e05555;color:#fff;}
  .bd-share-copy{background:var(--color-primary);color:#fff;}
  .bd-share-copy.copied{background:#22c55e;}
  .bd-share-btn:hover{box-shadow:0 6px 16px rgba(0,0,0,.2);}
  .bd-share-btn:hover svg{fill:white}

  /* AUTHOR CARD */
  .bd-author-card{background:linear-gradient(135deg,var(--color-sky) 0%,#fff 100%);border-radius:20px;padding:28px 32px;display:flex;gap:22px;border:1px solid var(--color-border);margin-bottom:36px;}
  .bd-author-card-avatar{width:64px;height:64px;flex-shrink:0;border-radius:16px;background:linear-gradient(135deg,var(--color-primary),var(--color-blue));display:flex;align-items:center;justify-content:center;font-family:'Syne',sans-serif;font-size:20px;font-weight:800;color:#fff;}
  .bd-author-card-name{font-family:'Syne',sans-serif;font-size:17px;font-weight:700;color:var(--color-dark);margin-bottom:3px;}
  .bd-author-card-role{font-size:13px;color:var(--color-primary);margin-bottom:10px;font-weight:500;}
  .bd-author-card-bio{font-size:14px;color:var(--color-muted);line-height:1.65;margin:0;}

  /* BACK */
  .bd-back-row{padding-top:8px;}
  .bd-back-btn{display:inline-flex;align-items:center;gap:8px;padding:13px 28px;background:var(--color-sky);color:var(--color-primary);border-radius:100px;font-family:'DM Sans',sans-serif;font-size:14px;font-weight:600;text-decoration:none;border:1.5px solid var(--color-border);transition:all .3s var(--ease);}
  .bd-back-btn:hover{background:var(--color-primary);color:#fff;border-color:var(--color-primary);transform:translateX(-4px);}

  /* SIDEBAR */
  .bd-sidebar{display:flex;flex-direction:column;gap:24px;position:sticky;top:80px;}
  .bd-sidebar-card{background:var(--color-sky);border-radius:20px;padding:24px;border:1px solid var(--color-border);}
  .bd-sidebar-card-title{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:.07em;color:var(--color-secondary);margin-bottom:18px;padding-bottom:12px;border-bottom:1px solid var(--color-border);}
  .bd-sidebar-rows{display:flex;flex-direction:column;gap:14px;}
  .bd-sidebar-row{display:flex;align-items:flex-start;gap:12px;}
  .bd-sidebar-row-icon{width:34px;height:34px;background:#fff;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:15px;flex-shrink:0;box-shadow:0 2px 8px rgba(8,99,126,.08);}
  .bd-sidebar-row-label{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.06em;color:var(--color-muted);margin-bottom:2px;}
  .bd-sidebar-row-val{font-size:14px;color:var(--color-text);font-weight:500;}
  .bd-sidebar-share{display:flex;flex-direction:column;gap:10px;}
  .bd-ss-btn{display:flex;align-items:center;justify-content:center;padding:11px 16px;border-radius:12px;font-size:13px;font-weight:600;text-decoration:none;border:none;cursor:pointer;transition:all .25s var(--ease);font-family:'DM Sans',sans-serif;width:100%;}
  .bd-ss-li{background:#0077b5;color:#fff;}
  .bd-ss-tw{background:#000;color:#fff;}
  .bd-ss-fb{background:#1877f2;color:#fff;}
  .bd-ss-copy{background:var(--color-sky);color:var(--color-primary);border:1.5px solid var(--color-border);}
  .bd-ss-copy.copied{background:#22c55e;color:#fff;border-color:#22c55e;}
  .bd-ss-btn:hover{transform:translateY(-2px);box-shadow:0 4px 14px rgba(0,0,0,.15);}
  .bd-sidebar-nl{background:linear-gradient(135deg,var(--color-dark) 0%,var(--color-secondary) 100%);border-radius:20px;padding:28px;text-align:center;position:relative;overflow:hidden;}
  .bd-sidebar-nl::before{content:'';position:absolute;top:-40px;right:-40px;width:140px;height:140px;background:radial-gradient(circle,rgba(122,178,178,.2) 0%,transparent 70%);border-radius:50%;}
  .bd-sidebar-nl-icon{font-size:32px;margin-bottom:12px;position:relative;z-index:1;}
  .bd-sidebar-nl-title{font-family:'Syne',sans-serif;font-size:17px;font-weight:700;color:#fff;margin-bottom:8px;position:relative;z-index:1;}
  .bd-sidebar-nl-desc{font-size:13px;color:rgba(255,255,255,.65);line-height:1.6;margin-bottom:16px;position:relative;z-index:1;}
  .bd-sidebar-nl-input{width:100%;padding:12px 16px;background:rgba(255,255,255,.12);border:1.5px solid rgba(255,255,255,.2);border-radius:12px;color:#fff;font-family:'DM Sans',sans-serif;font-size:13px;outline:none;margin-bottom:10px;transition:all .3s;position:relative;z-index:1;}
  .bd-sidebar-nl-input::placeholder{color:rgba(255,255,255,.5);}
  .bd-sidebar-nl-input:focus{border-color:var(--color-blue);background:rgba(255,255,255,.18);}
  .bd-sidebar-nl-btn{width:100%;padding:12px 20px;background:#fff;color:var(--color-primary);border:none;border-radius:12px;font-family:'Syne',sans-serif;font-size:14px;font-weight:700;cursor:pointer;transition:all .3s;margin-bottom:10px;position:relative;z-index:1;}
  .bd-sidebar-nl-btn:hover{background:var(--color-blue);color:var(--color-dark);transform:translateY(-2px);}
  .bd-sidebar-nl-note{font-size:11px;color:rgba(255,255,255,.45);position:relative;z-index:1;}

  /* RELATED */
  .bd-related-section{padding:80px 0;background:linear-gradient(180deg,var(--color-sky) 0%,#fff 100%);font-family:'DM Sans',sans-serif;}
  .bd-related-header{text-align:center;margin-bottom:50px;}
  .bd-section-eyebrow{display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:.1em;color:var(--color-primary);margin-bottom:12px;}
  .bd-section-eyebrow::before,.bd-section-eyebrow::after{content:'';width:28px;height:1px;background:var(--color-primary);opacity:.5;}
  .bd-section-title{font-family:'Syne',sans-serif;font-size:clamp(1.8rem,3vw,2.4rem);font-weight:800;color:var(--color-dark);line-height:1.15;margin-bottom:12px;}
  .bd-section-title em{font-family:'Instrument Serif',serif;font-style:italic;color:var(--color-primary);}
  .bd-section-desc{font-size:15px;color:var(--color-muted);}
  .bd-related-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:28px;}
  .bd-related-card{background:#fff;border-radius:20px;overflow:hidden;border:1px solid #e8f2f5;transition:all .4s var(--ease);display:flex;flex-direction:column;animation:bdFadeUp .5s var(--ease) both;}
  .bd-related-card.hovered{transform:translateY(-10px);box-shadow:0 30px 60px rgba(8,99,126,.12);border-color:var(--color-blue);}
  @keyframes bdFadeUp{from{opacity:0;transform:translateY(20px);}to{opacity:1;transform:translateY(0);}}
  .bd-related-img-wrap{display:block;position:relative;overflow:hidden;height:210px;text-decoration:none;}
  .bd-related-img-wrap img{width:100%;height:100%;object-fit:cover;transition:transform .6s var(--ease);}
  .bd-related-card.hovered .bd-related-img-wrap img{transform:scale(1.08);}
  .bd-related-cat{position:absolute;top:14px;left:14px;padding:4px 12px;border-radius:100px;background:rgba(8,131,149,.8);color:#fff;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.05em;backdrop-filter:blur(6px);}
  .bd-related-body{padding:22px;flex:1;display:flex;flex-direction:column;}
  .bd-related-meta{font-size:12px;color:var(--color-muted);display:flex;align-items:center;gap:8px;margin-bottom:12px;}
  .bd-dot{width:3px;height:3px;background:var(--color-border);border-radius:50%;display:inline-block;}
  .bd-related-title{font-family:'Syne',sans-serif;font-size:16px;font-weight:700;color:var(--color-dark);line-height:1.4;margin-bottom:10px;text-decoration:none;display:block;transition:color .2s;}
  .bd-related-card.hovered .bd-related-title{color:var(--color-primary);}
  .bd-related-excerpt{font-size:13px;color:var(--color-muted);line-height:1.65;flex:1;margin-bottom:16px;}
  .bd-related-read{display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:600;color:var(--color-primary);text-decoration:none;transition:gap .2s;}
  .bd-related-card.hovered .bd-related-read{gap:10px;}
  .bd-related-arrow{width:26px;height:26px;border-radius:50%;background:var(--color-sky);display:inline-flex;align-items:center;justify-content:center;font-size:11px;transition:all .3s;}
  .bd-related-card.hovered .bd-related-arrow{background:var(--color-primary);color:#fff;}

  /* CTA */
  .bd-cta-section{padding:0 0 80px;font-family:'DM Sans',sans-serif;}
  .bd-cta-card{background:linear-gradient(135deg,var(--color-dark) 0%,var(--color-secondary) 50%,var(--color-primary) 100%);border-radius:28px;padding:60px;display:flex;align-items:center;justify-content:space-between;gap:40px;position:relative;overflow:hidden;}
  .bd-cta-card::before{content:'';position:absolute;top:-60px;right:-60px;width:280px;height:280px;background:radial-gradient(circle,rgba(122,178,178,.2) 0%,transparent 70%);border-radius:50%;pointer-events:none;}
  .bd-cta-left{position:relative;z-index:2;}
  .bd-cta-eyebrow{display:inline-block;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:.1em;color:var(--color-blue);margin-bottom:12px;}
  .bd-cta-title{font-family:'Syne',sans-serif;font-size:clamp(1.5rem,2.5vw,2rem);font-weight:800;color:#fff;line-height:1.2;max-width:500px;}
  .bd-cta-title em{font-family:'Instrument Serif',serif;font-style:italic;color:var(--color-blue);}
  .bd-cta-right{position:relative;z-index:2;display:flex;flex-direction:column;gap:12px;flex-shrink:0;}
  .bd-cta-btn-white{padding:15px 32px;background:#fff;color:var(--color-primary);border:none;border-radius:100px;font-family:'Syne',sans-serif;font-size:14px;font-weight:700;cursor:pointer;text-decoration:none;transition:all .3s var(--ease);display:inline-flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap;}
  .bd-cta-btn-white:hover{background:var(--color-blue);color:var(--color-sky);transform:translateY(-2px);box-shadow:0 12px 28px rgba(0,0,0,.2);}
  .bd-cta-btn-ghost{padding:13px 28px;background:transparent;border:1.5px solid rgba(255,255,255,.35);border-radius:100px;color:rgba(255,255,255,.85);font-family:'DM Sans',sans-serif;font-size:14px;font-weight:500;cursor:pointer;text-decoration:none;transition:all .3s var(--ease);display:inline-flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap;}
  .bd-cta-btn-ghost:hover{border-color:rgba(255,255,255,.7);background:rgba(255,255,255,.1);color:#fff;}

  /* RESPONSIVE */
  @media(max-width:1024px){.bd-content-grid{grid-template-columns:1fr;}.bd-sidebar{position:static;}.bd-related-grid{grid-template-columns:repeat(2,1fr);}}
  @media(max-width:700px){.bd-container{padding:0 20px;}.bd-related-grid{grid-template-columns:1fr;}.bd-cta-card{flex-direction:column;padding:36px 24px;}.bd-cta-right{align-items:stretch;width:100%;}.bd-hero-content{padding:60px 20px 40px;}.bd-author-card{flex-direction:column;gap:16px;}.bd-share-card{flex-direction:column;align-items:flex-start;}}
`;

export default BlogDetail;
