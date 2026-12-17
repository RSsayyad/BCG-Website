import React from "react";
import PageTransition from "../components/PageTransition";
import Logo from "../components/Logo";

export default function About() {
  const teamMembers = [
    {
      name: "Devendra Mehta",
      role: "Managing Partner & Founder",
      bio: "Over 20 years of experience advising financial institutions and conglomerate boards across India and Europe on corporate restructuring and market entry.",
      prev: "Ex-Director at McKinsey & Co, MBA from Wharton School."
    },
    {
      name: "Dr. Ananya Sen",
      role: "Senior Partner, Technology & Digital Practice",
      bio: "Specializes in digital platform modernization, cognitive automation deployments, and scaling technology start-ups into mid-market entities.",
      prev: "Ex-CTO at global digital advisory, PhD in Computer Science from IIT Bombay."
    },
    {
      name: "Marcus Thorne",
      role: "Senior Partner, Operational Excellence",
      bio: "Leads lean process re-engineering and procurement optimization studies globally for heavy machinery, automotive, and infrastructure clients.",
      prev: "Ex-VP Operations at leading industrial conglomerate, MSc from London Business School."
    }
  ];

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
            backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.65), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            color: "var(--color-white)",
            overflow: "hidden",
          }}
        >
          <div className="container">
            <span className="section-tag">ABOUT US</span>
            <h1
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
                maxWidth: "900px",
                lineHeight: "1.15",
                marginTop: "1rem",
                marginBottom: "2rem",
                color: "var(--color-white)"
              }}
            >
              Combining analytical clarity with practical execution capabilities.
            </h1>
          </div>
        </section>

        {/* 2. OVERVIEW & MISSION */}
        <section className="section-padding" style={{ backgroundColor: "var(--color-white)" }}>
          <div className="container">
            <div className="split-layout">
              {/* Left Column: Big Statement */}
              <div>
                <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.8rem", color: "var(--color-accent-gold)", marginBottom: "2rem", lineHeight: "1.4" }}>
                  "At The Bombay Consulting Group, we combine strategic insight, commercial thinking and practical execution to help organizations move forward with confidence."
                </h3>
                <div style={{ marginTop: "3rem" }} className="hide-on-mobile">
                  <Logo variant="vertical" height="150px" className="text-black" />
                </div>
              </div>

              {/* Right Column: Narrative */}
              <div>
                <p style={{ marginBottom: "1.5rem", fontSize: "1.1rem", lineHeight: "1.8" }}>
                  Founded with a vision to deliver premium, international-quality advisory services from India's economic capital, BCG has grown into a trusted partner for boards and leadership teams navigating high-stakes environments.
                </p>
                <p style={{ marginBottom: "1.5rem", fontSize: "1rem", color: "var(--color-dark-gray)", lineHeight: "1.7" }}>
                  We do not produce boilerplate slideshows or templated solutions. Our team works directly alongside executives to run diagnostics, design customized operating models, build capabilities, and ensure that strategy translates directly into measurable balance sheet value.
                </p>
                <p style={{ fontSize: "1rem", color: "var(--color-dark-gray)", lineHeight: "1.7" }}>
                  Whether restructuring operations to maximize margin, guiding a merger integration, mapping digital transformations, or designing a market entry path, we prioritize capital efficiency, transparency, and sustainable client growth.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. KEY STATS */}
        <section
          className="section-padding"
          style={{
            backgroundColor: "var(--color-black)",
            color: "var(--color-white)",
            borderTop: "1px solid var(--color-dark-gray)",
            borderBottom: "1px solid var(--color-dark-gray)"
          }}
        >
          <div className="container">
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "3rem",
                textAlign: "center"
              }}
              className="stats-grid-responsive"
            >
              <div>
                <span
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "clamp(3rem, 5vw, 5rem)",
                    color: "var(--color-accent-gold)",
                    display: "block",
                    lineHeight: "1"
                  }}
                >
                  10+
                </span>
                <span style={{ fontSize: "0.8rem", letterSpacing: "2px", textTransform: "uppercase", color: "var(--color-light-gray)", marginTop: "10px", display: "block" }}>
                  Years in Advisory
                </span>
              </div>
              
              <div>
                <span
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "clamp(3rem, 5vw, 5rem)",
                    color: "var(--color-accent-gold)",
                    display: "block",
                    lineHeight: "1"
                  }}
                >
                  150+
                </span>
                <span style={{ fontSize: "0.8rem", letterSpacing: "2px", textTransform: "uppercase", color: "var(--color-light-gray)", marginTop: "10px", display: "block" }}>
                  Transformations Completed
                </span>
              </div>

              <div>
                <span
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "clamp(3rem, 5vw, 5rem)",
                    color: "var(--color-accent-gold)",
                    display: "block",
                    lineHeight: "1"
                  }}
                >
                  [VAL]
                </span>
                <span style={{ fontSize: "0.8rem", letterSpacing: "2px", textTransform: "uppercase", color: "var(--color-light-gray)", marginTop: "10px", display: "block" }}>
                  Client NPS Score
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 4. LEADERSHIP TEAM */}
        <section id="team" className="section-padding" style={{ backgroundColor: "var(--color-white)" }}>
          <div className="container">
            <span className="section-tag">LEADERSHIP</span>
            <h2 style={{ marginBottom: "4rem", marginTop: "1rem" }}>Senior Advisory Partners</h2>

            <div style={{ display: "flex", flexDirection: "column", gap: "4rem" }}>
              {teamMembers.map((member, index) => (
                <div
                  key={index}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 2fr",
                    gap: "2.5rem",
                    borderTop: "1px solid var(--color-light-gray)",
                    paddingTop: "2.5rem"
                  }}
                  className="team-row-responsive"
                >
                  {/* Name and Role */}
                  <div>
                    <h3 style={{ fontSize: "1.8rem", textTransform: "uppercase", fontFamily: "var(--font-serif)" }}>
                      {member.name}
                    </h3>
                    <span style={{ fontSize: "0.85rem", color: "var(--color-accent-gold)", fontWeight: "600", textTransform: "uppercase", letterSpacing: "1.5px", marginTop: "5px", display: "block" }}>
                      {member.role}
                    </span>
                  </div>

                  {/* Biography */}
                  <div>
                    <p style={{ fontSize: "1.05rem", lineHeight: "1.75", marginBottom: "1rem" }}>
                      {member.bio}
                    </p>
                    <p style={{ fontSize: "0.85rem", color: "var(--color-medium-gray)", fontStyle: "italic" }}>
                      {member.prev}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

      </div>

      <style>{`
        @media (max-width: 768px) {
          .stats-grid-responsive {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          .team-row-responsive {
            grid-template-columns: 1fr !important;
            gap: 1rem !important;
          }
          .hide-on-mobile {
            display: none !important;
          }
        }
      `}</style>
    </PageTransition>
  );
}
