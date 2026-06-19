export default function ExploreButton({ href = "#timeline", label = "Explore the Timeline ↓" }) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-2 font-semibold text-white rounded-full transition-all duration-200"
      style={{
        fontSize: "0.9rem",
        padding: "0.85rem 2.25rem",
        backgroundColor: "#6c63ff",
        boxShadow: "0 8px 32px rgba(108,99,255,0.4)",
        marginBottom: "3rem",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = "#5a52d5";
        e.currentTarget.style.transform = "translateY(-2px)";
        e.currentTarget.style.boxShadow = "0 14px 44px rgba(108,99,255,0.55)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = "#6c63ff";
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 8px 32px rgba(108,99,255,0.4)";
      }}
    >
      {label}
    </a>
  );
}
