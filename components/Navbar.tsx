"use client";

import React, { useState, useEffect } from "react";

const styles: Record<string, React.CSSProperties> = {
  nav: {
    fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 24px",
    height: 64,
    background: "#0f172a",
    color: "#f8fafc",
    position: "sticky",
    top: 0,
    zIndex: 1000,
    boxSizing: "border-box",
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    fontWeight: 700,
    fontSize: 18,
    letterSpacing: "-0.02em",
    textDecoration: "none",
    color: "#f8fafc",
  },
  logoMark: {
    width: 28,
    height: 28,
    borderRadius: 6,
    background: "linear-gradient(135deg, #6366f1, #a78bfa)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 14,
    fontWeight: 800,
    color: "#fff",
  },
  links: {
    display: "flex",
    alignItems: "center",
    gap: 32,
    listStyle: "none",
    margin: 0,
    padding: 0,
  },
  link: {
    fontSize: 14,
    color: "#94a3b8",
    textDecoration: "none",
    fontWeight: 500,
    transition: "color 0.15s",
    cursor: "pointer",
  },
  cta: {
    fontSize: 13,
    fontWeight: 600,
    padding: "8px 18px",
    borderRadius: 6,
    background: "#6366f1",
    color: "#fff",
    border: "none",
    cursor: "pointer",
    transition: "background 0.15s",
  },
  badge: {
    display: "inline-block",
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: "0.06em",
    textTransform: "uppercase" as const,
    padding: "2px 6px",
    borderRadius: 4,
    marginLeft: 6,
    verticalAlign: "middle",
  },
};

export function Navbar({ source }: { source?: string }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const badgeColor = source === "embed" ? "#6366f1" : "#10b981";
  const badgeLabel = source === "embed" ? "Embedded" : "Native";

  return (
    <nav
      style={{
        ...styles.nav,
        boxShadow: scrolled ? "0 1px 3px rgba(0,0,0,.3)" : "none",
      }}
    >
      <a href="/" style={styles.logo}>
        <span style={styles.logoMark}>A</span>
        Acme
        <span
          style={{
            ...styles.badge,
            background: `${badgeColor}22`,
            color: badgeColor,
          }}
        >
          {badgeLabel}
        </span>
      </a>

      <ul style={styles.links}>
        <li>
          <a href="#" style={styles.link}>
            Product
          </a>
        </li>
        <li>
          <a href="#" style={styles.link}>
            Pricing
          </a>
        </li>
        <li>
          <a href="#" style={styles.link}>
            Docs
          </a>
        </li>
        <li>
          <button style={styles.cta}>Get Started</button>
        </li>
      </ul>
    </nav>
  );
}
