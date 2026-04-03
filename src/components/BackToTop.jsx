// components/BackToTop.jsx
import React, { useState, useEffect } from "react";
import { HiOutlineChevronDoubleUp } from "react-icons/hi";

const BackToTop = () => {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const calculateProgress = () => {
      const winScroll = window.scrollY;
      const doc = document.documentElement;
      
      // Get total scrollable height
      const scrollHeight = doc.scrollHeight - window.innerHeight;
      
      // Calculate percentage (0 to 100)
      let scrolled = scrollHeight > 0 ? (winScroll / scrollHeight) * 100 : 0;
      
      // Ensure 100% at bottom (with small tolerance)
      if (winScroll + window.innerHeight >= doc.scrollHeight - 5) {
        scrolled = 100;
      }
      
      setProgress(Math.min(100, Math.max(0, scrolled)));
      setIsVisible(winScroll > 300);
    };

    window.addEventListener("scroll", calculateProgress);
    calculateProgress(); // Initial calculation

    return () => {
      window.removeEventListener("scroll", calculateProgress);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Circle calculations
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (progress / 100) * circumference;

return (
  <div
    className={`progress-wrap ${isVisible ? "active-progress" : ""}`}
    onClick={scrollToTop}
    style={{
      position: "fixed",
      bottom: "30px",
      right: "30px",
      width: "50px",
      height: "50px",
      cursor: "pointer",
      zIndex: 999,
      opacity: isVisible ? 1 : 0,
      visibility: isVisible ? "visible" : "hidden",
      transform: isVisible ? "translateY(0)" : "translateY(15px)",
      transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
      backgroundColor: "white",
      borderRadius: "50%",
      boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    }}
  >
    <HiOutlineChevronDoubleUp
      style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: "25px",
        color: "#088395",
        zIndex: 10,
      }}
    />
    <svg
      className="progress-circle"
      width="100%"
      height="100%"
      viewBox="0 0 100 100"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        transform: "rotate(-90deg)",
      }}
    >
      <circle
        cx="50"
        cy="50"
        r="45"
        fill="none"
        stroke="#e0e0e0"
        strokeWidth="3"
      />
      <circle
        cx="50"
        cy="50"
        r="45"
        fill="none"
        stroke="#088395"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={dashOffset}
        style={{
          transition: "stroke-dashoffset 0.1s linear",
        }}
      />
    </svg>
  </div>
);
};

export default BackToTop;