import { useEffect, useRef } from "react";

export default function NeuralBackground() {
  const canvasRef = useRef(null);
  const stateRef = useRef({ mouse: { x: -9999, y: -9999 }, nodes: [], raf: null });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const state = stateRef.current;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const initNodes = () => {
      const w = canvas.width, h = canvas.height;
      const count = Math.min(Math.floor((w * h) / 11000), 100);
      state.nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.5 + 1,
      }));
    };

    const tick = () => {
      const { mouse, nodes } = state;
      const w = canvas.width, h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      for (const n of nodes) {
        // gentle pull toward mouse
        const mx = mouse.x - n.x, my = mouse.y - n.y;
        const md = Math.sqrt(mx * mx + my * my);
        if (md < 200 && md > 0) {
          const strength = (1 - md / 200) * 0.12;
          n.vx += (mx / md) * strength;
          n.vy += (my / md) * strength;
        }

        // speed cap
        const spd = Math.sqrt(n.vx * n.vx + n.vy * n.vy);
        if (spd > 1.8) { n.vx *= 1.8 / spd; n.vy *= 1.8 / spd; }

        n.vx *= 0.998;
        n.vy *= 0.998;
        n.x += n.vx;
        n.y += n.vy;

        // wrap
        if (n.x < 0) n.x += w;
        if (n.x > w) n.x -= w;
        if (n.y < 0) n.y += h;
        if (n.y > h) n.y -= h;
      }

      // draw edges
      const MAX_D = 140;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < MAX_D) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(108,99,255,${(1 - d / MAX_D) * 0.45})`;
            ctx.lineWidth = 0.7;
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      // draw nodes
      for (const n of nodes) {
        // outer glow
        const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r * 3);
        grad.addColorStop(0, "rgba(108,99,255,0.6)");
        grad.addColorStop(1, "rgba(108,99,255,0)");
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * 3, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        // core dot
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(150,140,255,0.85)";
        ctx.fill();
      }

      state.raf = requestAnimationFrame(tick);
    };

    const onMouseMove = (e) => {
      state.mouse = { x: e.clientX, y: e.clientY };
    };
    const onMouseLeave = () => {
      state.mouse = { x: -9999, y: -9999 };
    };
    const onResize = () => {
      resize();
    };

    resize();
    initNodes();
    tick();

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      cancelAnimationFrame(state.raf);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }}
    />
  );
}
