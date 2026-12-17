import React from "react";

export default function Logo({ variant = "vertical", className = "", height }) {
  // Common style variables
  const colorClass = className || "text-current";

  if (variant === "horizontal") {
    // Horizontal layout for thin navbars: Icon on left, text stacked on right
    return (
      <div className={`flex items-center gap-3 select-none ${colorClass}`} style={{ display: "flex", alignItems: "center", gap: "14px" }}>
        {/* BCG Open Box Icon */}
        <svg
          viewBox="0 0 120 120"
          style={{ height: height || "40px", width: "auto" }}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Top Line */}
          <line x1="36" y1="20" x2="100" y2="20" stroke="currentColor" strokeWidth="6" strokeLinecap="square" />
          {/* Right Line */}
          <line x1="100" y1="17" x2="100" y2="100" stroke="currentColor" strokeWidth="6" strokeLinecap="square" />
          {/* Bottom Line */}
          <line x1="54" y1="100" x2="103" y2="100" stroke="currentColor" strokeWidth="6" strokeLinecap="square" />
          {/* Left Line */}
          <line x1="20" y1="40" x2="20" y2="103" stroke="currentColor" strokeWidth="6" strokeLinecap="square" />

          {/* BCG Text Inside Box */}
          <text
            x="60"
            y="72"
            fontFamily="var(--font-serif)"
            fontSize="32"
            fontWeight="600"
            textAnchor="middle"
            fill="currentColor"
          >
            BCG
          </text>
        </svg>

        {/* Text Stack */}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", lineHeight: "1.1" }}>
          <span
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "1.2rem",
              fontWeight: "400",
              letterSpacing: "2px",
              color: "currentColor",
              textTransform: "uppercase"
            }}
          >
            The Bombay
          </span>
          <span
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "0.55rem",
              fontWeight: "600",
              letterSpacing: "3.5px",
              color: "currentColor",
              textTransform: "uppercase",
              marginTop: "2px"
            }}
          >
            Consulting Group
          </span>
        </div>
      </div>
    );
  }

  // Vertical stacked version (original branding)
  return (
    <div className={`select-none ${colorClass}`} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <svg
        viewBox="0 0 320 260"
        style={{ height: height || "160px", width: "auto", maxWidth: "100%" }}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Open Box */}
        {/* Top edge starting around 30% x-width */}
        <path d="M 125,20 L 220,20 L 220,140 L 165,140" stroke="currentColor" strokeWidth="4.5" strokeLinecap="square" fill="none" />
        {/* Left edge starting around 30% y-height */}
        <path d="M 100,45 L 100,140" stroke="currentColor" strokeWidth="4.5" strokeLinecap="square" fill="none" />

        {/* BCG inside */}
        <text
          x="160"
          y="95"
          fontFamily="var(--font-serif)"
          fontSize="46"
          fontWeight="500"
          textAnchor="middle"
          fill="currentColor"
        >
          BCG
        </text>

        {/* THE BOMBAY */}
        <text
          x="160"
          y="198"
          fontFamily="var(--font-serif)"
          fontSize="32"
          letterSpacing="4px"
          textAnchor="middle"
          fill="currentColor"
        >
          THE BOMBAY
        </text>

        {/* CONSULTING GROUP */}
        <text
          x="163"
          y="235"
          fontFamily="var(--font-sans)"
          fontSize="11.5"
          fontWeight="600"
          letterSpacing="11px"
          textAnchor="middle"
          fill="currentColor"
        >
          CONSULTING GROUP
        </text>
      </svg>
    </div>
  );
}
