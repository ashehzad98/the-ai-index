import Hero from "../components/Hero";
import Timeline from "../components/Timeline";

export default function History() {
  return (
    <>
      <Hero />

      <div id="timeline" className="pt-20 pb-6 text-center px-6">
        <p
          className="text-[10px] font-semibold tracking-[0.35em] uppercase mb-3"
          style={{ color: "#6c63ff", fontFamily: "monospace" }}
        >
          Scroll to Explore
        </p>
        <h2 className="text-2xl md:text-3xl font-bold" style={{ color: "#e2e6f0" }}>
          14 Eras of AI History
        </h2>
        <div
          className="mx-auto mt-4 rounded-full"
          style={{ width: "48px", height: "3px", backgroundColor: "#6c63ff" }}
        />
      </div>

      <main className="pt-8">
        <Timeline />
      </main>
    </>
  );
}
