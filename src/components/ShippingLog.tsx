import { sawariReleases, sawariReleaseCount, sawariFirstRelease, formatDate } from "@/data/shippingLog";

// Sawari's real release history as a scrollable rail: newest first.
export default function ShippingLog({ limit }: { limit?: number }) {
  const items = limit ? sawariReleases.slice(0, limit) : sawariReleases;
  return (
    <div className="space-y-6">
      <p className="text-base text-[#4b5563] dark:text-[#9ca3af] max-w-2xl">
        {sawariReleaseCount} releases of Sawari since {formatDate(sawariFirstRelease)}. Every one is live, with notes
        published for players.
      </p>
      <div className="relative -mx-4 sm:mx-0">
        <ol
          className="flex gap-3 overflow-x-auto snap-x snap-mandatory px-4 sm:px-0 pb-4 [scrollbar-width:thin]"
          aria-label="Sawari releases, newest first"
        >
          {items.map((r, i) => (
            <li
              key={r.version}
              className="snap-start shrink-0 w-[250px] sm:w-[280px] clay-card p-5 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm font-semibold text-[#cf3d1d] dark:text-[#ff7a5c]">v{r.version}</span>
                <time dateTime={r.date} className="font-mono text-xs text-[#6b7280] dark:text-[#9ca3af]">
                  {formatDate(r.date)}
                </time>
              </div>
              <p className="text-sm text-[#1e2530] dark:text-[#e5e7eb] leading-relaxed">{r.summary}</p>
              {i === 0 && (
                <span className="mt-auto inline-flex items-center gap-1.5 text-xs font-medium text-[#059669]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#059669]" /> Latest
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
