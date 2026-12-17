import React, { useState } from "react";
import PageTransition from "../components/PageTransition";
import Button from "../components/Button";
import Logo from "../components/Logo";
import { servicesData } from "../data/services";
import { ArrowRight, Plus, Minus } from "lucide-react";

export default function Home() {
  const [hoveredRow, setHoveredRow] = useState(null);

  // Highlight only the first 3 services on the home page for clean curation
  const featuredServices = servicesData.slice(0, 3);

  return (
    <PageTransition>
      {/* 1. HERO SECTION */}
      <section
        style={{
          position: "relative",
          height: "100vh",
          display: "flex",
          alignItems: "center",
          backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.65), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1600&auto=format&fit=crop')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "var(--color-white)",
          overflow: "hidden",
        }}
      >
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <div style={{ maxWidth: "800px" }}>
            <span
              className="section-tag"
              style={{ color: "var(--color-accent-gold)", marginBottom: "2rem" }}
            >
            </span>
            <h1
              style={{
                fontFamily: "var(--font-serif)",
                color: "var(--color-white)",
                fontSize: "clamp(3rem, 7vw, 6.5rem)",
                lineHeight: "1.05",
                marginBottom: "2rem",
                textTransform: "uppercase",
              }}
            >
              The Bombay
              <br />
              Consulting Group
            </h1>
            <p
              style={{
                color: "var(--color-light-gray)",
                fontSize: "clamp(1.1rem, 1.5vw, 1.5rem)",
                fontFamily: "var(--font-serif)",
                fontStyle: "italic",
                fontWeight: "300",
                marginBottom: "1.5rem",
              }}
            >
              Strategic thinking. Meaningful impact.
            </p>
            <p
              style={{
                color: "var(--color-light-gray)",
                fontSize: "clamp(0.95rem, 1.1vw, 1.2rem)",
                fontWeight: "300",
                maxWidth: "600px",
                marginBottom: "3rem",
                lineHeight: "1.7",
              }}
            >
              We help organizations navigate complexity, unlock high-yield opportunities and build sustainable long-term growth.
            </p>

            <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
              <Button to="/services" variant="primary" style={{ color: "var(--color-white)", borderColor: "var(--color-white)" }}>
                Explore Our Expertise
              </Button>
              <Button to="/contact" variant="secondary" style={{ color: "var(--color-white)", borderColor: "var(--color-white)" }}>
                Contact Us
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div
          style={{
            position: "absolute",
            bottom: "40px",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
            fontSize: "0.7rem",
            fontWeight: "600",
            letterSpacing: "3px",
            opacity: 0.6,
          }}
        >
          SCROLL
          <div
            style={{
              width: "1px",
              height: "40px",
              backgroundColor: "var(--color-white)",
              animation: "scrollLine 2s infinite ease-in-out",
            }}
          />
        </div>

        <style>{`
          @keyframes scrollLine {
            0% { transform: scaleY(0); transform-origin: top; }
            50% { transform: scaleY(1); transform-origin: top; }
            51% { transform: scaleY(1); transform-origin: bottom; }
            100% { transform: scaleY(0); transform-origin: bottom; }
          }
        `}</style>
      </section>

      {/* 2. ABOUT INTRO SECTION */}
      <section className="section-padding" style={{ backgroundColor: "var(--color-off-white)" }}>
        <div className="container">
          <div className="split-layout">
            <div>
              <span className="section-tag">WHO WE ARE</span>
              <h2 style={{ maxWidth: "500px", marginTop: "1rem" }}>
                Helping leaders move forward with confidence.
              </h2>
            </div>
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", alignItems: "flex-start" }}>
              <p style={{ marginBottom: "2rem", fontSize: "1.15rem", lineHeight: "1.8" }}>
                At The Bombay Consulting Group, we combine strategic insight, commercial thinking and practical execution to help organizations navigate structural shifts. We believe in solving complex corporate problems with absolute clarity, curiosity and purpose.
              </p>
              <Button to="/about" variant="text">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SELECTED SERVICES SECTION */}
      <section className="section-padding" style={{ backgroundColor: "var(--color-white)" }}>
        <div className="container">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              marginBottom: "4rem",
              borderBottom: "1px solid var(--color-light-gray)",
              paddingBottom: "1.5rem",
            }}
            className="services-header-responsive"
          >
            <div>
              <span className="section-tag">OUR SERVICES</span>
              <h2 style={{ marginTop: "1rem" }}>Selected Areas of Expertise</h2>
            </div>
            <Button to="/services" variant="text" style={{ paddingBottom: "0" }}>
              View All Services
            </Button>
          </div>

          {/* Large Editorial Rows */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            {featuredServices.map((service, index) => {
              const isHovered = hoveredRow === index;
              return (
                <div
                  key={service.id}
                  onMouseEnter={() => setHoveredRow(index)}
                  onMouseLeave={() => setHoveredRow(null)}
                  style={{
                    borderBottom: "1px solid var(--color-light-gray)",
                    padding: "3rem 0",
                    transition: "var(--transition-smooth)",
                    transform: isHovered ? "translateX(10px)" : "translateX(0)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    cursor: "pointer",
                  }}
                  className="editorial-row-responsive"
                >
                  <div style={{ display: "flex", alignItems: "baseline", gap: "2.5rem" }} className="editorial-row-left">
                    <span
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontSize: "0.9rem",
                        color: isHovered ? "var(--color-accent-gold)" : "var(--color-medium-gray)",
                        fontWeight: "600",
                        transition: "var(--transition-fast)"
                      }}
                    >
                      {service.id}
                    </span>
                    <div>
                      <h3
                        style={{
                          fontSize: "1.75rem",
                          fontWeight: "400",
                          textTransform: "uppercase",
                          color: isHovered ? "var(--color-accent-gold)" : "var(--color-black)",
                          transition: "var(--transition-fast)"
                        }}
                      >
                        {service.title}
                      </h3>
                      <p style={{ marginTop: "0.5rem", fontSize: "0.95rem", maxWidth: "600px" }}>
                        {service.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div
                    style={{
                      width: "48px",
                      height: "48px",
                      borderRadius: "50%",
                      border: isHovered ? "1px solid var(--color-accent-gold)" : "1px solid var(--color-light-gray)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: isHovered ? "var(--color-accent-gold)" : "var(--color-black)",
                      transition: "var(--transition-fast)",
                    }}
                    className="editorial-row-arrow"
                  >
                    <ArrowRight size={18} style={{ transform: isHovered ? "translateX(4px)" : "translateX(0)", transition: "transform 0.3s ease" }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. APPROACH TEASER */}
      <section
        className="section-padding"
        style={{
          backgroundColor: "var(--color-black)",
          color: "var(--color-white)",
          position: "relative",
        }}
      >
        <div className="container">
          <div className="split-layout">
            <div>
              <span className="section-tag" style={{ color: "var(--color-accent-gold)" }}>METHODOLOGY</span>
              <h2 style={{ color: "var(--color-white)", marginTop: "1rem" }}>
                Our Structured Methodology
              </h2>
              <p style={{ color: "var(--color-light-gray)", marginTop: "2rem", maxWidth: "480px" }}>
                We don't believe in generic advice. Our 5-stage interactive workflow ensures custom operational models that adapt to your exact scale.
              </p>
              <Button to="/approach" variant="primary" style={{ marginTop: "3rem", color: "var(--color-white)", borderColor: "var(--color-white)" }}>
                Discover Our Approach
              </Button>
            </div>

            {/* 5 Stages List */}
            <div style={{ display: "flex", flexDirection: "column", gap: "2rem", justifyContent: "center" }}>
              {[
                { num: "01", name: "DISCOVER", desc: "Immersion and boundary diagnostics." },
                { num: "02", name: "ANALYZE", desc: "Rigorous quantitative scenario modeling." },
                { num: "03", name: "STRATEGIZE", desc: "Custom governance and roadmap design." },
                { num: "04", name: "EXECUTE", desc: "Pilot deployments and capacity building." },
                { num: "05", name: "GROW", desc: "Transition planning and valuation scaling." }
              ].map((stage) => (
                <div
                  key={stage.num}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "2rem",
                    borderBottom: "1px solid var(--color-dark-gray)",
                    paddingBottom: "1rem"
                  }}
                >
                  <span style={{ fontFamily: "var(--font-sans)", fontSize: "1.1rem", fontWeight: "600", color: "var(--color-accent-gold)" }}>
                    {stage.num}
                  </span>
                  <div>
                    <h4 style={{ color: "var(--color-white)", fontSize: "1rem", letterSpacing: "2px", fontWeight: "600", textTransform: "uppercase" }}>
                      {stage.name}
                    </h4>
                    <p style={{ color: "var(--color-medium-gray)", fontSize: "0.85rem", marginTop: "2px" }}>
                      {stage.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Styles for responsiveness */}
      <style>{`
        @media (max-width: 768px) {
          .services-header-responsive {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 1.5rem !important;
          }
          .editorial-row-responsive {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 1.5rem !important;
            padding: 2rem 0 !important;
          }
          .editorial-row-left {
            flex-direction: column !important;
            gap: 0.5rem !important;
          }
          .editorial-row-arrow {
            display: none !important;
          }
        }
      `}</style>
    </PageTransition>
  );
}
