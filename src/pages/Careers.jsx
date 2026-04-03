// // pages/Careers.jsx
// import React, { useState } from "react";
// import { FaMapMarkerAlt, FaClock, FaGraduationCap, FaHeart, FaUsers, FaCoffee, FaLaptop, FaTree } from "react-icons/fa";

// const Careers = () => {
//   const [selectedLocation, setSelectedLocation] = useState("all");

//   const openPositions = [
//     {
//       id: 1,
//       title: "Senior Cloud Architect",
//       department: "Cloud Services",
//       location: "New York, NY",
//       type: "Full-time",
//       experience: "5+ years",
//       description: "Lead cloud migration and architecture projects for enterprise clients."
//     },
//     {
//       id: 2,
//       title: "Cybersecurity Consultant",
//       department: "Cybersecurity",
//       location: "Remote",
//       type: "Full-time",
//       experience: "3+ years",
//       description: "Conduct security assessments and implement security frameworks."
//     },
//     {
//       id: 3,
//       title: "Full Stack Developer",
//       department: "Application Development",
//       location: "San Francisco, CA",
//       type: "Full-time",
//       experience: "2+ years",
//       description: "Build custom applications using modern frameworks."
//     },
//     {
//       id: 4,
//       title: "Data Scientist",
//       department: "Data & AI",
//       location: "Austin, TX",
//       type: "Full-time",
//       experience: "3+ years",
//       description: "Develop machine learning models and data analytics solutions."
//     },
//     {
//       id: 5,
//       title: "DevOps Engineer",
//       department: "Cloud Services",
//       location: "Remote",
//       type: "Full-time",
//       experience: "4+ years",
//       description: "Implement CI/CD pipelines and infrastructure automation."
//     },
//     {
//       id: 6,
//       title: "IT Support Specialist",
//       department: "Managed IT Services",
//       location: "Chicago, IL",
//       type: "Full-time",
//       experience: "2+ years",
//       description: "Provide technical support and infrastructure management."
//     },
//   ];

//   const locations = ["all", "New York, NY", "San Francisco, CA", "Austin, TX", "Chicago, IL", "Remote"];

//   const filteredPositions = selectedLocation === "all" 
//     ? openPositions 
//     : openPositions.filter(p => p.location === selectedLocation);

//   const benefits = [
//     { icon: <FaHeart />, title: "Health & Wellness", description: "Comprehensive medical, dental, and vision coverage" },
//     { icon: <FaGraduationCap />, title: "Learning & Development", description: "$5,000 annual education stipend" },
//     { icon: <FaUsers />, title: "Collaborative Culture", description: "Team events and social activities" },
//     { icon: <FaCoffee />, title: "Work-Life Balance", description: "Flexible hours and remote options" },
//     { icon: <FaLaptop />, title: "Modern Tech Stack", description: "Latest tools and equipment" },
//     { icon: <FaTree />, title: "Wellness Programs", description: "Gym membership and wellness stipend" },
//   ];

//   return (
//     <>
//       {/* Banner */}
//       <div className="rts-breadcrumb-area bg_image" style={{ backgroundImage: "url('/assets/images/banner/careers-banner.webp')", height: "450px", display: "flex", alignItems: "center" }}>
//         <div className="container">
//           <div className="row">
//             <div className="col-lg-12">
//               <div className="title-area-left text-center">
//                 <h1 className="title">Join Our Team</h1>
//                 <p className="disc">Build your career at Nex7 - where innovation meets opportunity</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Life at Nex7 Section */}
//       <div className="rts-section-gap">
//         <div className="container">
//           <div className="row g-5 align-items-center">
//             <div className="col-lg-6">
//               <div className="title-style-one left">
//                 <span className="pre">Life at Nex7</span>
//                 <h2 className="title">A Culture of Innovation</h2>
//               </div>
//               <p className="disc">
//                 At Nex7, we believe that great technology is built by great people. 
//                 We foster a culture of collaboration, continuous learning, and innovation.
//               </p>
//               <div className="row mt--40">
//                 <div className="col-md-6">
//                   <h4>Our Values</h4>
//                   <ul className="list-unstyled">
//                     <li className="mb-2"><FaHeart className="text-primary me-2" /> Innovation First</li>
//                     <li className="mb-2"><FaHeart className="text-primary me-2" /> Client Success</li>
//                     <li className="mb-2"><FaHeart className="text-primary me-2" /> Integrity</li>
//                     <li className="mb-2"><FaHeart className="text-primary me-2" /> Excellence</li>
//                   </ul>
//                 </div>
//                 <div className="col-md-6">
//                   <h4>Perks</h4>
//                   <ul className="list-unstyled">
//                     <li className="mb-2"><FaHeart className="text-primary me-2" /> Competitive Salary</li>
//                     <li className="mb-2"><FaHeart className="text-primary me-2" /> Stock Options</li>
//                     <li className="mb-2"><FaHeart className="text-primary me-2" /> 401(k) Matching</li>
//                     <li className="mb-2"><FaHeart className="text-primary me-2" /> Unlimited PTO</li>
//                   </ul>
//                 </div>
//               </div>
//             </div>
//             <div className="col-lg-6">
//               <div className="thumbnail">
//                 <img src="/assets/images/life-at-nex7.webp" alt="Life at Nex7" className="w-100 rounded-3" />
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Benefits Section */}
//       <div className="rts-section-gap bg-light">
//         <div className="container">
//           <div className="row">
//             <div className="col-lg-12">
//               <div className="title-style-one center">
//                 <span className="pre">Employee Benefits</span>
//                 <h2 className="title">We Take Care of Our Team</h2>
//               </div>
//             </div>
//           </div>
//           <div className="row g-4 mt--20">
//             {benefits.map((benefit, index) => (
//               <div key={index} className="col-lg-4 col-md-6">
//                 <div className="benefit-card p-4 bg-white rounded-3 shadow-sm text-center h-100">
//                   <div style={{ fontSize: "40px", color: "#09637E", marginBottom: "15px" }}>{benefit.icon}</div>
//                   <h4>{benefit.title}</h4>
//                   <p>{benefit.description}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Graduate & Internship Programs */}
//       <div className="rts-section-gap">
//         <div className="container">
//           <div className="row g-5 align-items-center">
//             <div className="col-lg-6">
//               <div className="thumbnail">
//                 <img src="/assets/images/internship-program.webp" alt="Internship Program" className="w-100 rounded-3" />
//               </div>
//             </div>
//             <div className="col-lg-6">
//               <div className="title-style-one left">
//                 <span className="pre">Early Career</span>
//                 <h2 className="title">Graduate & Internship Programs</h2>
//               </div>
//               <p className="disc">
//                 Kickstart your career with Nex7's award-winning graduate program. 
//                 Gain hands-on experience, mentorship from industry leaders, and 
//                 opportunities to work on real-world projects.
//               </p>
//               <ul className="list-unstyled mt-3">
//                 <li className="mb-2"><FaGraduationCap className="text-primary me-2" /> 12-week structured training</li>
//                 <li className="mb-2"><FaGraduationCap className="text-primary me-2" /> Mentorship program</li>
//                 <li className="mb-2"><FaGraduationCap className="text-primary me-2" /> Project-based learning</li>
//                 <li className="mb-2"><FaGraduationCap className="text-primary me-2" /> Full-time conversion opportunities</li>
//               </ul>
//               <a className="rts-btn btn-primary mt-4" href="#">Apply for Internship</a>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Open Positions */}
//       <div className="rts-section-gap bg-light">
//         <div className="container">
//           <div className="row">
//             <div className="col-lg-12">
//               <div className="title-style-one center">
//                 <span className="pre">Join Our Team</span>
//                 <h2 className="title">Open Positions</h2>
//               </div>
//               <div className="location-filters text-center mt--30 mb--40">
//                 <ul className="nav-project-tab justify-content-center flex-wrap">
//                   {locations.map(loc => (
//                     <li key={loc}>
//                       <button 
//                         className={`${selectedLocation === loc ? "active" : ""}`}
//                         onClick={() => setSelectedLocation(loc)}
//                       >
//                         {loc === "all" ? "All Locations" : loc}
//                       </button>
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             </div>
//           </div>
//           <div className="row">
//             <div className="col-lg-12">
//               {filteredPositions.map(position => (
//                 <div key={position.id} className="single-open-career">
//                   <div className="left-side">
//                     <h3 className="title">{position.title}</h3>
//                     <div className="bottom">
//                       <div className="single">
//                         <i className="fa-regular fa-building"></i>
//                         <span>{position.department}</span>
//                       </div>
//                       <div className="single">
//                         <FaMapMarkerAlt />
//                         <span>{position.location}</span>
//                       </div>
//                       <div className="single">
//                         <FaClock />
//                         <span>{position.type}</span>
//                       </div>
//                     </div>
//                   </div>
//                   <div className="right-side">
//                     <div className="bottom">
//                       <div className="single">
//                         <p>{position.description}</p>
//                         <span>Experience: {position.experience}</span>
//                       </div>
//                       <a href="#" className="rts-btn btn-primary">Apply Now</a>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Hiring Process Section */}
//       <div className="rts-section-gap">
//         <div className="container">
//           <div className="row">
//             <div className="col-lg-12">
//               <div className="title-style-one center">
//                 <span className="pre">How We Hire</span>
//                 <h2 className="title">Our Hiring Process</h2>
//               </div>
//             </div>
//           </div>
//           <div className="row g-4 mt--20">
//             <div className="col-md-3">
//               <div className="process-step text-center">
//                 <div className="step-number bg-primary text-white rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3" style={{ width: "60px", height: "60px", fontSize: "24px" }}>1</div>
//                 <h5>Application Review</h5>
//                 <p>Submit your application and resume</p>
//               </div>
//             </div>
//             <div className="col-md-3">
//               <div className="process-step text-center">
//                 <div className="step-number bg-primary text-white rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3" style={{ width: "60px", height: "60px", fontSize: "24px" }}>2</div>
//                 <h5>Initial Screening</h5>
//                 <p>Phone interview with recruiter</p>
//               </div>
//             </div>
//             <div className="col-md-3">
//               <div className="process-step text-center">
//                 <div className="step-number bg-primary text-white rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3" style={{ width: "60px", height: "60px", fontSize: "24px" }}>3</div>
//                 <h5>Technical Assessment</h5>
//                 <p>Skills evaluation and project review</p>
//               </div>
//             </div>
//             <div className="col-md-3">
//               <div className="process-step text-center">
//                 <div className="step-number bg-primary text-white rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3" style={{ width: "60px", height: "60px", fontSize: "24px" }}>4</div>
//                 <h5>Final Interview</h5>
//                 <p>Team interview and offer</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Careers;


// // pages/Careers.jsx
// import React, { useState } from "react";
// import { FaMapMarkerAlt, FaClock, FaGraduationCap, FaHeart, FaUsers, FaCoffee, FaLaptop, FaTree } from "react-icons/fa";
// import { useJobOpenings, useSiteSettings } from "../hooks/useWordPressData";

// const Careers = () => {
//   const [selectedLocation, setSelectedLocation] = useState("all");
//   const { jobs, loading: jobsLoading, error: jobsError } = useJobOpenings();
//   const { settings, loading: settingsLoading } = useSiteSettings();

//   // Extract unique locations from jobs
//   const getUniqueLocations = () => {
//     if (!jobs || jobs.length === 0) return ["all", "New York, NY", "San Francisco, CA", "Austin, TX", "Chicago, IL", "Remote"];
    
//     const locations = [...new Set(jobs.map(job => job.acf?.location || job.location || "Remote"))];
//     return ["all", ...locations];
//   };

//   const locations = getUniqueLocations();

//   const filteredPositions = selectedLocation === "all" 
//     ? jobs || [] 
//     : (jobs || []).filter(job => {
//         const jobLocation = job.acf?.location || job.location;
//         return jobLocation === selectedLocation;
//       });

//   // Static benefits data (can also be moved to WordPress if needed)
//   const benefits = [
//     { icon: <FaHeart />, title: "Health & Wellness", description: "Comprehensive medical, dental, and vision coverage" },
//     { icon: <FaGraduationCap />, title: "Learning & Development", description: "$5,000 annual education stipend" },
//     { icon: <FaUsers />, title: "Collaborative Culture", description: "Team events and social activities" },
//     { icon: <FaCoffee />, title: "Work-Life Balance", description: "Flexible hours and remote options" },
//     { icon: <FaLaptop />, title: "Modern Tech Stack", description: "Latest tools and equipment" },
//     { icon: <FaTree />, title: "Wellness Programs", description: "Gym membership and wellness stipend" },
//   ];

//   // Static values data (can also be moved to WordPress)
//   const values = [
//     { icon: <FaHeart />, title: "Innovation First", description: "We embrace cutting-edge technology" },
//     { icon: <FaHeart />, title: "Client Success", description: "Your success is our success" },
//     { icon: <FaHeart />, title: "Integrity", description: "Transparent and ethical dealings" },
//     { icon: <FaHeart />, title: "Excellence", description: "Delivering high-quality solutions" },
//   ];

//   const perks = [
//     { icon: <FaHeart />, title: "Competitive Salary", description: "Market-leading compensation" },
//     { icon: <FaHeart />, title: "Stock Options", description: "Share in our success" },
//     { icon: <FaHeart />, title: "401(k) Matching", description: "Secure your future" },
//     { icon: <FaHeart />, title: "Unlimited PTO", description: "Work-life balance" },
//   ];

//   const hiringProcess = [
//     { step: "1", title: "Application Review", description: "Submit your application and resume" },
//     { step: "2", title: "Initial Screening", description: "Phone interview with recruiter" },
//     { step: "3", title: "Technical Assessment", description: "Skills evaluation and project review" },
//     { step: "4", title: "Final Interview", description: "Team interview and offer" },
//   ];

//   if (jobsLoading) {
//     return (
//       <div className="rts-section-gap text-center">
//         <div className="loader"></div>
//         <p>Loading career opportunities...</p>
//       </div>
//     );
//   }

//   return (
//     <>
//       {/* Banner */}
//       <div className="rts-breadcrumb-area bg_image" style={{ backgroundImage: "url('/assets/images/banner/careers-banner.webp')", height: "450px", display: "flex", alignItems: "center" }}>
//         <div className="container">
//           <div className="row">
//             <div className="col-lg-12">
//               <div className="title-area-left text-center">
//                 <h1 className="title">{settings?.careers_title || "Join Our Team"}</h1>
//                 <p className="disc">{settings?.careers_subtitle || "Build your career at Nex7 - where innovation meets opportunity"}</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Life at Nex7 Section */}
//       <div className="rts-section-gap">
//         <div className="container">
//           <div className="row g-5 align-items-center">
//             <div className="col-lg-6">
//               <div className="title-style-one left">
//                 <span className="pre">{settings?.life_at_nex7_pre || "Life at Nex7"}</span>
//                 <h2 className="title">{settings?.life_at_nex7_title || "A Culture of Innovation"}</h2>
//               </div>
//               <p className="disc">
//                 {settings?.life_at_nex7_description || 
//                   "At Nex7, we believe that great technology is built by great people. We foster a culture of collaboration, continuous learning, and innovation."}
//               </p>
//               <div className="row mt--40">
//                 <div className="col-md-6">
//                   <h4>Our Values</h4>
//                   <ul className="list-unstyled">
//                     {values.map((value, index) => (
//                       <li key={index} className="mb-2">
//                         {React.cloneElement(value.icon, { className: "text-primary me-2" })}
//                         {value.title}
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//                 <div className="col-md-6">
//                   <h4>Perks</h4>
//                   <ul className="list-unstyled">
//                     {perks.map((perk, index) => (
//                       <li key={index} className="mb-2">
//                         {React.cloneElement(perk.icon, { className: "text-primary me-2" })}
//                         {perk.title}
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               </div>
//             </div>
//             <div className="col-lg-6">
//               <div className="thumbnail">
//                 <img 
//                   src={settings?.life_at_nex7_image || "/assets/images/life-at-nex7.webp"} 
//                   alt="Life at Nex7" 
//                   className="w-100 rounded-3" 
//                 />
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Benefits Section */}
//       <div className="rts-section-gap bg-light">
//         <div className="container">
//           <div className="row">
//             <div className="col-lg-12">
//               <div className="title-style-one center">
//                 <span className="pre">{settings?.benefits_pre || "Employee Benefits"}</span>
//                 <h2 className="title">{settings?.benefits_title || "We Take Care of Our Team"}</h2>
//               </div>
//             </div>
//           </div>
//           <div className="row g-4 mt--20">
//             {benefits.map((benefit, index) => (
//               <div key={index} className="col-lg-4 col-md-6">
//                 <div className="benefit-card p-4 bg-white rounded-3 shadow-sm text-center h-100">
//                   <div style={{ fontSize: "40px", color: "#09637E", marginBottom: "15px" }}>{benefit.icon}</div>
//                   <h4>{benefit.title}</h4>
//                   <p>{benefit.description}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Graduate & Internship Programs */}
//       <div className="rts-section-gap">
//         <div className="container">
//           <div className="row g-5 align-items-center">
//             <div className="col-lg-6">
//               <div className="thumbnail">
//                 <img 
//                   src={settings?.internship_image || "/assets/images/internship-program.webp"} 
//                   alt="Internship Program" 
//                   className="w-100 rounded-3" 
//                 />
//               </div>
//             </div>
//             <div className="col-lg-6">
//               <div className="title-style-one left">
//                 <span className="pre">{settings?.internship_pre || "Early Career"}</span>
//                 <h2 className="title">{settings?.internship_title || "Graduate & Internship Programs"}</h2>
//               </div>
//               <p className="disc">
//                 {settings?.internship_description || 
//                   "Kickstart your career with Nex7's award-winning graduate program. Gain hands-on experience, mentorship from industry leaders, and opportunities to work on real-world projects."}
//               </p>
//               <ul className="list-unstyled mt-3">
//                 <li className="mb-2"><FaGraduationCap className="text-primary me-2" /> 12-week structured training</li>
//                 <li className="mb-2"><FaGraduationCap className="text-primary me-2" /> Mentorship program</li>
//                 <li className="mb-2"><FaGraduationCap className="text-primary me-2" /> Project-based learning</li>
//                 <li className="mb-2"><FaGraduationCap className="text-primary me-2" /> Full-time conversion opportunities</li>
//               </ul>
//               <a className="rts-btn btn-primary mt-4" href="/contact">Apply for Internship</a>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Open Positions */}
//       <div className="rts-section-gap bg-light">
//         <div className="container">
//           <div className="row">
//             <div className="col-lg-12">
//               <div className="title-style-one center">
//                 <span className="pre">{settings?.open_positions_pre || "Join Our Team"}</span>
//                 <h2 className="title">{settings?.open_positions_title || "Open Positions"}</h2>
//               </div>
//               <div className="location-filters text-center mt--30 mb--40">
//                 <ul className="nav-project-tab justify-content-center flex-wrap">
//                   {locations.map(loc => (
//                     <li key={loc}>
//                       <button 
//                         className={`${selectedLocation === loc ? "active" : ""}`}
//                         onClick={() => setSelectedLocation(loc)}
//                       >
//                         {loc === "all" ? "All Locations" : loc}
//                       </button>
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             </div>
//           </div>
//           <div className="row">
//             <div className="col-lg-12">
//               {jobsError && (
//                 <div className="alert alert-danger text-center">
//                   Error loading job openings. Please try again later.
//                 </div>
//               )}
              
//               {!jobsError && filteredPositions.length === 0 && !jobsLoading && (
//                 <div className="text-center py-5">
//                   <h4>No open positions at this time</h4>
//                   <p>Check back soon for new opportunities!</p>
//                 </div>
//               )}
              
//               {filteredPositions.map(position => (
//                 <div key={position.id} className="single-open-career">
//                   <div className="left-side">
//                     <h3 className="title">{position.title.rendered}</h3>
//                     <div className="bottom">
//                       <div className="single">
//                         <i className="fa-regular fa-building"></i>
//                         <span>{position.acf?.department || position.categories?.[0]?.name || "Technology"}</span>
//                       </div>
//                       <div className="single">
//                         <FaMapMarkerAlt />
//                         <span>{position.acf?.location || position.location || "Remote"}</span>
//                       </div>
//                       <div className="single">
//                         <FaClock />
//                         <span>{position.acf?.employment_type || position.type || "Full-time"}</span>
//                       </div>
//                     </div>
//                   </div>
//                   <div className="right-side">
//                     <div className="bottom">
//                       <div className="single">
//                         <div dangerouslySetInnerHTML={{ __html: position.excerpt.rendered || position.content.rendered.substring(0, 200) }} />
//                         <span>Experience: {position.acf?.experience || position.experience || "2+ years"}</span>
//                       </div>
//                       <a href="#" className="rts-btn btn-primary apply-btn" data-job-id={position.id}>Apply Now</a>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Hiring Process Section */}
//       <div className="rts-section-gap">
//         <div className="container">
//           <div className="row">
//             <div className="col-lg-12">
//               <div className="title-style-one center">
//                 <span className="pre">{settings?.hiring_process_pre || "How We Hire"}</span>
//                 <h2 className="title">{settings?.hiring_process_title || "Our Hiring Process"}</h2>
//               </div>
//             </div>
//           </div>
//           <div className="row g-4 mt--20">
//             {hiringProcess.map((step, index) => (
//               <div key={index} className="col-md-3">
//                 <div className="process-step text-center">
//                   <div className="step-number bg-primary text-white rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3" style={{ width: "60px", height: "60px", fontSize: "24px" }}>
//                     {step.step}
//                   </div>
//                   <h5>{step.title}</h5>
//                   <p>{step.description}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Careers;



// pages/Careers.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { 
  FaBriefcase, FaMapMarkerAlt, FaClock, FaGraduationCap, 
  FaUsers, FaChartLine, FaCoffee, FaHome, FaGlobe,
  FaCheckCircle, FaArrowRight, FaEnvelope, FaPhone,
  FaLinkedin, FaTwitter, FaFacebook, FaHeart
} from "react-icons/fa";

const OPEN_POSITIONS = [
  {
    id: 1,
    title: "Senior Full Stack Developer",
    department: "Engineering",
    location: "Remote (Global)",
    type: "Full-time",
    experience: "5+ years",
    description: "We're looking for an experienced full stack developer to lead complex web applications and mentor junior developers.",
    requirements: [
      "5+ years experience with React, Node.js, and modern JavaScript",
      "Experience with cloud platforms (AWS/GCP/Azure)",
      "Strong understanding of database design and optimization",
      "Excellent problem-solving and communication skills",
      "Experience leading technical projects",
    ],
  },
  {
    id: 2,
    title: "UI/UX Designer",
    department: "Design",
    location: "New York, NY",
    type: "Full-time",
    experience: "3+ years",
    description: "Join our creative team to design beautiful, intuitive interfaces for enterprise clients.",
    requirements: [
      "3+ years experience in UI/UX design",
      "Proficiency in Figma, Adobe Creative Suite",
      "Strong portfolio showcasing web and mobile designs",
      "Experience with user research and testing",
      "Understanding of front-end development principles",
    ],
  },
  {
    id: 3,
    title: "DevOps Engineer",
    department: "Infrastructure",
    location: "Remote (US/Canada)",
    type: "Full-time",
    experience: "4+ years",
    description: "Help us build and maintain robust CI/CD pipelines and cloud infrastructure.",
    requirements: [
      "4+ years experience with AWS/GCP/Azure",
      "Expertise in Docker, Kubernetes, Terraform",
      "Experience with CI/CD tools (Jenkins, GitLab CI, GitHub Actions)",
      "Strong scripting skills (Python/Bash)",
      "Knowledge of security best practices",
    ],
  },
  {
    id: 4,
    title: "Data Scientist",
    department: "AI & Analytics",
    location: "London, UK",
    type: "Full-time",
    experience: "3+ years",
    description: "Drive data-driven insights and build machine learning models for our enterprise clients.",
    requirements: [
      "Master's or PhD in CS, Statistics, or related field",
      "3+ years experience with Python, SQL, and ML frameworks",
      "Experience with TensorFlow, PyTorch, or scikit-learn",
      "Strong statistical analysis and modeling skills",
      "Experience with big data technologies (Spark, Hadoop)",
    ],
  },
  {
    id: 5,
    title: "Technical Project Manager",
    department: "Project Management",
    location: "Austin, TX",
    type: "Full-time",
    experience: "5+ years",
    description: "Lead cross-functional teams to deliver complex technical projects on time and within budget.",
    requirements: [
      "5+ years experience in technical project management",
      "PMP or Agile certification preferred",
      "Experience with Jira, Asana, or similar tools",
      "Strong leadership and stakeholder management skills",
      "Technical background in software development",
    ],
  },
  {
    id: 6,
    title: "Sales Engineer",
    department: "Sales",
    location: "Remote (Global)",
    type: "Full-time",
    experience: "3+ years",
    description: "Bridge the gap between technical solutions and client needs in pre-sales engagements.",
    requirements: [
      "3+ years experience in sales engineering or solutions architecture",
      "Strong understanding of cloud and enterprise software",
      "Excellent presentation and communication skills",
      "Experience with RFPs and technical proposals",
      "Ability to travel up to 25%",
    ],
  },
];

const BENEFITS = [
  { icon: <FaHome />, title: "Remote-First Culture", description: "Work from anywhere with flexible hours" },
  { icon: <FaChartLine />, title: "Growth Opportunities", description: "Learning budget and career development" },
  { icon: <FaUsers />, title: "Great Team Environment", description: "Collaborative and inclusive culture" },
  { icon: <FaCoffee />, title: "Wellness Benefits", description: "Health, dental, and mental health support" },
  { icon: <FaGlobe />, title: "Global Impact", description: "Work with enterprise clients worldwide" },
  { icon: <FaHeart />, title: "Work-Life Balance", description: "Generous PTO and parental leave" },
];

const DepartmentCard = ({ title, count, icon, isActive, onClick }) => (
  <button 
    className={`careers-dept-card${isActive ? " active" : ""}`}
    onClick={() => onClick(title)}
  >
    <div className="careers-dept-icon">{icon}</div>
    <div className="careers-dept-title">{title}</div>
    <div className="careers-dept-count">{count} positions</div>
  </button>
);

const JobCard = ({ job, index }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div 
      className="careers-job-card"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <div className="careers-job-header">
        <div>
          <h3 className="careers-job-title">{job.title}</h3>
          <div className="careers-job-meta">
            <span><FaBriefcase /> {job.department}</span>
            <span><FaMapMarkerAlt /> {job.location}</span>
            <span><FaClock /> {job.type}</span>
            <span><FaGraduationCap /> {job.experience}</span>
          </div>
        </div>
        <button 
          className="careers-job-toggle"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "−" : "+"}
        </button>
      </div>
      
      <div className={`careers-job-body${expanded ? " expanded" : ""}`}>
        <p className="careers-job-desc">{job.description}</p>
        <div className="careers-job-requirements">
          <strong>Requirements:</strong>
          <ul>
            {job.requirements.map((req, i) => (
              <li key={i}><FaCheckCircle /> {req}</li>
            ))}
          </ul>
        </div>
        <button className="careers-apply-btn">
          Apply Now <FaArrowRight />
        </button>
      </div>
    </div>
  );
};

const Careers = () => {
  const [selectedDept, setSelectedDept] = useState("All");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");

  const departments = [
    { name: "All", count: OPEN_POSITIONS.length, icon: <FaBriefcase /> },
    { name: "Engineering", count: OPEN_POSITIONS.filter(j => j.department === "Engineering").length, icon: <FaBriefcase /> },
    { name: "Design", count: OPEN_POSITIONS.filter(j => j.department === "Design").length, icon: <FaBriefcase /> },
    { name: "Infrastructure", count: OPEN_POSITIONS.filter(j => j.department === "Infrastructure").length, icon: <FaBriefcase /> },
    { name: "AI & Analytics", count: OPEN_POSITIONS.filter(j => j.department === "AI & Analytics").length, icon: <FaBriefcase /> },
    { name: "Project Management", count: OPEN_POSITIONS.filter(j => j.department === "Project Management").length, icon: <FaBriefcase /> },
    { name: "Sales", count: OPEN_POSITIONS.filter(j => j.department === "Sales").length, icon: <FaBriefcase /> },
  ];

  const filteredJobs = selectedDept === "All" 
    ? OPEN_POSITIONS 
    : OPEN_POSITIONS.filter(job => job.department === selectedDept);

  const handleJobAlert = (e) => {
    e.preventDefault();
    if (email) {
      alert(`Thank you ${name || "there"}! We'll notify you about new opportunities at ${email}`);
      setEmail("");
      setName("");
    }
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
        .careers-hero {
          position: relative;
          min-height: 520px;
          background: linear-gradient(135deg, var(--color-dark) 0%, var(--color-secondary) 60%, var(--color-primary) 100%);
          display: flex;
          align-items: center;
          overflow: hidden;
          padding: 80px 0 60px;
          font-family: 'DM Sans', sans-serif;
        }
        .careers-hero-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(122,178,178,.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(122,178,178,.08) 1px, transparent 1px);
          background-size: 60px 60px;
        }
        .careers-hero-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(60px);
          pointer-events: none;
        }
        .careers-hero-orb-1 { width:400px; height:400px; background:rgba(8,131,149,.3); top:-100px; right:-50px; }
        .careers-hero-orb-2 { width:250px; height:250px; background:rgba(122,178,178,.2); bottom:-60px; left:10%; }
        .careers-hero-content {
          position: relative;
          z-index: 2;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 40px;
          text-align: center;
        }
        .careers-hero-badge {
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
          animation: careFadeUp .6s var(--ease) both;
        }
        .careers-hero-badge::before {
          content: '';
          width: 8px; height: 8px;
          background: var(--color-blue);
          border-radius: 50%;
          box-shadow: 0 0 0 3px rgba(122,178,178,.3);
          animation: carePulse 2s infinite;
        }
        @keyframes carePulse {
          0%,100% { box-shadow: 0 0 0 3px rgba(122,178,178,.3); }
          50%      { box-shadow: 0 0 0 8px rgba(122,178,178,.1); }
        }
        .careers-hero-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(2.5rem,5vw,4.5rem);
          font-weight: 800;
          color: #fff;
          line-height: 1.1;
          margin-bottom: 20px;
          animation: careFadeUp .6s .1s var(--ease) both;
        }
        .careers-hero-title em {
          font-style: italic;
          font-family: 'Instrument Serif', serif;
          color: var(--color-blue);
        }
        .careers-hero-subtitle {
          font-size: 18px;
          color: rgba(255,255,255,.75);
          max-width: 560px;
          margin: 0 auto 40px;
          line-height: 1.7;
          animation: careFadeUp .6s .2s var(--ease) both;
        }
        .careers-hero-stats {
          display: flex;
          justify-content: center;
          gap: 40px;
          animation: careFadeUp .6s .3s var(--ease) both;
          flex-wrap: wrap;
        }
        .careers-hero-stat { text-align: center; color: #fff; }
        .careers-hero-stat-num {
          font-family: 'Syne', sans-serif;
          font-size: 2rem;
          font-weight: 800;
          color: var(--color-blue);
          line-height: 1;
        }
        .careers-hero-stat-label {
          font-size: 12px;
          color: rgba(255,255,255,.6);
          text-transform: uppercase;
          letter-spacing: .08em;
          margin-top: 4px;
        }
        .careers-hero-divider {
          width: 1px; height: 50px;
          background: rgba(255,255,255,.2);
          margin: auto 0;
        }
        @keyframes careFadeUp {
          from { opacity:0; transform:translateY(24px); }
          to   { opacity:1; transform:translateY(0); }
        }

        /* ── TOP ACCENT ── */
        .careers-top-accent {
          height: 4px;
          background: linear-gradient(90deg, var(--color-primary), var(--color-blue), var(--color-primary));
          background-size: 200% 100%;
          animation: careShimmer 3s infinite linear;
        }
        @keyframes careShimmer {
          0%   { background-position: -200% 0; }
          100% { background-position:  200% 0; }
        }

        /* ── CONTAINER ── */
        .careers-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 40px;
          font-family: 'DM Sans', sans-serif;
        }

        /* ── VALUES SECTION ── */
        .careers-values-section {
          padding: 80px 0;
          background: #fff;
        }
        .careers-section-header {
          text-align: center;
          margin-bottom: 56px;
        }
        .careers-section-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: .1em;
          color: var(--color-primary);
          margin-bottom: 14px;
        }
        .careers-section-eyebrow::before,
        .careers-section-eyebrow::after {
          content: '';
          width: 30px;
          height: 1px;
          background: var(--color-primary);
          opacity: .5;
        }
        .careers-section-title {
          font-family: 'Syne', sans-serif;
          font-size: clamp(2rem,3.5vw,2.8rem);
          font-weight: 800;
          color: var(--color-dark);
          line-height: 1.15;
          margin-bottom: 16px;
        }
        .careers-section-title em {
          font-family: 'Instrument Serif', serif;
          font-style: italic;
          color: var(--color-primary);
        }
        .careers-section-desc {
          font-size: 16px;
          color: var(--color-muted);
          max-width: 560px;
          margin: 0 auto;
          line-height: 1.7;
        }
        .careers-values-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 28px;
        }
        .careers-value-card {
          background: var(--color-sky);
          border-radius: 20px;
          padding: 32px;
          text-align: center;
          border: 1px solid var(--color-border);
          transition: all .35s var(--ease);
        }
        .careers-value-icon {
          width: 70px;
          height: 70px;
          background: #fff;
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 32px;
          color: var(--color-primary);
          margin: 0 auto 20px;
          border: 1px solid var(--color-border);
        }
        .careers-value-title {
          font-family: 'Syne', sans-serif;
          font-size: 18px;
          font-weight: 700;
          color: var(--color-dark);
          margin-bottom: 12px;
        }
        .careers-value-desc {
          font-size: 14px;
          color: var(--color-muted);
          line-height: 1.6;
        }

        /* ── BENEFITS SECTION ── */
        .careers-benefits-section {
          padding: 80px 0;
          background: var(--color-sky);
        }
        .careers-benefits-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 28px;
        }
        .careers-benefit-card {
          background: #fff;
          border-radius: 20px;
          padding: 28px;
          border: 1px solid var(--color-border);
          transition: all .35s var(--ease);
          display: flex;
          gap: 16px;
        }
        .careers-benefit-icon {
          width: 54px;
          height: 54px;
          background: var(--color-sky);
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
          color: var(--color-primary);
          flex-shrink: 0;
        }
        .careers-benefit-content {
          flex: 1;
        }
        .careers-benefit-title {
          font-family: 'Syne', sans-serif;
          font-size: 16px;
          font-weight: 700;
          color: var(--color-dark);
          margin-bottom: 6px;
        }
        .careers-benefit-desc {
          font-size: 13px;
          color: var(--color-muted);
          line-height: 1.5;
        }

        /* ── OPEN POSITIONS SECTION ── */
        .careers-positions-section {
          padding: 80px 0;
          background: #fff;
        }
        .careers-dept-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 40px;
          justify-content: center;
        }
        .careers-dept-card {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 24px;
          background: var(--color-sky);
          border: 1.5px solid var(--color-border);
          border-radius: 100px;
          cursor: pointer;
          transition: all .25s var(--ease);
          font-family: 'DM Sans', sans-serif;
        }
        .careers-dept-card.active {
          background: var(--color-primary);
          border-color: var(--color-primary);
          color: #fff;
        }
        .careers-dept-card.active .careers-dept-icon,
        .careers-dept-card.active .careers-dept-count {
          color: #fff;
        }
        .careers-dept-icon {
          font-size: 16px;
          color: var(--color-primary);
        }
        .careers-dept-title {
          font-weight: 600;
          font-size: 14px;
        }
        .careers-dept-count {
          font-size: 12px;
          color: var(--color-muted);
          margin-left: 4px;
        }
        .careers-jobs-grid {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .careers-job-card {
          background: var(--color-sky);
          border-radius: 16px;
          border: 1px solid var(--color-border);
          overflow: hidden;
          transition: all .3s var(--ease);
          animation: careFadeUp .5s var(--ease) both;
        }
        .careers-job-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 24px;
          cursor: pointer;
        }
        .careers-job-title {
          font-family: 'Syne', sans-serif;
          font-size: 18px;
          font-weight: 700;
          color: var(--color-dark);
          margin-bottom: 12px;
        }
        .careers-job-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
        }
        .careers-job-meta span {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          color: var(--color-muted);
        }
        .careers-job-toggle {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: #fff;
          border: 1px solid var(--color-border);
          font-size: 20px;
          cursor: pointer;
          color: var(--color-primary);
          transition: all .25s var(--ease);
        }
        .careers-job-body {
          max-height: 0;
          overflow: hidden;
          transition: max-height .4s var(--ease);
          padding: 0 24px;
        }
        .careers-job-body.expanded {
          max-height: 500px;
          padding: 0 24px 24px 24px;
        }
        .careers-job-desc {
          font-size: 14px;
          color: var(--color-text);
          line-height: 1.6;
          margin-bottom: 20px;
        }
        .careers-job-requirements {
          background: #fff;
          padding: 20px;
          border-radius: 12px;
          margin-bottom: 20px;
        }
        .careers-job-requirements strong {
          display: block;
          font-size: 14px;
          color: var(--color-dark);
          margin-bottom: 12px;
        }
        .careers-job-requirements ul {
          list-style: none;
          padding: 0;
          margin: 0;
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 10px;
        }
        .careers-job-requirements li {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          color: var(--color-text);
        }
        .careers-job-requirements li svg {
          color: var(--color-primary);
          font-size: 14px;
          flex-shrink: 0;
        }
        .careers-apply-btn {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 28px;
          background: var(--color-primary);
          color: #fff;
          border: none;
          border-radius: 12px;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all .25s var(--ease);
        }
        .careers-apply-btn:hover {
          background: var(--color-secondary);
        }

        /* ── CULTURE SECTION ── */
        .careers-culture-section {
          padding: 80px 0;
          background: var(--color-sky);
        }
        .careers-culture-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 48px;
          align-items: center;
        }
        .careers-culture-image {
          background: linear-gradient(135deg, var(--color-primary), var(--color-blue));
          border-radius: 24px;
          height: 400px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 80px;
        }
        .careers-culture-title {
          font-family: 'Syne', sans-serif;
          font-size: 28px;
          font-weight: 800;
          color: var(--color-dark);
          margin-bottom: 20px;
        }
        .careers-culture-text {
          font-size: 16px;
          color: var(--color-text);
          line-height: 1.7;
          margin-bottom: 24px;
        }
        .careers-culture-list {
          list-style: none;
          padding: 0;
        }
        .careers-culture-list li {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 14px;
          font-size: 14px;
          color: var(--color-text);
        }
        .careers-culture-list li svg {
          color: var(--color-primary);
        }

        /* ── JOB ALERT ── */
        .careers-alert-section {
          padding: 80px 0;
          background: #fff;
        }
        .careers-alert-card {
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
        .careers-alert-card::before {
          content: '';
          position: absolute;
          top: -60px; right: -60px;
          width: 280px; height: 280px;
          background: radial-gradient(circle, rgba(122,178,178,.2) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
        }
        .careers-alert-left { position: relative; z-index: 2; }
        .careers-alert-title {
          font-family: 'Syne', sans-serif;
          font-size: 28px;
          font-weight: 800;
          color: #fff;
          line-height: 1.2;
          margin-bottom: 12px;
        }
        .careers-alert-desc {
          font-size: 15px;
          color: rgba(255,255,255,.7);
        }
        .careers-alert-form {
          position: relative;
          z-index: 2;
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }
        .careers-alert-input {
          padding: 14px 18px;
          background: rgba(255,255,255,.12);
          border: 1.5px solid rgba(255,255,255,.2);
          border-radius: 12px;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          color: #fff;
          outline: none;
          min-width: 200px;
        }
        .careers-alert-input::placeholder {
          color: rgba(255,255,255,.5);
        }
        .careers-alert-submit {
          padding: 14px 28px;
          background: #fff;
          color: var(--color-primary);
          border: none;
          border-radius: 12px;
          font-family: 'Syne', sans-serif;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          transition: all .3s var(--ease);
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .careers-alert-submit:hover {
          background: var(--color-blue);
          color: var(--color-dark);
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 992px) {
          .careers-values-grid,
          .careers-benefits-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .careers-culture-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 768px) {
          .careers-container { padding: 0 20px; }
          .careers-values-grid,
          .careers-benefits-grid {
            grid-template-columns: 1fr;
          }
          .careers-alert-card {
            flex-direction: column;
            padding: 40px 24px;
            text-align: center;
          }
          .careers-alert-form {
            justify-content: center;
          }
          .careers-hero-stats { gap: 20px; }
          .careers-hero-divider { display: none; }
          .careers-job-meta {
            flex-direction: column;
            gap: 6px;
          }
          .careers-job-requirements ul {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {/* ── HERO ── */}
      <section className="careers-hero">
        <div className="careers-hero-grid" />
        <div className="careers-hero-orb careers-hero-orb-1" />
        <div className="careers-hero-orb careers-hero-orb-2" />
        <div className="careers-hero-content">
          <div className="careers-hero-badge">✦ Join Our Team</div>
          <h1 className="careers-hero-title">
            Build Your <em>Future</em> With Us
          </h1>
          <p className="careers-hero-subtitle">
            Join a team of passionate innovators shaping the future of technology.
            Let's build something extraordinary together.
          </p>
          <div className="careers-hero-stats">
            <div className="careers-hero-stat">
              <div className="careers-hero-stat-num">50+</div>
              <div className="careers-hero-stat-label">Team Members</div>
            </div>
            <div className="careers-hero-divider" />
            <div className="careers-hero-stat">
              <div className="careers-hero-stat-num">6</div>
              <div className="careers-hero-stat-label">Open Roles</div>
            </div>
            <div className="careers-hero-divider" />
            <div className="careers-hero-stat">
              <div className="careers-hero-stat-num">15+</div>
              <div className="careers-hero-stat-label">Countries</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TOP ACCENT ── */}
      <div className="careers-top-accent" />

      {/* ── VALUES SECTION ── */}
      <section className="careers-values-section">
        <div className="careers-container">
          <div className="careers-section-header">
            <div className="careers-section-eyebrow">Our Values</div>
            <h2 className="careers-section-title">
              What Drives <em>Us Forward</em>
            </h2>
            <p className="careers-section-desc">
              These core principles guide everything we do at Nex7.
            </p>
          </div>
          <div className="careers-values-grid">
            <div className="careers-value-card">
              <div className="careers-value-icon">🚀</div>
              <div className="careers-value-title">Innovation First</div>
              <div className="careers-value-desc">We constantly push boundaries and embrace new technologies to solve complex problems.</div>
            </div>
            <div className="careers-value-card">
              <div className="careers-value-icon">🤝</div>
              <div className="careers-value-title">Client Success</div>
              <div className="careers-value-desc">Our clients' success is our success. We're committed to delivering exceptional results.</div>
            </div>
            <div className="careers-value-card">
              <div className="careers-value-icon">🌱</div>
              <div className="careers-value-title">Continuous Growth</div>
              <div className="careers-value-desc">Learning never stops. We invest in our people and their professional development.</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── BENEFITS SECTION ── */}
      <section className="careers-benefits-section">
        <div className="careers-container">
          <div className="careers-section-header">
            <div className="careers-section-eyebrow">Benefits & Perks</div>
            <h2 className="careers-section-title">
              We Take Care of <em>Our People</em>
            </h2>
            <p className="careers-section-desc">
              Competitive benefits designed to support you personally and professionally.
            </p>
          </div>
          <div className="careers-benefits-grid">
            {BENEFITS.map((benefit, i) => (
              <div key={i} className="careers-benefit-card">
                <div className="careers-benefit-icon">{benefit.icon}</div>
                <div className="careers-benefit-content">
                  <div className="careers-benefit-title">{benefit.title}</div>
                  <div className="careers-benefit-desc">{benefit.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── OPEN POSITIONS ── */}
      <section className="careers-positions-section">
        <div className="careers-container">
          <div className="careers-section-header">
            <div className="careers-section-eyebrow">Open Positions</div>
            <h2 className="careers-section-title">
              Join Our <em>Team</em>
            </h2>
            <p className="careers-section-desc">
              Find the perfect role that matches your skills and career goals.
            </p>
          </div>
          
          <div className="careers-dept-grid">
            {departments.map((dept) => (
              <DepartmentCard
                key={dept.name}
                title={dept.name}
                count={dept.count}
                icon={dept.icon}
                isActive={selectedDept === dept.name}
                onClick={setSelectedDept}
              />
            ))}
          </div>

          <div className="careers-jobs-grid">
            {filteredJobs.map((job, i) => (
              <JobCard key={job.id} job={job} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CULTURE SECTION ── */}
      <section className="careers-culture-section">
        <div className="careers-container">
          <div className="careers-culture-grid">
            <div className="careers-culture-image">
              🌟
            </div>
            <div>
              <div className="careers-culture-title">Our Culture</div>
              <p className="careers-culture-text">
                At Nex7, we believe that great work happens when people feel empowered, supported, and inspired. We've built a culture that celebrates diversity, encourages collaboration, and rewards initiative.
              </p>
              <ul className="careers-culture-list">
                <li><FaCheckCircle /> Remote-first flexible work environment</li>
                <li><FaCheckCircle /> Regular team retreats and events</li>
                <li><FaCheckCircle /> Open communication and transparency</li>
                <li><FaCheckCircle /> Diversity and inclusion focus</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── JOB ALERT ── */}
      <section className="careers-alert-section">
        <div className="careers-container">
          <div className="careers-alert-card">
            <div className="careers-alert-left">
              <div className="careers-alert-title">Don't see the right fit?</div>
              <div className="careers-alert-desc">Join our talent community and we'll reach out when new opportunities arise.</div>
            </div>
            <form className="careers-alert-form" onSubmit={handleJobAlert}>
              <input
                type="text"
                className="careers-alert-input"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <input
                type="email"
                className="careers-alert-input"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="careers-alert-submit">
                Get Job Alerts <FaArrowRight />
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};

export default Careers;