import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function Button({
  children,
  to,
  onClick,
  variant = "primary",
  showArrow = true,
  className = "",
  type = "button",
  ...props
}) {
  const isLink = !!to;

  const baseStyles = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "var(--font-sans)",
    fontSize: "0.8rem",
    fontWeight: "500",
    letterSpacing: "2.5px",
    textTransform: "uppercase",
    transition: "var(--transition-fast)",
    cursor: "pointer",
    position: "relative",
  };

  const getVariantStyles = () => {
    switch (variant) {
      case "primary":
      case "secondary":
        return {
          backgroundColor: "var(--color-black)",
          color: "var(--color-white)",
          padding: "16px 36px",
          border: "1px solid var(--color-white)",
        };
      case "text":
        return {
          backgroundColor: "transparent",
          color: "var(--color-black)",
          padding: "8px 0",
          border: "none",
        };
      default:
        return {};
    }
  };

  // Hover and active states will be managed via inline hover detection or general CSS classes.
  // We can add a custom hover effect class name for CSS styling.
  const buttonClass = `custom-btn custom-btn-${variant} ${className}`;

  // Embedded hover styles in index.css or here
  const hoverEffect = `
    .custom-btn {
      position: relative;
      overflow: hidden;
      z-index: 1;
    }
    .custom-btn-primary::before,
    .custom-btn-secondary::before {
      content: '';
      position: absolute;
      top: 0; left: 0; width: 100%; height: 100%;
      background-color: var(--color-accent-gold);
      transform: scaleX(0);
      transform-origin: right;
      transition: transform 0.4s cubic-bezier(0.25, 1, 0.5, 1);
      z-index: -1;
    }
    .custom-btn-primary:hover::before,
    .custom-btn-secondary:hover::before {
      transform: scaleX(1);
      transform-origin: left;
    }
    .custom-btn-primary:hover,
    .custom-btn-secondary:hover {
      color: var(--color-white);
      border-color: var(--color-accent-gold);
    }
    
    .custom-btn-text .arrow-icon {
      transition: transform 0.3s cubic-bezier(0.25, 1, 0.5, 1);
    }
    .custom-btn-text:hover .arrow-icon {
      transform: translateX(6px);
    }
    .custom-btn-text:hover {
      color: var(--color-accent-gold);
    }
  `;

  const arrow = showArrow && (
    <ArrowRight
      className="arrow-icon"
      size={16}
      style={{ marginLeft: "10px", transition: "transform 0.3s ease" }}
    />
  );

  const styleSheet = React.useMemo(() => {
    if (typeof document !== "undefined") {
      const id = "custom-btn-styles";
      let el = document.getElementById(id);
      if (!el) {
        el = document.createElement("style");
        el.id = id;
        el.innerHTML = hoverEffect;
        document.head.appendChild(el);
      }
    }
    return null;
  }, []);

  if (isLink) {
    return (
      <Link
        to={to}
        style={{ ...baseStyles, ...getVariantStyles() }}
        className={buttonClass}
        onClick={onClick}
        {...props}
      >
        {children}
        {arrow}
      </Link>
    );
  }

  return (
    <button
      type={type}
      style={{ ...baseStyles, ...getVariantStyles() }}
      className={buttonClass}
      onClick={onClick}
      {...props}
    >
      {children}
      {arrow}
    </button>
  );
}
