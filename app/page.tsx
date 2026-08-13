import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";

export default function Home() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar source="native" />

      <main
        style={{
          flex: 1,
          fontFamily: "'Inter', system-ui, sans-serif",
          maxWidth: 720,
          margin: "0 auto",
          padding: "64px 24px",
        }}
      >
        <span
          style={{
            display: "inline-block",
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#6366f1",
            marginBottom: 12,
          }}
        >
          Next.js App
        </span>
        <h1
          style={{
            fontSize: 36,
            fontWeight: 800,
            letterSpacing: "-0.03em",
            lineHeight: 1.15,
            color: "#0f172a",
            margin: "0 0 16px",
          }}
        >
          This is the app side
        </h1>
        <p style={{ fontSize: 17, lineHeight: 1.7, color: "#475569", margin: "0 0 32px" }}>
          The navbar and footer on this page are rendered as{" "}
          <strong>native React components</strong> inside the Next.js app. They show
          a <span style={{ color: "#10b981", fontWeight: 600 }}>Native</span> badge
          so you can tell.
        </p>

        <div
          style={{
            background: "#f8fafc",
            border: "1px solid #e2e8f0",
            borderRadius: 10,
            padding: 24,
            marginBottom: 24,
          }}
        >
          <h2
            style={{
              fontSize: 16,
              fontWeight: 700,
              color: "#0f172a",
              margin: "0 0 8px",
            }}
          >
            How the demo works
          </h2>
          <p style={{ fontSize: 14, lineHeight: 1.7, color: "#64748b", margin: 0 }}>
            Visit <a href="/webflow-sim" style={{ color: "#6366f1" }}>/webflow-sim</a> to
            see a plain HTML page (simulating Webflow) that loads the exact same
            Navbar and Footer components via an embedded{" "}
            <code
              style={{
                background: "#e2e8f0",
                padding: "2px 6px",
                borderRadius: 4,
                fontSize: 13,
              }}
            >
              {"<script>"}
            </code>{" "}
            tag. Those will show an{" "}
            <span style={{ color: "#6366f1", fontWeight: 600 }}>Embedded</span> badge.
          </p>
        </div>

        <div
          style={{
            background: "#f8fafc",
            border: "1px solid #e2e8f0",
            borderRadius: 10,
            padding: 24,
          }}
        >
          <h2
            style={{
              fontSize: 16,
              fontWeight: 700,
              color: "#0f172a",
              margin: "0 0 8px",
            }}
          >
            The point
          </h2>
          <p style={{ fontSize: 14, lineHeight: 1.7, color: "#64748b", margin: 0 }}>
            Both pages use the same components from the same codebase. Update the
            component once — both environments get the change. No duplication.
          </p>
        </div>
      </main>

      <Footer source="native" />
    </div>
  );
}
