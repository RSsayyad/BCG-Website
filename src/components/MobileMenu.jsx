import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronDown } from "lucide-react";
import Logo from "./Logo";
import { servicesData } from "../data/services";
import { industriesData } from "../data/industries";
import { insightsData } from "../data/insights";

export default function MobileMenu({ isOpen, onClose }) {
  const [activeAccordion, setActiveAccordion] = useState(null);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("scroll-locked");
    } else {
      document.body.classList.remove("scroll-locked");
    }
    return () => {
      document.body.classList.remove("scroll-locked");
    };
  }, [isOpen]);

  const toggleAccordion = (name) => {
    setActiveAccordion((prev) => (prev === name ? null : name));
  };

  const handleLinkClick = () => {
    onClose();
  };

  const menuVariants = {
    hidden: { y: "-100%", opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: [0.25, 1, 0.5, 1] },
    },
    exit: {
      y: "-100%",
      opacity: 0,
      transition: { duration: 0.4, ease: [0.25, 1, 0.5, 1] },
    },
  };

  const accordionVariants = {
    hidden: { height: 0, opacity: 0, marginTop: 0 },
    visible: {
      height: "auto",
      opacity: 1,
      marginTop: 15,
      transition: { height: { duration: 0.3 }, opacity: { duration: 0.25 } },
    },
    exit: {
      height: 0,
      opacity: 0,
      marginTop: 0,
      transition: { height: { duration: 0.25 }, opacity: { duration: 0.15 } },
    },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={menuVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100vh",
            backgroundColor: "var(--color-white)",
            color: "var(--color-black)",
            zIndex: 1000,
            overflowY: "auto",
            display: "flex",
            flexDirection: "column",
            boxShadow: "0 10px 30px rgba(0,0,0,0.05)"
          }}
        >
          {/* Header */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "20px 24px",
              borderBottom: "1px solid var(--color-light-gray)",
              backgroundColor: "var(--color-white)",
              position: "sticky",
              top: 0,
              zIndex: 10,
            }}
          >
            <Link to="/" onClick={handleLinkClick}>
              <Logo variant="horizontal" height="34px" />
            </Link>

            {/* Boxed Close Button matching Tribeca screenshot */}
            <button
              onClick={onClose}
              style={{
                border: "1px solid var(--color-light-gray)",
                width: "48px",
                height: "48px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "var(--transition-fast)",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = "var(--color-black)")}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = "var(--color-light-gray)")}
            >
              <X size={20} />
            </button>
          </div>

          {/* Menu Items Container */}
          <div
            style={{
              padding: "40px 24px",
              display: "flex",
              flexDirection: "column",
              flexGrow: 1,
            }}
          >
            {/* 1. ABOUT accordion */}
            <div className="mobile-menu-item" style={{ borderBottom: "1px solid var(--color-light-gray)", paddingBottom: "20px", marginBottom: "20px" }}>
              <div
                onClick={() => toggleAccordion("about")}
                style={{ display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }}
              >
                <span style={{ fontFamily: "var(--font-sans)", fontSize: "1.1rem", fontWeight: "500", letterSpacing: "1.5px" }}>ABOUT</span>
                <ChevronDown
                  size={18}
                  style={{
                    transform: activeAccordion === "about" ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.3s ease",
                  }}
                />
              </div>
              <AnimatePresence>
                {activeAccordion === "about" && (
                  <motion.div variants={accordionVariants} initial="hidden" animate="visible" exit="exit" style={{ overflow: "hidden" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "12px", paddingLeft: "12px" }}>
                      <Link to="/about" onClick={handleLinkClick} style={{ fontSize: "0.95rem", color: "var(--color-medium-gray)" }}>
                        Overview & Purpose
                      </Link>
                      <Link to="/about#team" onClick={handleLinkClick} style={{ fontSize: "0.95rem", color: "var(--color-medium-gray)" }}>
                        Leadership Team
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 2. SERVICES accordion */}
            <div className="mobile-menu-item" style={{ borderBottom: "1px solid var(--color-light-gray)", paddingBottom: "20px", marginBottom: "20px" }}>
              <div
                onClick={() => toggleAccordion("services")}
                style={{ display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }}
              >
                <span style={{ fontFamily: "var(--font-sans)", fontSize: "1.1rem", fontWeight: "500", letterSpacing: "1.5px" }}>SERVICES</span>
                <ChevronDown
                  size={18}
                  style={{
                    transform: activeAccordion === "services" ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.3s ease",
                  }}
                />
              </div>
              <AnimatePresence>
                {activeAccordion === "services" && (
                  <motion.div variants={accordionVariants} initial="hidden" animate="visible" exit="exit" style={{ overflow: "hidden" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "12px", paddingLeft: "12px" }}>
                      <Link to="/services" onClick={handleLinkClick} style={{ fontSize: "0.9rem", color: "var(--color-accent-gold)", fontWeight: "500" }}>
                        View All Services
                      </Link>
                      {servicesData.map((service) => (
                        <Link
                          key={service.id}
                          to={`/services#${service.id}`}
                          onClick={handleLinkClick}
                          style={{ fontSize: "0.95rem", color: "var(--color-medium-gray)" }}
                        >
                          {service.title}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 3. INDUSTRIES accordion */}
            <div className="mobile-menu-item" style={{ borderBottom: "1px solid var(--color-light-gray)", paddingBottom: "20px", marginBottom: "20px" }}>
              <div
                onClick={() => toggleAccordion("industries")}
                style={{ display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }}
              >
                <span style={{ fontFamily: "var(--font-sans)", fontSize: "1.1rem", fontWeight: "500", letterSpacing: "1.5px" }}>INDUSTRIES</span>
                <ChevronDown
                  size={18}
                  style={{
                    transform: activeAccordion === "industries" ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.3s ease",
                  }}
                />
              </div>
              <AnimatePresence>
                {activeAccordion === "industries" && (
                  <motion.div variants={accordionVariants} initial="hidden" animate="visible" exit="exit" style={{ overflow: "hidden" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "12px", paddingLeft: "12px" }}>
                      <Link to="/industries" onClick={handleLinkClick} style={{ fontSize: "0.9rem", color: "var(--color-accent-gold)", fontWeight: "500" }}>
                        All Practice Areas
                      </Link>
                      {industriesData.map((ind) => (
                        <Link
                          key={ind.id}
                          to={`/industries#${ind.id}`}
                          onClick={handleLinkClick}
                          style={{ fontSize: "0.95rem", color: "var(--color-medium-gray)" }}
                        >
                          {ind.title}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 4. INSIGHTS accordion */}
            <div className="mobile-menu-item" style={{ borderBottom: "1px solid var(--color-light-gray)", paddingBottom: "20px", marginBottom: "20px" }}>
              <div
                onClick={() => toggleAccordion("insights")}
                style={{ display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }}
              >
                <span style={{ fontFamily: "var(--font-sans)", fontSize: "1.1rem", fontWeight: "500", letterSpacing: "1.5px" }}>INSIGHTS</span>
                <ChevronDown
                  size={18}
                  style={{
                    transform: activeAccordion === "insights" ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.3s ease",
                  }}
                />
              </div>
              <AnimatePresence>
                {activeAccordion === "insights" && (
                  <motion.div variants={accordionVariants} initial="hidden" animate="visible" exit="exit" style={{ overflow: "hidden" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "12px", paddingLeft: "12px" }}>
                      <Link to="/insights" onClick={handleLinkClick} style={{ fontSize: "0.9rem", color: "var(--color-accent-gold)", fontWeight: "500" }}>
                        Research Publications
                      </Link>
                      {insightsData.map((ins) => (
                        <Link
                          key={ins.id}
                          to={`/insights#${ins.id}`}
                          onClick={handleLinkClick}
                          style={{ fontSize: "0.95rem", color: "var(--color-medium-gray)" }}
                        >
                          {ins.title}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 5. APPROACH */}
            <div className="mobile-menu-item" style={{ borderBottom: "1px solid var(--color-light-gray)", paddingBottom: "20px", marginBottom: "20px" }}>
              <Link
                to="/approach"
                onClick={handleLinkClick}
                style={{ display: "block", fontFamily: "var(--font-sans)", fontSize: "1.1rem", fontWeight: "500", letterSpacing: "1.5px" }}
              >
                OUR APPROACH
              </Link>
            </div>

            {/* 6. CAREERS */}
            <div className="mobile-menu-item" style={{ borderBottom: "1px solid var(--color-light-gray)", paddingBottom: "20px", marginBottom: "20px" }}>
              <Link
                to="/careers"
                onClick={handleLinkClick}
                style={{ display: "block", fontFamily: "var(--font-sans)", fontSize: "1.1rem", fontWeight: "500", letterSpacing: "1.5px" }}
              >
                CAREERS
              </Link>
            </div>

            {/* 7. CONTACT US */}
            <div className="mobile-menu-item" style={{ borderBottom: "1px solid var(--color-light-gray)", paddingBottom: "20px" }}>
              <Link
                to="/contact"
                onClick={handleLinkClick}
                style={{ display: "block", fontFamily: "var(--font-sans)", fontSize: "1.1rem", fontWeight: "500", letterSpacing: "1.5px" }}
              >
                CONTACT US
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
