import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu } from "lucide-react";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import { navigationData } from "../data/navigation";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Determine if the current page has a dark hero header at the top
  const hasDarkHero = [
    "/",
    "/about",
    "/services",
    "/industries",
    "/approach",
    "/insights",
    "/careers",
    "/contact",
  ].includes(location.pathname);

  // The header should be transparent when at the top of a dark hero page
  const shouldBeTransparent = hasDarkHero && !isScrolled;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    // Trigger on mount in case page is refreshed while scrolled
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Reset scroll when navigating
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          zIndex: 900,
          height: isScrolled ? "var(--header-height-scrolled)" : "var(--header-height)",
          backgroundColor: shouldBeTransparent ? "transparent" : "rgba(255, 255, 255, 0.96)",
          borderBottom: shouldBeTransparent ? "1px solid rgba(255, 255, 255, 0.1)" : "1px solid var(--color-light-gray)",
          color: shouldBeTransparent ? "var(--color-white)" : "var(--color-black)",
          backdropFilter: shouldBeTransparent ? "none" : "blur(8px)",
          display: "flex",
          alignItems: "center",
          transition: "var(--transition-smooth)",
        }}
      >
        <div
          className="container"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
          }}
        >
          {/* Logo */}
          <Link to="/" style={{ display: "flex", color: "currentColor" }}>
            <Logo variant="horizontal" height={isScrolled ? "32px" : "38px"} />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="desktop-nav" style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
            {navigationData.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.label}
                  to={item.path}
                  className="hover-underline"
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "0.75rem",
                    fontWeight: isActive ? "600" : "400",
                    letterSpacing: "2px",
                    color: isActive
                      ? "var(--color-accent-gold)"
                      : "currentColor",
                    padding: "6px 0",
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Hamburger Menu Toggle (Mobile/Tablet) */}
          <button
            className="hamburger-btn"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open Menu"
            style={{
              display: "none",
              color: "currentColor",
              padding: "8px",
            }}
          >
            <Menu size={24} />
          </button>
        </div>
      </header>

      {/* Mobile Menu Slide-down Overlay */}
      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />

      {/* Inline styles for media queries */}
      <style>{`
        @media (max-width: 1024px) {
          .desktop-nav {
            display: none !important;
          }
          .hamburger-btn {
            display: block !important;
          }
        }
      `}</style>
    </>
  );
}
