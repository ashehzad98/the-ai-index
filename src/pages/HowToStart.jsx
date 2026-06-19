import { useRef, Fragment } from "react";
import { motion, useInView } from "framer-motion";
import aiPaths from "../data/aipathData";

const ACCENTS = [
  "#22d3ee",
  "#6c63ff",
  "#fb7185",
  "#f472b6",
  "#4ade80",
  "#fbbf24",
  "#2dd4bf",
];

export default function HowToStart() {
  return (
    <div style={{ backgroundColor: "#080c18", minHeight: "100vh" }}>
      <div className="pt-32 pb-10 text-center px-6">
        <p
          className="text-[10px] font-semibold tracking-[0.35em] uppercase mb-3"
          style={{ color: "#6c63ff", fontFamily: "monospace" }}
        >
          Find Your Entry Point
        </p>
        <h2 className="text-2xl md:text-3xl font-bold" style={{ color: "#e2e6f0" }}>
          How to Get into AI
        </h2>
        <div
          className="mx-auto mt-4 rounded-full"
          style={{ width: "48px", height: "3px", backgroundColor: "#6c63ff" }}
        />
        <p
          className="mt-6 text-sm mx-auto"
          style={{ color: "#7a87a8", maxWidth: "480px", lineHeight: 1.75 }}
        >
          Seven distinct paths — pick the one that matches where you are and
          what you want to build.
        </p>
      </div>

      <div className="max-w-[820px] mx-auto px-6 pb-28">
        {aiPaths.map((path, i) => (
          <Fragment key={path.id}>
            <PathCard path={path} accent={ACCENTS[i % ACCENTS.length]} />
            {i < aiPaths.length - 1 && (
              <div className="flex justify-center">
                <div
                  className="w-px h-10"
                  style={{
                    background:
                      "linear-gradient(to bottom, rgba(255,255,255,0.1), rgba(255,255,255,0.04))",
                  }}
                />
              </div>
            )}
          </Fragment>
        ))}
      </div>
    </div>
  );
}

function PathCard({ path, accent }) {
  const ref = useRef(null);
  const isActive = useInView(ref, { margin: "-15% 0px -15% 0px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* spine dot */}
      <div className="flex justify-center">
        <div
          style={{
            width: "12px",
            height: "12px",
            borderRadius: "50%",
            backgroundColor: "#080c18",
            border: `2.5px solid ${isActive ? accent : "rgba(255,255,255,0.15)"}`,
            boxShadow: isActive ? `0 0 0 5px ${accent}22` : "none",
            transition: "border-color 0.4s ease, box-shadow 0.4s ease",
          }}
        />
      </div>

      {/* card */}
      <div
        style={{
          backgroundColor: "#0f1525",
          borderRadius: "20px",
          border: `1px solid ${isActive ? `${accent}28` : "rgba(255,255,255,0.07)"}`,
          boxShadow: isActive
            ? `0 24px 64px rgba(0,0,0,0.4), 0 0 50px ${accent}14`
            : "0 8px 32px rgba(0,0,0,0.25)",
          padding: "2.25rem 2rem",
          transition: "box-shadow 0.4s ease, border-color 0.4s ease",
        }}
      >
        {/* badge */}
        <div className="flex justify-center mb-3">
          <span
            className="text-[10px] font-bold tracking-[0.22em] uppercase px-3 py-1 rounded-full"
            style={{ backgroundColor: `${accent}1a`, color: accent }}
          >
            {path.timeToEmployable}
          </span>
        </div>

        {/* title */}
        <h2
          className="text-xl md:text-2xl font-bold text-center leading-snug"
          style={{ color: "#e8eaf0" }}
        >
          {path.title}
        </h2>

        {/* description */}
        <p
          className="text-sm text-center mt-4 leading-[1.8] max-w-2xl mx-auto"
          style={{ color: "#7a87a8" }}
        >
          {path.description}
        </p>

        {/* divider */}
        <div className="flex justify-center mt-5 mb-5">
          <div
            className="h-px w-12 rounded-full"
            style={{ backgroundColor: `${accent}40` }}
          />
        </div>

        {/* tools */}
        <div className="flex flex-wrap justify-center gap-2 mb-5">
          {path.tools.map((tool) => (
            <span
              key={tool}
              className="text-[11px] font-medium px-3 py-1 rounded-full border"
              style={{
                color: "#7a87a8",
                borderColor: "rgba(255,255,255,0.1)",
                backgroundColor: "rgba(255,255,255,0.03)",
              }}
            >
              {tool}
            </span>
          ))}
        </div>

        {/* skill floor */}
        <div className="flex justify-center">
          <div
            className="text-[11px] font-medium px-3 py-1 rounded-full"
            style={{
              backgroundColor: `${accent}0f`,
              color: accent,
              border: `1px solid ${accent}30`,
            }}
          >
            Skill floor: {path.skillFloor}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
