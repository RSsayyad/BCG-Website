import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, ArrowUpRight } from "lucide-react";
import PageTransition from "../components/PageTransition";
import { servicesData } from "../data/services";

export default function Services() {
  const [expandedId, setExpandedId] = useState(null);
  const location = useLocation();

  // Support direct linking to specific services via hash tags (e.g. /services#03)
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      setExpandedId(id);
      // Wait for content render then scroll to element
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }, 300);
    }
  }, [location.hash]);

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <PageTransition>
      <div>
        
        {/* 1. SECTION HEADER */}
        <section
          className="section-padding"
          style={{
            position: "relative",
            height: "100vh",
            display: "flex",
            alignItems: "center",
            backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.65), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1600&auto=format&fit=crop')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            color: "var(--color-white)",
            overflow: "hidden",
          }}
        >
          <div className="container">
            <span className="section-tag">PRACTICE AREAS</span>
            <h1
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
                maxWidth: "900px",
                lineHeight: "1.15",
                marginTop: "1rem",
                color: "var(--color-white)"
              }}
            >
              Strategic advisory services built on intelligence and execution.
            </h1>
          </div>
        </section>

        {/* 2. EDITORIAL ACCORDION LIST */}
        <section className="section-padding" style={{ backgroundColor: "var(--color-white)" }}>
          <div className="container">
            <div style={{ display: "flex", flexDirection: "column" }}>
              {servicesData.map((service) => {
                const isOpen = expandedId === service.id;
                return (
                  <div
                    key={service.id}
                    id={service.id}
                    style={{
                      borderBottom: "1px solid var(--color-light-gray)",
                      padding: "2.5rem 0",
                      transition: "var(--transition-fast)",
                    }}
                  >
                    {/* Header Row (Always Visible) */}
                    <div
                      onClick={() => toggleExpand(service.id)}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        cursor: "pointer",
                      }}
                      className="services-row-header-responsive"
                    >
                      <div
                        style={{ display: "flex", alignItems: "baseline", gap: "2.5rem" }}
                        className="services-row-left"
                      >
                        {/* Number */}
                        <span
                          style={{
                            fontFamily: "var(--font-sans)",
                            fontSize: "0.9rem",
                            fontWeight: "600",
                            color: isOpen ? "var(--color-accent-gold)" : "var(--color-medium-gray)",
                            transition: "var(--transition-fast)",
                          }}
                        >
                          {service.id}
                        </span>

                        {/* Title & Short Description */}
                        <div>
                          <h2
                            style={{
                              fontSize: "clamp(1.3rem, 2vw, 1.8rem)",
                              textTransform: "uppercase",
                              fontFamily: "var(--font-serif)",
                              color: isOpen ? "var(--color-accent-gold)" : "var(--color-black)",
                              transition: "var(--transition-fast)",
                            }}
                          >
                            {service.title}
                          </h2>
                          {!isOpen && (
                            <p
                              style={{
                                marginTop: "8px",
                                fontSize: "0.95rem",
                                color: "var(--color-medium-gray)",
                                maxWidth: "700px",
                              }}
                            >
                              {service.shortDescription}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Icon Indicator (Rotates) */}
                      <div
                        style={{
                          width: "48px",
                          height: "48px",
                          borderRadius: "50%",
                          border: "1px solid",
                          borderColor: isOpen ? "var(--color-accent-gold)" : "var(--color-light-gray)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: isOpen ? "var(--color-accent-gold)" : "var(--color-black)",
                          transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                          transition: "all 0.4s cubic-bezier(0.25, 1, 0.5, 1)",
                        }}
                      >
                        {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                      </div>
                    </div>

                    {/* Expandable Content Panel */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
                          style={{ overflow: "hidden" }}
                        >
                          <div
                            style={{
                              padding: "2.5rem 0 1rem 3.5rem",
                              display: "grid",
                              gridTemplateColumns: "1.5fr 1fr",
                              gap: "4rem",
                            }}
                            className="services-expanded-grid-responsive"
                          >
                            {/* Detailed Narrative */}
                            <div>
                              <h4
                                style={{
                                  fontFamily: "var(--font-sans)",
                                  fontSize: "0.75rem",
                                  fontWeight: "600",
                                  letterSpacing: "1.5px",
                                  color: "var(--color-accent-gold)",
                                  textTransform: "uppercase",
                                  marginBottom: "1rem",
                                }}
                              >
                                OVERVIEW
                              </h4>
                              <p style={{ fontSize: "1.05rem", lineHeight: "1.75", marginBottom: "1.5rem" }}>
                                {service.detailedDescription}
                              </p>
                            </div>

                            {/* Offerings Checklist */}
                            <div
                              style={{
                                backgroundColor: "var(--color-off-white)",
                                padding: "2rem",
                                borderLeft: "2px solid var(--color-accent-gold)",
                              }}
                            >
                              <h4
                                style={{
                                  fontFamily: "var(--font-sans)",
                                  fontSize: "0.75rem",
                                  fontWeight: "600",
                                  letterSpacing: "1.5px",
                                  color: "var(--color-black)",
                                  textTransform: "uppercase",
                                  marginBottom: "1.5rem",
                                }}
                              >
                                FOCUS AREAS
                              </h4>
                              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "12px" }}>
                                {service.keyOfferings.map((offering, idx) => (
                                  <li
                                    key={idx}
                                    style={{
                                      display: "flex",
                                      alignItems: "flex-start",
                                      gap: "10px",
                                      fontSize: "0.9rem",
                                      color: "var(--color-dark-gray)",
                                      fontWeight: "400",
                                    }}
                                  >
                                    <ArrowUpRight size={14} style={{ color: "var(--color-accent-gold)", marginTop: "4px" }} />
                                    <span>{offering}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

      </div>

      <style>{`
        @media (max-width: 768px) {
          .services-row-header-responsive {
            gap: 1rem !important;
          }
          .services-row-left {
            flex-direction: column !important;
            gap: 0.5rem !important;
          }
          .services-expanded-grid-responsive {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
            padding: 2rem 0 0 0 !important;
          }
        }
      `}</style>
    </PageTransition>
  );
}
