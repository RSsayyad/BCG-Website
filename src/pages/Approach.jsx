import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import PageTransition from "../components/PageTransition";

export default function Approach() {
  const [activeStageIdx, setActiveStageIdx] = useState(0);

  const stages = [
    {
      id: "01",
      name: "DISCOVER",
      tagline: "Immersion & diagnostic analysis",
      description: "We begin every engagement by immersing ourselves in your operations. We conduct in-depth interviews with leadership, survey critical stakeholders, audit structural bottlenecks, and gather primary data to establish a baseline diagnostic representation of the company's current state.",
      focusPoints: [
        "Stakeholder Alignment Workshops",
        "Legacy Code & Platform Audits",
        "Corporate Culture Diagnostics",
        "Initial Value Chain Mapping"
      ],
      imageUrl: "https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: "02",
      name: "ANALYZE",
      tagline: "Rigorous quantitative research",
      description: "With diagnostic data secured, we build scenario models to isolate market vulnerabilities and opportunities. We stress-test pricing strategies, analyze customer acquisition cost ratios, benchmark against industry leaders, and model macroeconomic interest/supply pathways.",
      focusPoints: [
        "Unit Economics Stress Testing",
        "Competitor Market Share Mapping",
        "Financial Sensitivity Analysis",
        "AI Automation Opportunity Scoping"
      ],
      imageUrl: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: "03",
      name: "STRATEGIZE",
      tagline: "Custom roadmap & design design",
      description: "Strategy is about selection. We construct tailored corporate roadmaps with clear milestones. We design target operating models, detail risk parameters, outline team restructuring steps, and define exact governance matrices so everyone knows what to execute.",
      focusPoints: [
        "3-Year Growth Roadmap Design",
        "Target Operating Model Architecture",
        "Capital Structure Optimization",
        "Governance & KPI Framework Creation"
      ],
      imageUrl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: "04",
      name: "EXECUTE",
      tagline: "Deploying pilots & building skills",
      description: "We do not leave you with slides. We deploy dedicated transition advisors to guide implementation. We co-lead initial pilot initiatives, establish automated dashboard trackers, build internal capabilities, and adjust operating parameters based on immediate feedback.",
      focusPoints: [
        "Pilot Deployment & Diagnostic Checkpoints",
        "Executive Change Management Coaching",
        "Operations Tracking Dashboard Launch",
        "Capabilities & Core Skill Training"
      ],
      imageUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: "05",
      name: "GROW",
      tagline: "Valuation scale & transition exit",
      description: "Once pilot models prove their economic viability, we scale them across departments. We establish continuous improvement cycles and smoothly transition management control back to your team, leaving you with institutional-grade models built to grow.",
      focusPoints: [
        "Full-Scale Department Rollouts",
        "Continuous Performance Auditing",
        "Management Autonomy Handover",
        "Post-Scale Capital Planning"
      ],
      imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop"
    }
  ];

  const activeStage = stages[activeStageIdx];

  return (
    <PageTransition>
      <div>
        
        {/* 1. HERO HEADER */}
        <section
          className="section-padding"
          style={{
            position: "relative",
            height: "100vh",
            display: "flex",
            alignItems: "center",
            backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.65), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1507537297725-24a1c029d3ca?q=80&w=1600&auto=format&fit=crop')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            color: "var(--color-white)",
            overflow: "hidden",
          }}
        >
          <div className="container">
            <span className="section-tag">METHODOLOGY</span>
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
              An interactive, structured methodology built for impact.
            </h1>
          </div>
        </section>

        {/* 2. INTERACTIVE WIZARD SECTION */}
        <section className="section-padding" style={{ backgroundColor: "var(--color-white)" }}>
          <div className="container">
            
            {/* Desktop Split Wizard Layout */}
            <div className="desktop-wizard" style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: "5rem" }}>
              
              {/* Left Column: Selector list */}
              <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                {stages.map((stage, idx) => {
                  const isActive = activeStageIdx === idx;
                  return (
                    <div
                      key={stage.id}
                      onClick={() => setActiveStageIdx(idx)}
                      style={{
                        padding: "1.5rem",
                        borderLeft: "2px solid",
                        borderColor: isActive ? "var(--color-accent-gold)" : "var(--color-light-gray)",
                        cursor: "pointer",
                        backgroundColor: isActive ? "var(--color-off-white)" : "transparent",
                        transition: "var(--transition-fast)"
                      }}
                      onMouseEnter={(e) => {
                        if (!isActive) e.currentTarget.style.borderColor = "var(--color-black)";
                      }}
                      onMouseLeave={(e) => {
                        if (!isActive) e.currentTarget.style.borderColor = "var(--color-light-gray)";
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "baseline", gap: "15px" }}>
                        <span
                          style={{
                            fontFamily: "var(--font-sans)",
                            fontSize: "0.85rem",
                            fontWeight: "600",
                            color: isActive ? "var(--color-accent-gold)" : "var(--color-medium-gray)"
                          }}
                        >
                          {stage.id}
                        </span>
                        <h3
                          style={{
                            fontSize: "1.25rem",
                            fontWeight: "600",
                            textTransform: "uppercase",
                            letterSpacing: "1px",
                            fontFamily: "var(--font-sans)",
                            color: isActive ? "var(--color-black)" : "var(--color-medium-gray)"
                          }}
                        >
                          {stage.name}
                        </h3>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Right Column: Animated Content Panel */}
              <div style={{ position: "relative", minHeight: "500px" }}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStageIdx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1.2fr 1fr",
                      gap: "3rem"
                    }}
                    className="wizard-content-grid"
                  >
                    {/* Text block */}
                    <div>
                      <span
                        style={{
                          fontFamily: "var(--font-serif)",
                          fontSize: "4.5rem",
                          fontWeight: "300",
                          lineHeight: "1",
                          color: "var(--color-accent-gold)",
                          display: "block",
                          marginBottom: "10px"
                        }}
                      >
                        {activeStage.id}
                      </span>
                      <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "2rem", textTransform: "uppercase", marginBottom: "5px" }}>
                        {activeStage.name}
                      </h2>
                      <span style={{ fontSize: "0.85rem", color: "var(--color-medium-gray)", fontWeight: "600", textTransform: "uppercase", letterSpacing: "1px", display: "block", marginBottom: "1.5rem" }}>
                        {activeStage.tagline}
                      </span>
                      <p style={{ fontSize: "1rem", lineHeight: "1.7", marginBottom: "2rem" }}>
                        {activeStage.description}
                      </p>

                      <h4 style={{ fontFamily: "var(--font-sans)", fontSize: "0.75rem", fontWeight: "600", letterSpacing: "1px", marginBottom: "1rem" }}>
                        STAGE OBJECTIVES
                      </h4>
                      <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "10px" }}>
                        {activeStage.focusPoints.map((point, index) => (
                          <li key={index} style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "0.9rem" }}>
                            <Check size={14} style={{ color: "var(--color-accent-gold)" }} />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Image block */}
                    <div style={{ height: "420px", overflow: "hidden" }}>
                      <img
                        src={activeStage.imageUrl}
                        alt={activeStage.name}
                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      />
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

            </div>

            {/* Mobile Vertical Accordion Stack */}
            <div className="mobile-wizard" style={{ display: "none", flexDirection: "column", gap: "1.5rem" }}>
              {stages.map((stage, idx) => {
                const isOpen = activeStageIdx === idx;
                return (
                  <div
                    key={stage.id}
                    style={{
                      border: "1px solid var(--color-light-gray)",
                      padding: "1.5rem"
                    }}
                  >
                    <div
                      onClick={() => setActiveStageIdx(isOpen ? -1 : idx)}
                      style={{ display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }}
                    >
                      <div style={{ display: "flex", alignItems: "baseline", gap: "10px" }}>
                        <span style={{ fontSize: "0.8rem", color: "var(--color-accent-gold)", fontWeight: "600" }}>{stage.id}</span>
                        <h3 style={{ fontSize: "1.1rem", textTransform: "uppercase", fontFamily: "var(--font-sans)", fontWeight: "600" }}>{stage.name}</h3>
                      </div>
                      <span style={{ fontSize: "1.2rem", fontWeight: "300" }}>{isOpen ? "−" : "+"}</span>
                    </div>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          style={{ overflow: "hidden" }}
                        >
                          <div style={{ marginTop: "1.5rem" }}>
                            <img
                              src={stage.imageUrl}
                              alt={stage.name}
                              style={{ width: "100%", height: "200px", objectFit: "cover", marginBottom: "1.5rem" }}
                            />
                            <span style={{ fontSize: "0.8rem", color: "var(--color-medium-gray)", fontWeight: "600", textTransform: "uppercase", letterSpacing: "1px", display: "block", marginBottom: "10px" }}>
                              {stage.tagline}
                            </span>
                            <p style={{ fontSize: "0.95rem", lineHeight: "1.6", marginBottom: "1.5rem" }}>
                              {stage.description}
                            </p>
                            <h4 style={{ fontFamily: "var(--font-sans)", fontSize: "0.75rem", fontWeight: "600", letterSpacing: "1px", marginBottom: "0.8rem" }}>
                              STAGE OBJECTIVES
                            </h4>
                            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "8px" }}>
                              {stage.focusPoints.map((point, index) => (
                                <li key={index} style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "0.85rem" }}>
                                  <Check size={12} style={{ color: "var(--color-accent-gold)" }} />
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>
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
        @media (max-width: 992px) {
          .desktop-wizard {
            display: none !important;
          }
          .mobile-wizard {
            display: flex !important;
          }
        }
        @media (min-width: 993px) and (max-width: 1200px) {
          .wizard-content-grid {
            grid-template-columns: 1fr !important;
          }
          .wizard-content-grid div:nth-child(2) {
            display: none !important;
          }
        }
      `}</style>
    </PageTransition>
  );
}
