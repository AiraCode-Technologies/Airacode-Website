"use client";

import { useEffect, useRef, useState } from "react";

// A process that lights up step by step as you scroll: the line fills down,
// and each step switches on when the line reaches it.
export default function ScrollTimeline({ steps }: { steps: { title: string; desc: string }[] }) {
  const listRef = useRef<HTMLOListElement>(null);
  const [fill, setFill] = useState(0);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const update = () => {
      raf = 0;
      if (reduced) {
        setFill(1);
        setActive(steps.length - 1);
        return;
      }
      const r = list.getBoundingClientRect();
      const mark = window.innerHeight * 0.6; // the "reading line"
      setFill(Math.max(0, Math.min(1, (mark - r.top) / r.height)));
      const items = Array.from(list.querySelectorAll<HTMLElement>(":scope > li"));
      let a = -1;
      items.forEach((el, i) => {
        if (el.getBoundingClientRect().top + 28 < mark) a = i;
      });
      setActive(a);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    raf = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [steps.length]);

  return (
    <ol ref={listRef} className="relative space-y-4">
      {/* track + fill */}
      <span aria-hidden className="absolute left-[27px] top-7 bottom-7 w-px bg-[#1e2530]/10 dark:bg-white/10" />
      <span
        aria-hidden
        className="absolute left-[27px] top-7 w-px bg-gradient-to-b from-[#ff9a5a] to-[#cf3d1d] shadow-[0_0_12px_rgba(255,106,61,0.8)] origin-top"
        style={{ height: `calc((100% - 3.5rem) * ${fill})` }}
      />
      {steps.map((s, i) => {
        const on = i <= active;
        return (
          <li key={s.title} className="relative flex gap-5">
            <span
              className={`relative z-10 w-14 h-14 shrink-0 rounded-2xl border flex items-center justify-center font-mono text-sm transition-all duration-500 ${
                on
                  ? "bg-[#cf3d1d] border-[#cf3d1d] text-white shadow-[0_0_0_6px_rgba(207,61,29,0.15),0_0_24px_rgba(255,106,61,0.45)]"
                  : "bg-[var(--clay-bg)] border-[#1e2530]/10 dark:border-white/10 text-[#9ca3af]"
              }`}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <div
              className={`flex-1 rounded-2xl border p-6 transition-all duration-500 ${
                on
                  ? "bg-white dark:bg-[#161b22] border-[#cf3d1d]/40 dark:border-[#ff7a5c]/30 opacity-100 translate-x-0"
                  : "bg-white/60 dark:bg-[#161b22]/50 border-[#1e2530]/10 dark:border-white/10 opacity-45 translate-x-2"
              }`}
            >
              <h3 className="text-lg font-semibold text-[#1e2530] dark:text-[#f3f4f6]">{s.title}</h3>
              <p className="mt-1.5 text-sm text-[#4b5563] dark:text-[#9ca3af] leading-relaxed">{s.desc}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
