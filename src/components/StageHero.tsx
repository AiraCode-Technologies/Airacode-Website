import RoadMapCanvas from "./RoadMapCanvas";
import HeroCanvas, { type HeroVariant } from "./HeroCanvas";

// The dark "stage" every inner page opens on, each page with its own animation behind
// the title. Same family as the home page's 3D street, lighter to load.
export default function StageHero({
  title,
  intro,
  seed = 1,
  variant = "roads",
  meta,
  children,
}: {
  title: React.ReactNode;
  intro?: React.ReactNode;
  seed?: number;
  /** The hero's animation. "roads" is the living road map used for products. */
  variant?: HeroVariant | "roads";
  meta?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="px-3 sm:px-6 pt-4 w-full">
      <div
        data-no-reveal
        className="relative mx-auto max-w-[1400px] rounded-[28px] overflow-hidden bg-[#0a0c11] dark:ring-1 dark:ring-white/10 text-white isolate"
      >
        {variant === "roads" ? (
          <RoadMapCanvas seed={seed} className="absolute inset-0 w-full h-full -z-10" />
        ) : (
          <HeroCanvas variant={variant} className="absolute inset-0 w-full h-full -z-10" />
        )}
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0a0c11] via-[#0a0c11]/70 to-transparent" />
        <div aria-hidden className="glow-blob absolute -top-48 -left-40 w-[520px] h-[520px] rounded-full bg-[#ff5a36]/20 -z-10" />

        <div className="relative px-6 sm:px-10 lg:px-14 pt-16 pb-12 sm:pt-24 sm:pb-16 lg:pt-28 lg:pb-20">
          <div className="max-w-3xl space-y-6">
            <h1 className="text-balance text-[2.5rem] leading-[1.03] sm:text-6xl lg:text-[4.25rem] font-semibold tracking-[-0.04em]">
              {title}
            </h1>
            {intro && <div className="text-base sm:text-lg text-white/70 leading-relaxed max-w-2xl">{intro}</div>}
            {children}
          </div>
          {meta && <div className="mt-12 text-xs font-mono text-white/45">{meta}</div>}
        </div>
      </div>
    </section>
  );
}
