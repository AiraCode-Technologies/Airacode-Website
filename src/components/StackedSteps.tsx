// Steps that stack on top of each other as you scroll: each card sticks a little
// lower than the one before, so the finished pile shows the whole process.
export default function StackedSteps({ steps }: { steps: { title: string; desc: string; detail?: string[] }[] }) {
  return (
    <ol className="relative space-y-6">
      {steps.map((s, i) => (
        <li
          key={s.title}
          className="sticky"
          style={{ top: `calc(6.5rem + ${i * 1.25}rem)` }}
        >
          <div className="clay-card bg-white dark:bg-[#161b22] p-6 sm:p-9 grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-5 sm:gap-8 shadow-[0_-12px_32px_-18px_rgba(30,37,48,0.25)]">
            <span className="font-mono text-4xl sm:text-5xl font-light text-[#cf3d1d] dark:text-[#ff7a5c] leading-none">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="space-y-3">
              <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1e2530] dark:text-[#f3f4f6]">{s.title}</h3>
              <p className="text-base text-[#4b5563] dark:text-[#9ca3af] leading-relaxed max-w-2xl">{s.desc}</p>
              {s.detail && (
                <ul className="flex flex-wrap gap-2 pt-1">
                  {s.detail.map((d) => (
                    <li key={d} className="text-xs px-2.5 py-1 rounded-md bg-[#1e2530]/[0.05] dark:bg-white/5 text-[#4b5563] dark:text-[#cbd5e1]">
                      {d}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
