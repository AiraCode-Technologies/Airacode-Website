"use client";

import { useEffect, useRef } from "react";

// One lightweight 2D canvas, several scenes, so each page's hero has its own motion.
// All scenes share the same loop: paused off-screen and in hidden tabs, still for
// reduced-motion users, and lit up a little around the cursor.
export type HeroVariant = "constellation" | "contours" | "skyline" | "radar" | "ripple";

type Ctx = { ctx: CanvasRenderingContext2D; W: number; H: number; t: number; mx: number; my: number };
type Scene = { init: (W: number, H: number) => void; draw: (c: Ctx) => void };

const CORAL = "255,106,61";
const AMBER = "255,180,90";

// ---------- Services: a slowly turning globe of connected points ----------
function constellation(): Scene {
  let pts: { x: number; y: number; z: number }[] = [];
  return {
    init() {
      pts = [];
      const n = 260;
      for (let i = 0; i < n; i++) {
        // Fibonacci sphere
        const y = 1 - (i / (n - 1)) * 2;
        const r = Math.sqrt(1 - y * y);
        const th = i * 2.399963;
        pts.push({ x: Math.cos(th) * r, y, z: Math.sin(th) * r });
      }
    },
    draw({ ctx, W, H, t, mx, my }) {
      const R = Math.min(W, H) * 0.42;
      const cx = W * 0.72, cy = H * 0.52;
      const a = t * 0.12 + (mx > 0 ? (mx / W - 0.5) * 0.6 : 0);
      const b = 0.35 + (my > 0 ? (my / H - 0.5) * 0.3 : 0);
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      const proj = pts.map((p) => {
        const x = p.x * ca - p.z * sa;
        const z1 = p.x * sa + p.z * ca;
        const y = p.y * cb - z1 * sb;
        const z = p.y * sb + z1 * cb;
        return { x: cx + x * R, y: cy + y * R, z };
      });
      ctx.lineWidth = 1;
      for (let i = 0; i < proj.length; i++) {
        const p = proj[i];
        if (p.z < -0.2) continue;
        for (let j = i + 1; j < proj.length; j++) {
          const q = proj[j];
          if (q.z < -0.2) continue;
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < R * 0.2) {
            ctx.strokeStyle = `rgba(255,255,255,${0.12 * (1 - d / (R * 0.2)) * (0.4 + (p.z + q.z) / 3)})`;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      }
      for (const p of proj) {
        const k = (p.z + 1) / 2;
        ctx.fillStyle = p.z > 0.6 ? `rgba(${CORAL},${0.5 + k * 0.5})` : `rgba(255,255,255,${0.15 + k * 0.5})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 0.8 + k * 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
      // orbit ring
      ctx.strokeStyle = `rgba(${AMBER},0.25)`;
      ctx.beginPath();
      ctx.ellipse(cx, cy, R * 1.35, R * 0.32, -0.25, 0, Math.PI * 2);
      ctx.stroke();
      const o = t * 0.5;
      ctx.fillStyle = `rgba(${AMBER},1)`;
      const ox = cx + Math.cos(o) * R * 1.35 * Math.cos(-0.25) - Math.sin(o) * R * 0.32 * Math.sin(-0.25);
      const oy = cy + Math.cos(o) * R * 1.35 * Math.sin(-0.25) + Math.sin(o) * R * 0.32 * Math.cos(-0.25);
      ctx.beginPath();
      ctx.arc(ox, oy, 3, 0, Math.PI * 2);
      ctx.fill();
    },
  };
}

// ---------- How we work: flowing contour lines, like a terrain map ----------
function contours(): Scene {
  return {
    init() {},
    draw({ ctx, W, H, t, mx, my }) {
      const lines = 26;
      for (let i = 0; i < lines; i++) {
        const base = (i / lines) * H * 1.3 - H * 0.15;
        const hot = i % 6 === 3;
        ctx.strokeStyle = hot ? `rgba(${CORAL},0.55)` : `rgba(255,255,255,${0.06 + (i / lines) * 0.08})`;
        ctx.lineWidth = hot ? 1.5 : 1;
        ctx.beginPath();
        for (let x = 0; x <= W; x += 8) {
          let y =
            base +
            Math.sin(x * 0.006 + t * 0.4 + i * 0.35) * 22 +
            Math.sin(x * 0.013 - t * 0.25 + i * 0.6) * 12;
          if (mx > 0) {
            const d = Math.hypot(x - mx, y - my);
            y += Math.max(0, 1 - d / 220) * 26 * Math.sign(y - my || 1);
          }
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    },
  };
}

// ---------- About: a city skyline at night, windows switching on and off ----------
function skyline(): Scene {
  let bld: { x: number; w: number; h: number; layer: number; seed: number }[] = [];
  return {
    init(W, H) {
      bld = [];
      for (let layer = 0; layer < 3; layer++) {
        let x = -20;
        while (x < W + 20) {
          const w = 30 + Math.random() * (layer === 2 ? 70 : 50);
          const h = H * (0.15 + Math.random() * (0.25 + layer * 0.15));
          bld.push({ x, w, h, layer, seed: Math.random() * 1000 });
          x += w + 4 + Math.random() * 10;
        }
      }
    },
    draw({ ctx, W, H, t, mx }) {
      const g = ctx.createLinearGradient(0, H * 0.4, 0, H);
      g.addColorStop(0, "rgba(255,106,61,0)");
      g.addColorStop(1, "rgba(255,106,61,0.18)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      const par = mx > 0 ? (mx / W - 0.5) : 0;
      for (const b of bld) {
        const shift = par * (b.layer + 1) * -12 + t * (b.layer + 1) * -2;
        const x = ((b.x + shift) % (W + 140) + W + 140) % (W + 140) - 70;
        const top = H - b.h;
        const shade = [16, 22, 30][b.layer];
        ctx.fillStyle = `rgb(${shade},${shade + 3},${shade + 10})`;
        ctx.fillRect(x, top, b.w, b.h);
        ctx.fillStyle = "rgba(255,255,255,0.06)";
        ctx.fillRect(x, top, b.w, 1);
        if (b.layer < 1) continue;
        for (let wy = top + 10; wy < H - 10; wy += 12)
          for (let wx = x + 6; wx < x + b.w - 6; wx += 10) {
            const k = Math.sin(b.seed + wx * 12.9 + wy * 78.2) * 43758.5;
            const r = k - Math.floor(k);
            const flick = Math.sin(t * 0.5 + r * 50) > 0.92 ? 0 : 1;
            if (r > 0.72 && flick) {
              ctx.fillStyle = r > 0.95 ? `rgba(${CORAL},0.9)` : `rgba(${AMBER},${0.35 + b.layer * 0.25})`;
              ctx.fillRect(wx, wy, 4, 5);
            }
          }
      }
    },
  };
}

// ---------- Contact: radar pulses reaching out from a point ----------
function radar(): Scene {
  let blips: { a: number; r: number; born: number }[] = [];
  return {
    init(W, H) {
      blips = Array.from({ length: 14 }, () => ({ a: Math.random() * Math.PI * 2, r: Math.random() * Math.min(W, H) * 0.45 + 40, born: -99 }));
    },
    draw({ ctx, W, H, t }) {
      const cx = W * 0.75, cy = H * 0.55;
      const R = Math.max(W, H) * 0.6;
      ctx.strokeStyle = "rgba(255,255,255,0.07)";
      ctx.lineWidth = 1;
      for (let r = 60; r < R; r += 60) {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(cx - R, cy); ctx.lineTo(cx + R, cy);
      ctx.moveTo(cx, cy - R); ctx.lineTo(cx, cy + R);
      ctx.stroke();
      // expanding pulses
      for (let k = 0; k < 3; k++) {
        const p = ((t * 0.25 + k / 3) % 1);
        ctx.strokeStyle = `rgba(${CORAL},${0.5 * (1 - p)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, p * R * 0.8, 0, Math.PI * 2);
        ctx.stroke();
      }
      // sweep
      const sa = t * 0.9;
      const grd = ctx.createConicGradient ? ctx.createConicGradient(sa - 0.6, cx, cy) : null;
      if (grd) {
        grd.addColorStop(0, `rgba(${AMBER},0)`);
        grd.addColorStop(0.09, `rgba(${AMBER},0.16)`);
        grd.addColorStop(0.1, `rgba(${AMBER},0)`);
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.arc(cx, cy, R * 0.8, 0, Math.PI * 2);
        ctx.fill();
      }
      for (const b of blips) {
        let diff = (sa % (Math.PI * 2)) - b.a;
        diff = ((diff % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
        if (diff < 0.05) b.born = t;
        const age = t - b.born;
        if (age < 3) {
          ctx.fillStyle = `rgba(${AMBER},${1 - age / 3})`;
          ctx.beginPath();
          ctx.arc(cx + Math.cos(b.a) * b.r, cy + Math.sin(b.a) * b.r, 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.fillStyle = `rgba(${CORAL},1)`;
      ctx.beginPath();
      ctx.arc(cx, cy, 5, 0, Math.PI * 2);
      ctx.fill();
    },
  };
}

// ---------- Blogs: a dot field with waves running through it ----------
function ripple(): Scene {
  return {
    init() {},
    draw({ ctx, W, H, t, mx, my }) {
      const gap = 22;
      const sources = [
        { x: W * 0.78, y: H * 0.35 },
        { x: W * 0.55, y: H * 0.9 },
        ...(mx > 0 ? [{ x: mx, y: my }] : []),
      ];
      for (let y = gap / 2; y < H; y += gap)
        for (let x = gap / 2; x < W; x += gap) {
          let v = 0;
          for (const s of sources) {
            const d = Math.hypot(x - s.x, y - s.y);
            v += Math.sin(d * 0.045 - t * 2.2) * Math.max(0, 1 - d / 700);
          }
          const k = Math.max(0, v);
          ctx.fillStyle = k > 0.9 ? `rgba(${CORAL},${Math.min(1, k * 0.7)})` : `rgba(255,255,255,${0.06 + k * 0.25})`;
          const r = 1 + k * 1.6;
          ctx.fillRect(x - r / 2, y - r / 2, r, r);
        }
    },
  };
}

const SCENES: Record<HeroVariant, () => Scene> = { constellation, contours, skyline, radar, ripple };

export default function HeroCanvas({ variant, className = "" }: { variant: HeroVariant; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const scene = SCENES[variant]();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, dpr = 1, t = 0, mx = -1, my = -1;

    const frame = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      scene.draw({ ctx, W, H, t, mx, my });
    };
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width;
      H = r.height;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      scene.init(W, H);
      frame();
    };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const inside = e.clientY >= r.top && e.clientY <= r.bottom;
      mx = inside ? e.clientX - r.left : -1;
      my = inside ? e.clientY - r.top : -1;
    };

    let raf = 0, last = 0, visible = true, running = false;
    const loop = () => {
      if (running || reduced) return;
      running = true;
      last = performance.now();
      const tick = (now: number) => {
        if (!visible || document.hidden) { running = false; return; }
        t += Math.min(0.05, (now - last) / 1000);
        last = now;
        frame();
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
    window.addEventListener("pointermove", onMove, { passive: true });
    resize();
    t = 4;
    frame();
    loop();
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onMove);
    };
  }, [variant]);

  return <canvas ref={ref} aria-hidden className={className} />;
}
