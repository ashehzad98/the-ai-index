import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/news", label: "News" },
  { to: "/how-to-start", label: "How to Start" },
  { to: "/history", label: "History" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 w-full z-50 transition-all duration-300"
      style={{
        backgroundColor: scrolled ? "#0c1020" : "rgba(8,12,24,0.7)",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "1px solid transparent",
        boxShadow: scrolled ? "0 4px 24px rgba(0,0,0,0.4)" : "none",
        padding: scrolled ? "0.9rem 0" : "1.4rem 0",
        backdropFilter: "blur(12px)",
        transition: "background-color 0.3s, border-color 0.3s, box-shadow 0.3s, padding 0.3s",
      }}
    >
      <div className="max-w-5xl mx-auto px-6 flex items-center justify-between">
        <NavLink
          to="/"
          className="text-sm font-bold tracking-widest uppercase"
          style={{ color: "#e2e6f0", textDecoration: "none" }}
        >
          The AI Index
        </NavLink>

        <div className="flex items-center gap-1">
          {LINKS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              style={({ isActive }) => ({
                fontSize: "12px",
                fontWeight: 600,
                letterSpacing: "0.04em",
                padding: "0.35rem 0.85rem",
                borderRadius: "8px",
                textDecoration: "none",
                border: isActive ? "1px solid rgba(108,99,255,0.35)" : "1px solid transparent",
                color: isActive ? "#6c63ff" : "rgba(255,255,255,0.5)",
                backgroundColor: isActive ? "rgba(108,99,255,0.12)" : "transparent",
                transition: "all 0.2s ease",
              })}
              onMouseEnter={(e) => {
                if (!e.currentTarget.style.color.includes("108")) {
                  e.currentTarget.style.color = "#e2e6f0";
                  e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.06)";
                }
              }}
              onMouseLeave={(e) => {
                const isActive = e.currentTarget.getAttribute("aria-current") === "page";
                e.currentTarget.style.color = isActive ? "#6c63ff" : "rgba(255,255,255,0.5)";
                e.currentTarget.style.backgroundColor = isActive ? "rgba(108,99,255,0.12)" : "transparent";
              }}
            >
              {label}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}
