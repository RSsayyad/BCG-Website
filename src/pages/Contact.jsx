import React from "react";
import PageTransition from "../components/PageTransition";
import ContactForm from "../components/ContactForm";
import { Mail, Phone, MapPin } from "lucide-react";

// Inline SVG implementation for LinkedIn icon (since brand icons are omitted in recent lucide-react versions)
const Linkedin = ({ size = 16, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);


export default function Contact() {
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
            backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.65), rgba(0, 0, 0, 0.7)), url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1600&auto=format&fit=crop')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            color: "var(--color-white)",
            overflow: "hidden",
          }}
        >
          <div className="container">
            <span className="section-tag">CONNECT</span>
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
              Let's start a conversation.
            </h1>
          </div>
        </section>

        {/* 2. SPLIT CONTACT CONTENT */}
        <section className="section-padding" style={{ backgroundColor: "var(--color-white)" }}>
          <div className="container">
            <div className="split-layout" style={{ gap: "6rem" }}>
              
              {/* Left Side: Editorial Office Info & Details */}
              <div style={{ display: "flex", flexDirection: "column", gap: "3rem" }}>
                
                {/* Office Location */}
                <div>
                  <h3
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: "0.8rem",
                      fontWeight: "600",
                      letterSpacing: "2.5px",
                      textTransform: "uppercase",
                      color: "var(--color-accent-gold)",
                      marginBottom: "1.5rem",
                      display: "flex",
                      alignItems: "center",
                      gap: "10px"
                    }}
                  >
                    <MapPin size={16} />
                    Corporate Headquarters
                  </h3>
                  <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "2rem", marginBottom: "1rem" }}>
                    BOMBAY
                  </h2>
                  <p style={{ fontSize: "1.1rem", lineHeight: "1.7", color: "var(--color-dark-gray)", fontWeight: "300", maxWidth: "360px" }}>
                    [OFFICE ADDRESS]
                  </p>
                </div>

                {/* Direct Communications */}
                <div>
                  <h3
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: "0.8rem",
                      fontWeight: "600",
                      letterSpacing: "2.5px",
                      textTransform: "uppercase",
                      color: "var(--color-accent-gold)",
                      marginBottom: "1.5rem",
                      display: "flex",
                      alignItems: "center",
                      gap: "10px"
                    }}
                  >
                    <Mail size={16} />
                    Direct Enquiries
                  </h3>
                  
                  <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    <div>
                      <span style={{ fontSize: "0.75rem", color: "var(--color-medium-gray)", textTransform: "uppercase", fontWeight: "600", letterSpacing: "1px", display: "block" }}>
                        CLIENT ENQUIRIES
                      </span>
                      <a href="mailto:info@bcg.com" className="hover-underline" style={{ fontSize: "1.1rem", fontWeight: "400" }}>
                        [EMAIL ADDRESS]
                      </a>
                    </div>

                    <div style={{ marginTop: "10px" }}>
                      <span style={{ fontSize: "0.75rem", color: "var(--color-medium-gray)", textTransform: "uppercase", fontWeight: "600", letterSpacing: "1px", display: "block" }}>
                        PHONE COMMUNICATIONS
                      </span>
                      <a href="tel:+912200000000" className="hover-underline" style={{ fontSize: "1.1rem", fontWeight: "400" }}>
                        [PHONE NUMBER]
                      </a>
                    </div>
                  </div>
                </div>

                {/* Social links */}
                <div>
                  <h3
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: "0.8rem",
                      fontWeight: "600",
                      letterSpacing: "2.5px",
                      textTransform: "uppercase",
                      color: "var(--color-accent-gold)",
                      marginBottom: "1.5rem",
                      display: "flex",
                      alignItems: "center",
                      gap: "10px"
                    }}
                  >
                    <Linkedin size={16} />
                    Executive Networks
                  </h3>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover-underline"
                    style={{ fontSize: "1.05rem", fontWeight: "400" }}
                  >
                    [LINKEDIN URL]
                  </a>
                </div>

                {/* Map block placeholder */}
                <div
                  style={{
                    height: "220px",
                    backgroundColor: "var(--color-off-white)",
                    border: "1px solid var(--color-light-gray)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexDirection: "column",
                    gap: "10px",
                    color: "var(--color-medium-gray)",
                    fontSize: "0.85rem",
                    letterSpacing: "2px",
                    textTransform: "uppercase"
                  }}
                >
                  <MapPin size={24} style={{ color: "var(--color-accent-gold)" }} />
                  <span>Interactive Map Placeholder</span>
                  <span style={{ fontSize: "0.7rem", color: "var(--color-medium-gray)", textTransform: "lowercase", letterSpacing: "normal" }}>
                    (integrated upon static coordinate availability)
                  </span>
                </div>

              </div>

              {/* Right Side: The Contact Form */}
              <div>
                <ContactForm />
              </div>

            </div>
          </div>
        </section>

      </div>
    </PageTransition>
  );
}
