import React from "react";
import PageTransition from "../components/PageTransition";
import { industriesData } from "../data/industries";

export default function Industries() {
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
            backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.65), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1600&auto=format&fit=crop')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            color: "var(--color-white)",
            overflow: "hidden",
          }}
        >
          <div className="container">
            <span className="section-tag">INDUSTRIES</span>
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
              Focusing specialized strategic insight across critical sectors.
            </h1>
          </div>
        </section>

        {/* 2. PREMIUM GRID OF EDITORIAL PANELS */}
        <section className="section-padding" style={{ backgroundColor: "var(--color-white)" }}>
          <div className="container">
            
            <style>{`
              .industries-grid {
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 2.5rem;
              }
              .industry-panel {
                position: relative;
                height: 480px;
                overflow: hidden;
                color: var(--color-white);
                display: flex;
                flex-direction: column;
                justify-content: flex-end;
                padding: 3rem;
                cursor: pointer;
              }
              .industry-bg-image {
                position: absolute;
                top: 0; left: 0; width: 100%; height: 100%;
                background-size: cover;
                background-position: center;
                transition: transform 1.2s cubic-bezier(0.25, 1, 0.5, 1);
                z-index: 1;
              }
              .industry-overlay {
                position: absolute;
                top: 0; left: 0; width: 100%; height: 100%;
                background: linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.85) 100%);
                transition: opacity 0.5s ease;
                z-index: 2;
              }
              .industry-content {
                position: relative;
                z-index: 3;
                transform: translateY(20px);
                transition: transform 0.6s cubic-bezier(0.25, 1, 0.5, 1);
              }
              .industry-description {
                opacity: 0;
                max-height: 0;
                overflow: hidden;
                font-size: 0.9rem;
                line-height: 1.6;
                color: var(--color-light-gray);
                margin-top: 15px;
                transition: max-height 0.6s ease, opacity 0.6s ease;
              }
              
              .industry-panel:hover .industry-bg-image {
                transform: scale(1.06);
              }
              .industry-panel:hover .industry-overlay {
                background: linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.92) 100%);
              }
              .industry-panel:hover .industry-content {
                transform: translateY(0);
              }
              .industry-panel:hover .industry-description {
                opacity: 1;
                max-height: 180px;
              }

              @media (max-width: 992px) {
                .industries-grid {
                  grid-template-columns: 1fr;
                  gap: 2rem;
                }
                .industry-panel {
                  height: 400px;
                  padding: 2rem;
                }
                .industry-content {
                  transform: translateY(0) !important;
                }
                .industry-description {
                  opacity: 1 !important;
                  max-height: 180px !important;
                }
              }
            `}</style>

            <div className="industries-grid">
              {industriesData.map((ind) => (
                <div key={ind.id} id={ind.id} className="industry-panel">
                  {/* Background Image */}
                  <div
                    className="industry-bg-image"
                    style={{ backgroundImage: `url('${ind.imageUrl}')` }}
                  />
                  
                  {/* Dark Gradient Overlay */}
                  <div className="industry-overlay" />

                  {/* Content Container */}
                  <div className="industry-content">
                    <span
                      style={{
                        fontFamily: "var(--font-sans)",
                        fontSize: "0.7rem",
                        fontWeight: "600",
                        letterSpacing: "2.5px",
                        color: "var(--color-accent-gold)",
                        textTransform: "uppercase",
                        display: "block",
                        marginBottom: "10px"
                      }}
                    >
                      {ind.tagline}
                    </span>
                    <h2
                      style={{
                        color: "var(--color-white)",
                        fontSize: "clamp(1.5rem, 2.5vw, 2.2rem)",
                        fontFamily: "var(--font-serif)",
                        textTransform: "uppercase"
                      }}
                    >
                      {ind.title}
                    </h2>
                    
                    {/* Hover Expand Description */}
                    <div className="industry-description">
                      <p style={{ color: "var(--color-light-gray)", fontSize: "0.95rem" }}>
                        {ind.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

      </div>
    </PageTransition>
  );
}
