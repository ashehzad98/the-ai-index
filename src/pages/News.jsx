import { useEffect, useState, Fragment } from "react";
import { motion } from "framer-motion";

const API_KEY = import.meta.env.VITE_GNEWS_API_KEY;
const API_URL = `https://gnews.io/api/v4/search?q=artificial+intelligence&lang=en&sortby=publishedAt&max=10&apikey=${API_KEY}`;

const CACHE_KEY = "gnews_ai_cache";
const CACHE_TTL = 60 * 60 * 1000; // 1 hour

function readCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const { timestamp, articles } = JSON.parse(raw);
    if (Date.now() - timestamp > CACHE_TTL) return null;
    return articles;
  } catch {
    return null;
  }
}

function writeCache(articles) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ timestamp: Date.now(), articles }));
  } catch {}
}

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return "";
  }
}

export default function News() {
  const [articles, setArticles] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ok | error

  useEffect(() => {
    const cached = readCache();
    if (cached) {
      setArticles(cached);
      setStatus("ok");
      return;
    }

    fetch(API_URL)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((data) => {
        const list = data.articles ?? [];
        writeCache(list);
        setArticles(list);
        setStatus(list.length === 0 ? "empty" : "ok");
      })
      .catch(() => setStatus("error"));
  }, []);

  return (
    <div style={{ backgroundColor: "#080c18", minHeight: "100vh" }}>
      {/* header */}
      <div className="pt-32 pb-10 text-center px-6">
        <p
          className="text-[10px] font-semibold tracking-[0.35em] uppercase mb-3"
          style={{ color: "#6c63ff", fontFamily: "monospace" }}
        >
          Latest Updates
        </p>
        <h2 className="text-2xl md:text-3xl font-bold" style={{ color: "#e2e6f0" }}>
          AI News
        </h2>
        <div
          className="mx-auto mt-4 rounded-full"
          style={{ width: "48px", height: "3px", backgroundColor: "#6c63ff" }}
        />
        <p
          className="mt-6 text-sm mx-auto"
          style={{ color: "#7a87a8", maxWidth: "480px", lineHeight: 1.75 }}
        >
          The latest in artificial intelligence, refreshed every hour.
        </p>
      </div>

      {/* states */}
      {status === "loading" && <LoadingState />}
      {status === "error" && <MessageState text="Couldn't load news right now. Try again later." />}
      {status === "empty" && <MessageState text="No articles found at the moment." />}

      {/* feed */}
      {status === "ok" && (
        <div className="max-w-[820px] mx-auto px-6 pb-28">
          {articles.map((article, i) => (
            <Fragment key={article.url}>
              <ArticleCard article={article} index={i} />
              {i < articles.length - 1 && (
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
      )}
    </div>
  );
}

function ArticleCard({ article, index }) {
  const accent = "#6c63ff";

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: index < 3 ? index * 0.08 : 0 }}
    >
      {/* spine dot */}
      <div className="flex justify-center">
        <div
          style={{
            width: "12px",
            height: "12px",
            borderRadius: "50%",
            backgroundColor: "#080c18",
            border: "2.5px solid rgba(255,255,255,0.15)",
          }}
        />
      </div>

      <a
        href={article.url}
        target="_blank"
        rel="noreferrer"
        style={{ textDecoration: "none", display: "block" }}
        onMouseEnter={(e) => {
          e.currentTarget.querySelector(".card-inner").style.borderColor = `${accent}28`;
          e.currentTarget.querySelector(".card-inner").style.boxShadow =
            `0 24px 64px rgba(0,0,0,0.4), 0 0 50px ${accent}14`;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.querySelector(".card-inner").style.borderColor = "rgba(255,255,255,0.07)";
          e.currentTarget.querySelector(".card-inner").style.boxShadow = "0 8px 32px rgba(0,0,0,0.25)";
        }}
      >
        <div
          className="card-inner"
          style={{
            backgroundColor: "#0f1525",
            borderRadius: "20px",
            border: "1px solid rgba(255,255,255,0.07)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.25)",
            overflow: "hidden",
            transition: "box-shadow 0.3s ease, border-color 0.3s ease",
          }}
        >
          {/* thumbnail */}
          {article.image && (
            <div style={{ width: "100%", height: "200px", overflow: "hidden" }}>
              <img
                src={article.image}
                alt=""
                onError={(e) => { e.currentTarget.parentElement.style.display = "none"; }}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            </div>
          )}

          <div style={{ padding: "1.75rem 2rem" }}>
            {/* source + date badge row */}
            <div className="flex justify-center mb-3">
              <span
                className="text-[10px] font-bold tracking-[0.22em] uppercase px-3 py-1 rounded-full"
                style={{ backgroundColor: `${accent}1a`, color: accent }}
              >
                {article.source?.name ?? "Unknown"} · {formatDate(article.publishedAt)}
              </span>
            </div>

            {/* headline */}
            <h2
              className="text-xl md:text-2xl font-bold text-center leading-snug"
              style={{ color: "#e8eaf0" }}
            >
              {article.title}
            </h2>

            {/* description */}
            {article.description && (
              <p
                className="text-sm text-center mt-4 leading-[1.8] max-w-2xl mx-auto"
                style={{ color: "#7a87a8" }}
              >
                {article.description}
              </p>
            )}

            {/* divider + read link */}
            <div className="flex justify-center mt-5 mb-1">
              <div
                className="h-px w-12 rounded-full"
                style={{ backgroundColor: `${accent}40` }}
              />
            </div>
            <div className="flex justify-center mt-4">
              <span
                className="text-[11px] font-semibold px-3 py-1 rounded-full border"
                style={{
                  color: "#7a87a8",
                  borderColor: "rgba(255,255,255,0.1)",
                  backgroundColor: "rgba(255,255,255,0.03)",
                }}
              >
                Read article →
              </span>
            </div>
          </div>
        </div>
      </a>
    </motion.div>
  );
}

function LoadingState() {
  return (
    <div className="max-w-[820px] mx-auto px-6 pb-28 flex flex-col gap-4">
      {[...Array(3)].map((_, i) => (
        <div
          key={i}
          style={{
            backgroundColor: "#0f1525",
            borderRadius: "20px",
            border: "1px solid rgba(255,255,255,0.07)",
            height: "220px",
            opacity: 1 - i * 0.25,
          }}
          className="animate-pulse"
        />
      ))}
    </div>
  );
}

function MessageState({ text }) {
  return (
    <div className="flex justify-center px-6 pb-28 pt-4">
      <div
        style={{
          backgroundColor: "#0f1525",
          borderRadius: "16px",
          border: "1px solid rgba(255,255,255,0.07)",
          padding: "2rem 2.5rem",
          textAlign: "center",
        }}
      >
        <p className="text-sm" style={{ color: "#7a87a8" }}>{text}</p>
      </div>
    </div>
  );
}
