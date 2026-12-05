import ToolLogo from "./ToolLogo";
import { sawariReleaseCount } from "@/data/shippingLog";

// How we build: AI coding agents do the typing from a written spec; engineers review,
// test and ship. Said plainly, because it's why we're fast and why quotes stay low.
const steps = [
  { title: "Your requirements, written down", desc: "Every screen, rule and edge case goes into a short spec you approve. It's what the AI builds from." },
  { title: "AI agents build from the spec", desc: "Claude Code, Codex, Cursor and OpenCode write the first draft of each feature in hours, not days." },
  { title: "Engineers review and test everything", desc: "We read every change, test on real phones and computers, and fix what the AI gets wrong." },
  { title: "You check it every week", desc: "A working demo every week, so what ships is what you asked for." },
];

export default function AiBuildPanel() {
  return (
    <div className="relative rounded-[28px] overflow-hidden bg-[#0a0c11] dark:ring-1 dark:ring-white/10 text-white isolate p-7 sm:p-12">
      <div aria-hidden className="absolute inset-0 dark-grid -z-10 [mask-image:radial-gradient(ellipse_at_top_right,#000_10%,transparent_70%)]" />
      <div aria-hidden className="glow-blob absolute -right-32 -top-40 w-[520px] h-[420px] rounded-full bg-[#ff5a36]/20 -z-10" />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-5">
          <h2 className="text-balance text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.08]">
            Built with AI, checked by engineers
          </h2>
          <p className="text-base text-white/70 leading-relaxed">
            We build every project with AI coding agents, guided by a written spec of what you asked for. The AI does
            the typing; we do the thinking, reviewing and testing. That&apos;s how a small studio delivers in weeks
            instead of months, at a lower fixed price.
          </p>
          <div className="flex items-center gap-4 text-white/80">
            {["Claude", "Codex", "Cursor", "OpenCode", "21st.dev"].map((t) => (
              <span key={t} title={t} className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                <ToolLogo name={t} className="w-5 h-5" onDark />
              </span>
            ))}
          </div>
          <p className="text-sm text-white/50">
            Sawari was built this way: {sawariReleaseCount} releases in its first three weeks.
          </p>
        </div>
        <ol className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {steps.map((s, i) => (
            <li key={s.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <span className="font-mono text-sm text-[#ff9a5a]">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 text-base font-semibold">{s.title}</h3>
              <p className="mt-1.5 text-sm text-white/60 leading-relaxed">{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
