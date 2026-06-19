import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import VideoCard from "./VideoCard";

export default function TimelineCard({ item, index }) {
  const ref = useRef(null);
  const isActive = useInView(ref, { margin: "-15% 0px -15% 0px" });

  const videoGrid = item.videos.length >= 3 ? "grid-cols-3" : "grid-cols-2";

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
            border: `2.5px solid ${isActive ? item.accent : "rgba(255,255,255,0.15)"}`,
            boxShadow: isActive ? `0 0 0 5px ${item.accent}22` : "none",
            transition: "border-color 0.4s ease, box-shadow 0.4s ease",
          }}
        />
      </div>

      {/* card */}
      <div
        style={{
          backgroundColor: "#0f1525",
          borderRadius: "20px",
          border: `1px solid ${isActive ? `${item.accent}28` : "rgba(255,255,255,0.07)"}`,
          boxShadow: isActive
            ? `0 24px 64px rgba(0,0,0,0.4), 0 0 50px ${item.accent}14`
            : "0 8px 32px rgba(0,0,0,0.25)",
          padding: "2.25rem 2rem",
          transition: "box-shadow 0.4s ease, border-color 0.4s ease",
        }}
      >
        {/* era badge */}
        <div className="flex justify-center mb-3">
          <span
            className="text-[10px] font-bold tracking-[0.22em] uppercase px-3 py-1 rounded-full"
            style={{
              backgroundColor: `${item.accent}1a`,
              color: item.accent,
            }}
          >
            {item.era}
          </span>
        </div>

        {/* title */}
        <h2
          className="text-xl md:text-2xl font-bold text-center leading-snug"
          style={{ color: "#e8eaf0" }}
        >
          {item.title}
        </h2>

        {/* description */}
        <p
          className="text-sm text-center mt-4 leading-[1.8] max-w-2xl mx-auto"
          style={{ color: "#7a87a8" }}
        >
          {item.description}
        </p>

        {/* accent divider */}
        <div className="flex justify-center mt-5 mb-5">
          <div
            className="h-px w-12 rounded-full"
            style={{ backgroundColor: `${item.accent}40` }}
          />
        </div>

        {/* videos */}
        <div className={`grid gap-3 ${videoGrid}`}>
          {item.videos.map((v) => (
            <VideoCard key={v.id} video={v} />
          ))}
        </div>

        {/* sources */}
        <div className="mt-5 flex flex-row flex-wrap justify-center gap-2">
          {item.sources.map((r, i) => (
            <SourceChip key={i} href={r.url} label={r.label} accent={item.accent} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function SourceChip({ href, label, accent }) {
  const base = {
    color: "#7a87a8",
    borderColor: "rgba(255,255,255,0.1)",
    backgroundColor: "rgba(255,255,255,0.03)",
  };
  const hov = {
    color: accent,
    borderColor: `${accent}60`,
    backgroundColor: `${accent}0f`,
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="text-[11px] font-medium px-3 py-1 rounded-full border transition-all duration-200"
      style={base}
      onMouseEnter={(e) => Object.assign(e.currentTarget.style, hov)}
      onMouseLeave={(e) => Object.assign(e.currentTarget.style, base)}
    >
      {label}
    </a>
  );
}
