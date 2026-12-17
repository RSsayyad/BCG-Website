import React from "react";
import { Link } from "react-router-dom";
import Logo from "./Logo";
import { navigationData } from "../data/navigation";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        backgroundColor: "var(--color-black)",
        color: "var(--color-white)",
        paddingTop: "6rem",
        paddingBottom: "3rem",
        borderTop: "1px solid var(--color-dark-gray)",
      }}
    >
      <div className="container">
        {/* Top Section */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.5fr 1fr 1fr",
            gap: "4rem",
            marginBottom: "5rem",
          }}
          className="footer-grid-responsive"
        >
          {/* Brand Info */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
            <Link to="/" style={{ color: "var(--color-white)", marginBottom: "2rem" }}>
              <Logo variant="vertical" height="90px" />
            </Link>
            <p style={{ color: "var(--color-medium-gray)", fontSize: "0.9rem", maxWidth: "340px", marginTop: "1rem" }}>
              The Bombay Consulting Group is a premium management consulting firm delivering strategic intelligence and practical execution frameworks.
            </p>
          </div>

          {/* Navigation Directory */}
          <div>
            <h4
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "0.75rem",
                fontWeight: "600",
                letterSpacing: "2px",
                textTransform: "uppercase",
                color: "var(--color-accent-gold)",
                marginBottom: "2rem",
              }}
            >
              DIRECTORY
            </h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "12px" }}>
              {navigationData.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.path}
                    className="hover-underline"
                    style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: "0.85rem",
                      fontWeight: "400",
                      letterSpacing: "1.5px",
                      color: "var(--color-light-gray)",
                    }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts & Socials */}
          <div>
            <h4
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "0.75rem",
                fontWeight: "600",
                letterSpacing: "2px",
                textTransform: "uppercase",
                color: "var(--color-accent-gold)",
                marginBottom: "2rem",
              }}
            >
              CONNECT
            </h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "12px", marginBottom: "2rem" }}>
              <li>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover-underline"
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "0.85rem",
                    fontWeight: "400",
                    letterSpacing: "1.5px",
                    color: "var(--color-light-gray)",
                  }}
                >
                  LINKEDIN
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover-underline"
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "0.85rem",
                    fontWeight: "400",
                    letterSpacing: "1.5px",
                    color: "var(--color-light-gray)",
                  }}
                >
                  INSTAGRAM
                </a>
              </li>
            </ul>

            <h4
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "0.75rem",
                fontWeight: "600",
                letterSpacing: "2px",
                textTransform: "uppercase",
                color: "var(--color-accent-gold)",
                marginBottom: "1rem",
              }}
            >
              ENQUIRIES
            </h4>
            <p style={{ color: "var(--color-light-gray)", fontSize: "0.85rem", letterSpacing: "1px" }}>
              [EMAIL ADDRESS]
            </p>
          </div>
        </div>

        {/* Bottom Section */}
        <div
          style={{
            borderTop: "1px solid var(--color-dark-gray)",
            paddingTop: "2.5rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1.5rem",
          }}
          className="footer-bottom-responsive"
        >
          <p style={{ fontSize: "0.8rem", color: "var(--color-medium-gray)", fontWeight: "300" }}>
            &copy; {currentYear} THE BOMBAY CONSULTING GROUP. ALL RIGHTS RESERVED.
          </p>

          <div style={{ display: "flex", gap: "2rem" }}>
            <Link
              to="/privacy"
              className="hover-underline"
              style={{ fontSize: "0.75rem", color: "var(--color-medium-gray)", letterSpacing: "1px" }}
            >
              PRIVACY POLICY
            </Link>
            <Link
              to="/terms"
              className="hover-underline"
              style={{ fontSize: "0.75rem", color: "var(--color-medium-gray)", letterSpacing: "1px" }}
            >
              TERMS & CONDITIONS
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid-responsive {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
            margin-bottom: 3rem !important;
          }
          .footer-bottom-responsive {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 1rem !important;
          }
        }
      `}</style>
    </footer>
  );
}
