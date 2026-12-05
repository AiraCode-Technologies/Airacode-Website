"use client";

import { useEffect, useRef } from "react";

// A living road map: a street grid with arterials and a ring road, and lights that
// drive along it. Plain 2D canvas, so it is light enough to sit behind every page hero.
// Paused off-screen and in hidden tabs; drawn once, still, for reduced-motion users.
type Node = { x: number; y: number; edges: number[] };

export default function RoadMapCanvas({ seed = 1, className = "" }: { seed?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Seeded random so each page gets its own, stable map.
    let s = seed * 9301 + 49297;
    const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);

    let W = 0, H = 0, dpr = 1;
    let nodes: Node[] = [];
    let edges: { a: number; b: number; major: boolean }[] = [];
    let ring = { x: 0, y: 0, r: 0 };

    const build = () => {
      nodes = [];
      edges = [];
      const step = W < 700 ? 70 : 96;
      const cols = Math.ceil(W / step) + 2, rows = Math.ceil(H / step) + 2;
      const id = (c: number, r: number) => r * cols + c;
      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++)
          nodes.push({ x: (c - 0.5) * step + (rnd() - 0.5) * step * 0.45, y: (r - 0.5) * step + (rnd() - 0.5) * step * 0.45, edges: [] });
      const majorRow = 1 + Math.floor(rnd() * (rows - 2));
      const majorCol = 1 + Math.floor(rnd() * (cols - 2));
      const link = (a: number, b: number, major: boolean) => {
        const e = edges.push({ a, b, major }) - 1;
        nodes[a].edges.push(e);
        nodes[b].edges.push(e);
      };
      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++) {
          if (c + 1 < cols && (r === majorRow || rnd() < 0.78)) link(id(c, r), id(c + 1, r), r === majorRow);
          if (r + 1 < rows && (c === majorCol || rnd() < 0.78)) link(id(c, r), id(c, r + 1), c === majorCol);
          if (c + 1 < cols && r + 1 < rows && rnd() < 0.06) link(id(c, r), id(c + 1, r + 1), false);
        }
      ring = { x: W * (0.6 + rnd() * 0.25), y: H * (0.35 + rnd() * 0.3), r: Math.min(W, H) * (0.28 + rnd() * 0.1) };
    };

    type Car = { e: number; from: number; t: number; speed: number; color: string };
    let cars: Car[] = [];
    const colors = ["#ffb45a", "#fff1dc", "#ff5a36", "#ffb45a", "#fff1dc"];
    const spawn = (): Car => {
      const e = Math.floor(rnd() * edges.length);
      return { e, from: edges[e].a, t: rnd(), speed: 40 + rnd() * 60, color: colors[Math.floor(rnd() * colors.length)] };
    };

    // Pre-rendered glow sprites, one per colour.
    const sprites = new Map<string, HTMLCanvasElement>();
    for (const c of new Set(colors)) {
      const g = document.createElement("canvas");
      g.width = g.height = 32;
      const gx = g.getContext("2d")!;
      const grd = gx.createRadialGradient(16, 16, 0, 16, 16, 16);
      grd.addColorStop(0, c);
      grd.addColorStop(0.25, c + "aa");
      grd.addColorStop(1, c + "00");
      gx.fillStyle = grd;
      gx.fillRect(0, 0, 32, 32);
      sprites.set(c, g);
    }

    let mx = -999, my = -999;
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mx = e.clientX - r.left;
      my = e.clientY - r.top;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width;
      H = r.height;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      s = seed * 9301 + 49297;
      build();
      cars = Array.from({ length: Math.round((W * H) / 9000) }, spawn);
      draw(0);
    };

    const pos = (c: Car) => {
      const e = edges[c.e];
      const A = nodes[c.from], B = nodes[c.from === e.a ? e.b : e.a];
      return { x: A.x + (B.x - A.x) * c.t, y: A.y + (B.y - A.y) * c.t, dx: B.x - A.x, dy: B.y - A.y, to: c.from === e.a ? e.b : e.a };
    };

    const draw = (dt: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.lineCap = "round";
      // streets
      ctx.strokeStyle = "rgba(255,255,255,0.085)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const e of edges) if (!e.major) { ctx.moveTo(nodes[e.a].x, nodes[e.a].y); ctx.lineTo(nodes[e.b].x, nodes[e.b].y); }
      ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,0.2)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (const e of edges) if (e.major) { ctx.moveTo(nodes[e.a].x, nodes[e.a].y); ctx.lineTo(nodes[e.b].x, nodes[e.b].y); }
      ctx.stroke();
      // ring road
      ctx.strokeStyle = "rgba(255,180,90,0.28)";
      ctx.setLineDash([2, 6]);
      ctx.beginPath();
      ctx.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      // cursor: light up the streets nearby
      if (mx > -500) {
        const g = ctx.createRadialGradient(mx, my, 0, mx, my, 180);
        g.addColorStop(0, "rgba(255,122,92,0.10)");
        g.addColorStop(1, "rgba(255,122,92,0)");
        ctx.fillStyle = g;
        ctx.fillRect(mx - 180, my - 180, 360, 360);
      }
      // cars
      ctx.globalCompositeOperation = "lighter";
      for (const c of cars) {
        if (dt) {
          const p0 = pos(c);
          const len = Math.hypot(p0.dx, p0.dy) || 1;
          c.t += (c.speed * dt) / len;
          if (c.t >= 1) {
            const at = p0.to;
            const options = nodes[at].edges.filter((x) => x !== c.e);
            c.e = options.length ? options[Math.floor(rnd() * options.length)] : c.e;
            c.from = at;
            c.t = 0;
          }
        }
        const p = pos(c);
        const len = Math.hypot(p.dx, p.dy) || 1;
        const tail = 22;
        ctx.strokeStyle = c.color + "55";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - (p.dx / len) * tail, p.y - (p.dy / len) * tail);
        ctx.stroke();
        ctx.drawImage(sprites.get(c.color)!, p.x - 8, p.y - 8, 16, 16);
      }
      ctx.globalCompositeOperation = "source-over";
    };

    let raf = 0, last = 0, visible = true, running = false;
    const loop = () => {
      if (running || reduced) return;
      running = true;
      last = performance.now();
      const tick = (now: number) => {
        if (!visible || document.hidden) { running = false; return; }
        draw(Math.min(0.05, (now - last) / 1000));
        last = now;
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) loop(); });
    io.observe(canvas);
    const onVis = () => { if (!document.hidden) loop(); };
    document.addEventListener("visibilitychange", onVis);
    resize();
    loop();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [seed]);

  return <canvas ref={ref} aria-hidden className={className} />;
}
