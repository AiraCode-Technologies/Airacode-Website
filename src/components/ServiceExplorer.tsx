"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Globe, Sparkles, Bot, Cpu, Check, ArrowRight } from "lucide-react";
import { servicesData } from "@/data/servicesData";
import ToolLogo from "./ToolLogo";

const icons: Record<string, React.ElementType> = { Globe, Sparkles, Bot, Cpu };

// Pick a service on the left; everything it includes shows on the right.
// Deep links like /services#interactive-3d open the matching service.
export default function ServiceExplorer() {
  const [active, setActive] = useState(0);
  const [sub, setSub] = useState(0); // progress through the active service, 0..1
  const [pinned, setPinned] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const N = servicesData.length;

  // On wide screens the section is pinned and scrolling steps through the services.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sync = () => setPinned(mq.matches && !reduced);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!pinned) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = wrapRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = Math.max(0, Math.min(0.9999, -r.top / Math.max(1, total)));
      setActive(Math.floor(p * N));
      setSub((p * N) % 1);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [pinned, N]);

  const go = (i: number, smooth = true) => {
    const el = wrapRef.current;
    if (pinned && el) {
      const top = el.getBoundingClientRect().top + window.scrollY;
      const total = el.offsetHeight - window.innerHeight;
      window.scrollTo({ top: top + ((i + 0.05) / N) * total, behavior: smooth ? "smooth" : "auto" });
    } else {
      setActive(i);
    }
  };

  // Deep links like /services#interactive-3d open the matching service.
  useEffect(() => {
    const fromHash = () => {
      const i = servicesData.findIndex((x) => `#${x.id}` === window.location.hash);
      if (i >= 0) go(i, false);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pinned]);

  const s = servicesData[active];
  const Icon = icons[s.iconName] ?? Bot;

  return (
    <div ref={wrapRef} style={pinned ? { height: `${N * 70 + 30}vh` } : undefined}>
    <div className={`grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 ${pinned ? "sticky top-24" : ""}`}>
      <div role="tablist" aria-label="Services" className="lg:col-span-4 flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible -mx-4 px-4 lg:mx-0 lg:px-0 pb-1">
        {servicesData.map((x, i) => {
          const XIcon = icons[x.iconName] ?? Bot;
          const on = i === active;
          return (
            <button
              key={x.id}
              role="tab"
              aria-selected={on}
              aria-controls="service-panel"
              onClick={() => {
                go(i);
                history.replaceState(null, "", `#${x.id}`);
              }}
              className={`relative overflow-hidden shrink-0 lg:w-full text-left rounded-2xl border px-4 py-4 lg:px-5 lg:py-5 transition-colors duration-300 cursor-pointer flex items-center gap-4 ${
                on
                  ? "bg-[#0a0c11] text-white border-transparent dark:ring-1 dark:ring-white/15"
                  : "bg-white dark:bg-[#161b22] border-[#1e2530]/10 dark:border-white/10 text-[#1e2530] dark:text-[#e5e7eb] hover:border-[#1e2530]/25 dark:hover:border-white/25"
              }`}
            >
              <span
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  on ? "bg-[#cf3d1d] text-white" : "bg-[#cf3d1d]/10 text-[#cf3d1d] dark:text-[#ff7a5c]"
                }`}
              >
                <XIcon className="w-5 h-5" />
              </span>
              {on && pinned && (
                <span aria-hidden className="absolute left-0 bottom-0 h-0.5 bg-gradient-to-r from-[#ff9a5a] to-[#cf3d1d]" style={{ width: `${sub * 100}%` }} />
              )}
              <span className="flex flex-col">
                <span className="font-semibold whitespace-nowrap">{x.title}</span>
                <span className={`hidden lg:block text-sm mt-0.5 ${on ? "text-white/60" : "text-[#6b7280] dark:text-[#9ca3af]"}`}>
                  {x.tagline}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div
        id="service-panel"
        role="tabpanel"
        key={s.id}
        className="lg:col-span-8 clay-card p-6 sm:p-10 animate-[panel-in_0.45s_cubic-bezier(0.22,1,0.36,1)]"
      >
        <div className="flex items-start gap-4">
          <span className="w-12 h-12 rounded-2xl bg-[#cf3d1d]/10 text-[#cf3d1d] dark:text-[#ff7a5c] flex items-center justify-center shrink-0">
            <Icon className="w-6 h-6" />
          </span>
          <div className="space-y-2">
            <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1e2530] dark:text-[#f3f4f6]">{s.title}</h3>
            <p className="text-base text-[#4b5563] dark:text-[#9ca3af] leading-relaxed max-w-2xl">{s.description}</p>
          </div>
        </div>

        <dl className="mt-8 grid grid-cols-3 border-y border-[#1e2530]/10 dark:border-white/10 divide-x divide-[#1e2530]/10 dark:divide-white/10">
          {s.metrics.map((m) => (
            <div key={m.label} className="py-4 px-3 first:pl-0 flex flex-col-reverse">
              <dt className="text-xs text-[#6b7280] dark:text-[#9ca3af] mt-1">{m.label}</dt>
              <dd className="text-base sm:text-lg font-semibold text-[#1e2530] dark:text-[#f3f4f6]">{m.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h4 className="text-sm font-semibold text-[#1e2530] dark:text-[#f3f4f6] mb-3">What you get</h4>
            <ul className="space-y-2.5">
              {s.deliverables.map((d) => (
                <li key={d} className="flex gap-2.5 text-sm text-[#4b5563] dark:text-[#cbd5e1] leading-relaxed">
                  <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-6">
            <div>
              <h4 className="text-sm font-semibold text-[#1e2530] dark:text-[#f3f4f6] mb-3">Good for</h4>
              <ul className="space-y-2">
                {s.useCases.map((u) => (
                  <li key={u} className="text-sm text-[#4b5563] dark:text-[#cbd5e1]">{u}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[#1e2530] dark:text-[#f3f4f6] mb-3">Built with</h4>
              <ul className="flex flex-wrap gap-1.5">
                {s.techStack.map((t) => (
                  <li key={t} className="inline-flex items-center gap-1.5 text-xs px-2 py-1 rounded-md border border-[#1e2530]/10 dark:border-white/10 text-[#4b5563] dark:text-[#cbd5e1]">
                    <ToolLogo name={t} className="w-3.5 h-3.5" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row gap-3">
          <Link href={`/contact?service=${s.id}`} className="clay-btn clay-btn-coral px-6 py-3 text-sm">
            <span>Get a quote for this</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          {s.id === "interactive-3d" && (
            <Link href="/products/sawari" className="clay-btn clay-btn-white px-6 py-3 text-sm">
              <span>See Sawari</span>
            </Link>
          )}
        </div>
      </div>
    </div>
    </div>
  );
}
