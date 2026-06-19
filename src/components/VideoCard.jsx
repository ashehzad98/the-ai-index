import { useState } from "react";

export default function VideoCard({ video }) {
  const [playing, setPlaying] = useState(false);
  const thumb = `https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`;

  if (playing) {
    return (
      <div className="rounded-xl overflow-hidden" style={{ aspectRatio: "16/9" }}>
        <iframe
          className="w-full h-full"
          src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1`}
          title={video.title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button
      onClick={() => setPlaying(true)}
      className="relative block w-full overflow-hidden rounded-xl group cursor-pointer"
      style={{ aspectRatio: "16/9" }}
      aria-label={`Play: ${video.title}`}
    >
      <img
        src={thumb}
        alt={video.title}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
      {/* scrim */}
      <div
        className="absolute inset-0 transition-opacity duration-200"
        style={{ background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)" }}
      />
      {/* play ring */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="flex items-center justify-center w-12 h-12 rounded-full transition-all duration-200 group-hover:scale-110"
          style={{
            backgroundColor: "rgba(255,255,255,0.15)",
            backdropFilter: "blur(6px)",
            border: "1.5px solid rgba(255,255,255,0.35)",
          }}
        >
          <div style={{ width: 0, height: 0, borderTop: "7px solid transparent", borderBottom: "7px solid transparent", borderLeft: "13px solid white", marginLeft: "3px" }} />
        </div>
      </div>
      {/* title */}
      <p
        className="absolute bottom-2 left-3 right-3 text-[11px] font-medium text-white text-left truncate opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        style={{ textShadow: "0 1px 6px rgba(0,0,0,0.9)" }}
      >
        {video.title}
      </p>
    </button>
  );
}
