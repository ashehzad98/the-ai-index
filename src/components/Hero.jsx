import NeuralBackground from "./NeuralBackground";
import ExploreButton from "./ExploreButton";

export default function Hero() {
  return (
    <section
      className="relative w-full min-h-screen overflow-hidden"
      style={{ backgroundColor: "#080c18" }}
    >
      {/* interactive neural network canvas */}
      <NeuralBackground />

      {/* overlay: darken canvas so text is legible */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(8,12,24,0.45) 0%, rgba(8,12,24,0.75) 100%)",
        }}
      />

      {/* content — all centered on the same axis */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center min-h-screen px-6">

        {/* eyebrow */}
        <p
          className="text-[11px] font-semibold tracking-[0.35em] uppercase"
          style={{ color: "#6c63ff", fontFamily: "monospace", marginBottom: "1.5rem" }}
        >
          A Structured History · 1950 → Present
        </p>

        {/* title */}
        <h1
          className="font-extrabold text-center"
          style={{
            fontSize: "clamp(2.4rem, 6vw, 4.75rem)",
            lineHeight: 1.05,
            letterSpacing: "-0.025em",
            color: "#ffffff",
            marginBottom: "1.75rem",
          }}
        >
          The History of<br />
          <span style={{ color: "#6c63ff" }}>Artificial</span> Intelligence
        </h1>

        {/* tagline */}
        <p
          className="text-center"
          style={{
            fontSize: "clamp(0.9rem, 1.5vw, 1.1rem)",
            lineHeight: 1.75,
            color: "rgba(255,255,255,0.5)",
            maxWidth: "520px",
            marginBottom: "2.5rem",
          }}
        >
          From Turing's 1950 thought experiment to the Generative AI era —
          <br className="hidden sm:block" />
          14 defining eras and the ideas that shaped our world.
        </p>

        {/* CTA button */}
        <ExploreButton />

        {/* scroll cue */}
        <div className="flex flex-col items-center" style={{ gap: "0.5rem" }}>
          <span
            style={{
              fontSize: "9px",
              letterSpacing: "0.35em",
              textTransform: "uppercase",
              fontWeight: 600,
              color: "rgba(255,255,255,0.2)",
            }}
          >
            Scroll
          </span>
          <div
            style={{
              width: "1px",
              height: "40px",
              background: "linear-gradient(to bottom, rgba(108,99,255,0.7), transparent)",
            }}
          />
        </div>

      </div>
    </section>
  );
}
