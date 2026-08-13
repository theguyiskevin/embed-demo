"use client";

import React from "react";

const styles: Record<string, React.CSSProperties> = {
  footer: {
    fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
    background: "#0f172a",
    color: "#94a3b8",
    padding: "48px 24px 24px",
    fontSize: 14,
    boxSizing: "border-box",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr 1fr 1fr",
    gap: 40,
    maxWidth: 1000,
    margin: "0 auto",
  },
  brand: {
    display: "flex",
    flexDirection: "column" as const,
    gap: 12,
  },
  brandName: {
    fontWeight: 700,
    fontSize: 18,
    color: "#f8fafc",
    letterSpacing: "-0.02em",
  },
  colTitle: {
    fontWeight: 600,
    fontSize: 13,
    color: "#f8fafc",
    textTransform: "uppercase" as const,
    letterSpacing: "0.06em",
    marginBottom: 14,
  },
  colLinks: {
    listStyle: "none",
    margin: 0,
    padding: 0,
    display: "flex",
    flexDirection: "column" as const,
    gap: 10,
  },
  colLink: {
    color: "#94a3b8",
    textDecoration: "none",
    fontSize: 14,
    cursor: "pointer",
  },
  divider: {
    border: "none",
    borderTop: "1px solid #1e293b",
    margin: "32px auto 16px",
    maxWidth: 1000,
  },
  bottom: {
    textAlign: "center" as const,
    fontSize: 13,
    color: "#64748b",
  },
  badge: {
    display: "inline-block",
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: "0.06em",
    textTransform: "uppercase" as const,
    padding: "2px 6px",
    borderRadius: 4,
    marginLeft: 8,
    verticalAlign: "middle",
  },
};

export function Footer({ source }: { source?: string }) {
  const badgeColor = source === "embed" ? "#6366f1" : "#10b981";
  const badgeLabel = source === "embed" ? "Embedded" : "Native";

  return (
    <footer style={styles.footer}>
      <div style={styles.grid}>
        <div style={styles.brand}>
          <div style={styles.brandName}>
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
          </div>
          <p style={{ margin: 0, lineHeight: 1.6 }}>
            The modern platform for building things that matter.
          </p>
        </div>

        <div>
          <div style={styles.colTitle}>Product</div>
          <ul style={styles.colLinks}>
            <li><a href="#" style={styles.colLink}>Features</a></li>
            <li><a href="#" style={styles.colLink}>Integrations</a></li>
            <li><a href="#" style={styles.colLink}>Changelog</a></li>
          </ul>
        </div>

        <div>
          <div style={styles.colTitle}>Company</div>
          <ul style={styles.colLinks}>
            <li><a href="#" style={styles.colLink}>About</a></li>
            <li><a href="#" style={styles.colLink}>Blog</a></li>
            <li><a href="#" style={styles.colLink}>Careers</a></li>
          </ul>
        </div>

        <div>
          <div style={styles.colTitle}>Legal</div>
          <ul style={styles.colLinks}>
            <li><a href="#" style={styles.colLink}>Privacy</a></li>
            <li><a href="#" style={styles.colLink}>Terms</a></li>
          </ul>
        </div>
      </div>

      <hr style={styles.divider} />
      <p style={styles.bottom}>© 2026 Acme Inc. All rights reserved.</p>
    </footer>
  );
}
