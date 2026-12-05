"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Site-wide motion, kept subtle:
// - sections and [data-reveal] elements fade up as they enter the viewport
//   ([data-stagger] staggers its children)
// - cards get a soft spotlight that follows the cursor
// Content is fully visible without JavaScript and for reduced-motion users.
export default function ScrollEffects() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(
      document.querySelectorAll<HTMLElement>("main section > *:not([data-no-reveal]), [data-reveal]"),
    );
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    for (const el of els) {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.9) continue; // already on screen: leave it be
      el.classList.add("reveal");
      el.querySelectorAll<HTMLElement>(":scope [data-stagger] > *").forEach((c, i) => {
        c.style.setProperty("--d", `${Math.min(i, 8) * 70}ms`);
      });
      io.observe(el);
    }
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const card = (e.target as HTMLElement | null)?.closest?.<HTMLElement>(".clay-card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return null;
}
