import { Link } from "react-router-dom";
import NeuralBackground from "../components/NeuralBackground";

export default function Home() {
  return (
    <section
      className="relative w-full min-h-screen overflow-hidden"
      style={{ backgroundColor: "#080c18" }}
    >
      <NeuralBackground />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(8,12,24,0.45) 0%, rgba(8,12,24,0.75) 100%)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center justify-center text-center min-h-screen px-6">
        <p
          className="text-[11px] font-semibold tracking-[0.35em] uppercase"
          style={{ color: "#6c63ff", fontFamily: "monospace", marginBottom: "1.5rem" }}
        >
          A Structured Guide · 1950 → Present
        </p>

        <h1
          className="font-extrabold"
          style={{
            fontSize: "clamp(2.4rem, 6vw, 4.75rem)",
            lineHeight: 1.05,
            letterSpacing: "-0.025em",
            color: "#ffffff",
            marginBottom: "1.5rem",
          }}
        >
          Understand AI.<br />
          <span style={{ color: "#6c63ff" }}>Actually</span> understand it.
        </h1>

        <p
          style={{
            fontSize: "clamp(0.9rem, 1.5vw, 1.05rem)",
            lineHeight: 1.75,
            color: "rgba(255,255,255,0.5)",
            maxWidth: "500px",
            marginBottom: "2.75rem",
          }}
        >
          A timeline of every major era in AI history, and a practical guide
          to help you figure out where to start.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3" style={{ marginBottom: "3rem" }}>
          <CTALink to="/history" primary>
            Explore the History
          </CTALink>
          <CTALink to="/how-to-start">
            How to Start →
          </CTALink>
        </div>

      </div>
    </section>
  );
}

function CTALink({ to, children, primary }) {
  const base = primary
    ? { backgroundColor: "#6c63ff", color: "#fff", boxShadow: "0 8px 32px rgba(108,99,255,0.4)", border: "1px solid transparent" }
    : { backgroundColor: "transparent", color: "rgba(255,255,255,0.6)", boxShadow: "none", border: "1px solid rgba(255,255,255,0.15)" };

  return (
    <Link
      to={to}
      style={{
        ...base,
        fontSize: "0.9rem",
        fontWeight: 600,
        padding: "0.8rem 2rem",
        borderRadius: "9999px",
        textDecoration: "none",
        display: "inline-block",
        transition: "all 0.2s ease",
      }}
      onMouseEnter={(e) => {
        if (primary) {
          e.currentTarget.style.backgroundColor = "#5a52d5";
          e.currentTarget.style.transform = "translateY(-2px)";
          e.currentTarget.style.boxShadow = "0 14px 44px rgba(108,99,255,0.55)";
        } else {
          e.currentTarget.style.color = "#e2e6f0";
          e.currentTarget.style.borderColor = "rgba(255,255,255,0.35)";
          e.currentTarget.style.transform = "translateY(-2px)";
        }
      }}
      onMouseLeave={(e) => {
        Object.assign(e.currentTarget.style, {
          ...base,
          transform: "translateY(0)",
          transition: "all 0.2s ease",
        });
      }}
    >
      {children}
    </Link>
  );
}
