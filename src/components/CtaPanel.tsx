import Link from "next/link";
import { ArrowRight } from "lucide-react";

// Closing call to action: a dark panel with a low glow, same family as the page heroes.
export default function CtaPanel({
  title,
  text,
  label = "Book a free call",
  href = "/contact",
}: {
  title: React.ReactNode;
  text: React.ReactNode;
  label?: string;
  href?: string;
}) {
  return (
    <section className="px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-14 sm:py-20 w-full">
      <div className="relative max-w-[1200px] mx-auto rounded-[28px] overflow-hidden bg-[#0a0c11] dark:ring-1 dark:ring-white/10 text-white px-6 py-14 sm:px-14 sm:py-20 isolate grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8 items-end">
        <div aria-hidden className="absolute inset-0 dark-grid -z-10 [mask-image:radial-gradient(ellipse_at_left_bottom,#000_10%,transparent_70%)]" />
        <div aria-hidden className="glow-blob absolute -left-24 -bottom-48 w-[560px] h-[420px] rounded-full bg-[#ff5a36]/30 -z-10" />
        <div className="space-y-4 max-w-2xl">
          <h2 className="text-balance text-3xl sm:text-5xl font-semibold tracking-[-0.04em] leading-[1.05]">{title}</h2>
          <p className="text-base sm:text-lg text-white/65">{text}</p>
        </div>
        <Link href={href} className="clay-btn clay-btn-coral px-7 py-3.5 text-base justify-self-start md:justify-self-end">
          <span>{label}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
