import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, X, Clock, User } from "lucide-react";
import PageTransition from "../components/PageTransition";
import { insightsData } from "../data/insights";

export default function Insights() {
  const [selectedArticleId, setSelectedArticleId] = useState(null);
  const location = useLocation();

  // Support direct hash links to articles (e.g. /insights#ins-02)
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const matched = insightsData.find((a) => a.id === id);
      if (matched) {
        setSelectedArticleId(id);
      }
    }
  }, [location.hash]);

  const activeArticle = insightsData.find((a) => a.id === selectedArticleId);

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
            backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.65), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1518186285589-2f7649de83e0?q=80&w=1600&auto=format&fit=crop')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            color: "var(--color-white)",
            overflow: "hidden",
          }}
        >
          <div className="container">
            <span className="section-tag">PUBLICATIONS</span>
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
              Strategic research, publications, and advisory updates.
            </h1>
          </div>
        </section>

        {/* 2. EDITORIAL ARTICLES GRID */}
        <section className="section-padding" style={{ backgroundColor: "var(--color-white)" }}>
          <div className="container">
            
            <style>{`
              .insights-list {
                display: flex;
                flex-direction: column;
              }
              .insight-item {
                display: grid;
                grid-template-columns: 1fr 2fr;
                gap: 4rem;
                padding: 4rem 0;
                border-bottom: 1px solid var(--color-light-gray);
                cursor: pointer;
                transition: var(--transition-smooth);
              }
              .insight-item:hover {
                transform: translateX(10px);
              }
              .insight-item:hover .insight-title {
                color: var(--color-accent-gold);
              }
              .insight-item:hover .insight-arrow {
                border-color: var(--color-accent-gold);
                color: var(--color-accent-gold);
              }
              
              @media (max-width: 768px) {
                .insight-item {
                  grid-template-columns: 1fr;
                  gap: 1.5rem;
                  padding: 2.5rem 0;
                }
              }
            `}</style>

            <div className="insights-list">
              {insightsData.map((article) => (
                <div
                  key={article.id}
                  id={article.id}
                  className="insight-item"
                  onClick={() => setSelectedArticleId(article.id)}
                >
                  {/* Left: Image */}
                  <div style={{ height: "220px", overflow: "hidden" }}>
                    <img
                      src={article.imageUrl}
                      alt={article.title}
                      style={{ width: "100%", height: "100%", objectFit: "cover", transition: "var(--transition-smooth)" }}
                    />
                  </div>

                  {/* Right: Meta, Title, Description, Arrow */}
                  <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                    <div>
                      {/* Meta */}
                      <div style={{ display: "flex", gap: "20px", alignItems: "center", marginBottom: "1rem" }}>
                        <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.7rem", fontWeight: "600", color: "var(--color-accent-gold)", letterSpacing: "1.5px" }}>
                          {article.category}
                        </span>
                        <span style={{ fontSize: "0.8rem", color: "var(--color-medium-gray)" }}>
                          {article.date}
                        </span>
                      </div>

                      {/* Title */}
                      <h2
                        className="insight-title"
                        style={{
                          fontFamily: "var(--font-serif)",
                          fontSize: "clamp(1.4rem, 2.2vw, 2rem)",
                          textTransform: "uppercase",
                          lineHeight: "1.2",
                          marginBottom: "1rem",
                          transition: "var(--transition-fast)"
                        }}
                      >
                        {article.title}
                      </h2>

                      {/* Description */}
                      <p style={{ color: "var(--color-dark-gray)", fontSize: "0.95rem", lineHeight: "1.6", maxWidth: "680px" }}>
                        {article.shortDescription}
                      </p>
                    </div>

                    {/* Arrow CTA */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        marginTop: "2rem",
                        fontFamily: "var(--font-sans)",
                        fontSize: "0.75rem",
                        fontWeight: "600",
                        letterSpacing: "1.5px",
                        textTransform: "uppercase",
                        color: "var(--color-black)"
                      }}
                    >
                      READ PUBLICATION
                      <div
                        className="insight-arrow"
                        style={{
                          width: "32px",
                          height: "32px",
                          borderRadius: "50%",
                          border: "1px solid var(--color-light-gray)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          transition: "var(--transition-fast)"
                        }}
                      >
                        <ArrowRight size={14} />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* 3. FULL READ DRAWER / MODAL */}
        <AnimatePresence>
          {activeArticle && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100%",
                height: "100vh",
                backgroundColor: "rgba(0,0,0,0.4)",
                backdropFilter: "blur(4px)",
                zIndex: 1000,
                display: "flex",
                justifyContent: "flex-end"
              }}
              onClick={() => setSelectedArticleId(null)}
            >
              {/* Drawer Container */}
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
                style={{
                  width: "100%",
                  maxWidth: "750px",
                  height: "100vh",
                  backgroundColor: "var(--color-white)",
                  color: "var(--color-black)",
                  padding: "4rem 3rem",
                  overflowY: "auto",
                  display: "flex",
                  flexDirection: "column"
                }}
                className="insights-drawer-responsive"
                onClick={(e) => e.stopPropagation()} // Stop closing on panel click
              >
                {/* Header Close */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "3rem" }}>
                  <span style={{ fontFamily: "var(--font-sans)", fontSize: "0.75rem", fontWeight: "600", color: "var(--color-accent-gold)", letterSpacing: "2px" }}>
                    {activeArticle.category}
                  </span>
                  
                  <button
                    onClick={() => setSelectedArticleId(null)}
                    style={{
                      border: "1px solid var(--color-light-gray)",
                      width: "44px",
                      height: "44px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "var(--transition-fast)"
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.borderColor = "var(--color-black)"}
                    onMouseLeave={(e) => e.currentTarget.style.borderColor = "var(--color-light-gray)"}
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Title */}
                <h1
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
                    textTransform: "uppercase",
                    lineHeight: "1.15",
                    marginBottom: "1.5rem"
                  }}
                >
                  {activeArticle.title}
                </h1>

                {/* Author & Reading Time Meta */}
                <div style={{ display: "flex", gap: "24px", color: "var(--color-medium-gray)", fontSize: "0.85rem", marginBottom: "2rem", borderBottom: "1px solid var(--color-light-gray)", paddingBottom: "1.5rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <User size={14} />
                    <span>{activeArticle.author}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <Clock size={14} />
                    <span>{activeArticle.readingTime}</span>
                  </div>
                  <div>
                    <span>{activeArticle.date}</span>
                  </div>
                </div>

                {/* Article Content Grid */}
                <div style={{ flexGrow: 1 }}>
                  {activeArticle.fullContent.map((paragraph, index) => (
                    <p
                      key={index}
                      style={{
                        fontSize: "1.05rem",
                        lineHeight: "1.8",
                        marginBottom: "1.5rem",
                        color: "var(--color-near-black)",
                        fontWeight: "300"
                      }}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      <style>{`
        @media (max-width: 768px) {
          .insights-drawer-responsive {
            padding: 2.5rem 1.5rem !important;
          }
        }
      `}</style>
    </PageTransition>
  );
}
