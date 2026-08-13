import Script from "next/script";

export default function WebflowSim() {
  return (
    <html>
      <head>
        <style
          dangerouslySetInnerHTML={{
            __html: `
              *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
              body { font-family: Georgia, 'Times New Roman', serif; color: #1a1a1a; }
            `,
          }}
        />
      </head>
      <body>
        {/* ── Embed mount point: Navbar ── */}
        <div id="shared-navbar"></div>

        {/* ── "Webflow" content: intentionally different styling ── */}
        <main
          style={{
            maxWidth: 700,
            margin: "0 auto",
            padding: "72px 24px",
          }}
        >
          <div
            style={{
              display: "inline-block",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#fff",
              background: "#6366f1",
              padding: "4px 10px",
              borderRadius: 4,
              marginBottom: 20,
            }}
          >
            Webflow (simulated)
          </div>

          <h1
            style={{
              fontSize: 42,
              fontWeight: 400,
              lineHeight: 1.2,
              marginBottom: 20,
              fontFamily: "Georgia, serif",
            }}
          >
            This is the marketing site
          </h1>

          <p
            style={{
              fontSize: 18,
              lineHeight: 1.8,
              color: "#555",
              marginBottom: 40,
              fontFamily: "Georgia, serif",
            }}
          >
            This page uses completely different fonts and styles — like a real
            Webflow site would. But notice that the <strong>navbar</strong> and{" "}
            <strong>footer</strong> are identical to the Next.js app. They're
            loaded from a single <code>&lt;script&gt;</code> tag that mounts
            the same React components.
          </p>

          <div
            style={{
              background: "#faf5ff",
              border: "2px solid #e9d5ff",
              borderRadius: 8,
              padding: 28,
              marginBottom: 28,
            }}
          >
            <h2
              style={{
                fontSize: 18,
                fontWeight: 700,
                fontFamily: "system-ui, sans-serif",
                marginBottom: 8,
              }}
            >
              What you're seeing
            </h2>
            <p style={{ fontSize: 15, lineHeight: 1.7, color: "#64748b" }}>
              The purple <strong style={{ color: "#6366f1" }}>Embedded</strong> badge
              in the navbar and footer confirms these components were mounted by
              the embed script — not rendered server-side by Next.js.
            </p>
          </div>

          <div
            style={{
              background: "#f0fdf4",
              border: "2px solid #bbf7d0",
              borderRadius: 8,
              padding: 28,
            }}
          >
            <h2
              style={{
                fontSize: 18,
                fontWeight: 700,
                fontFamily: "system-ui, sans-serif",
                marginBottom: 8,
              }}
            >
              In a real setup
            </h2>
            <p style={{ fontSize: 15, lineHeight: 1.7, color: "#64748b" }}>
              You'd paste the two lines below into Webflow's{" "}
              <strong>Site Settings → Custom Code → Head/Footer</strong>:
            </p>
            <pre
              style={{
                background: "#0f172a",
                color: "#e2e8f0",
                padding: 16,
                borderRadius: 6,
                fontSize: 13,
                lineHeight: 1.6,
                marginTop: 12,
                overflowX: "auto",
              }}
            >
{`<div id="shared-navbar"></div>
<script src="https://your-app.com/embeds/shared-ui.js"></script>

<!-- and in the footer section: -->
<div id="shared-footer"></div>`}
            </pre>
          </div>
        </main>

        {/* ── Embed mount point: Footer ── */}
        <div id="shared-footer"></div>

        {/* ── Load the embed bundle ── */}
        <Script src="/embeds/shared-ui.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
