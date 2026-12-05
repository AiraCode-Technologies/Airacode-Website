// What a written plan and quote from us looks like, as a sample document.
// Illustrative only: the sections are real, the project is an example.
export default function QuotePreview() {
  const rows = [
    ["Scope", "Booking site for a physiotherapy clinic: home, services, team, online booking request form"],
    ["Not included", "Payments, patient records, a mobile app"],
    ["Timeline", "Weekly demos; launch when you approve the final demo"],
    ["Price", "One fixed price, split into two payments"],
    ["You will own", "Domain, Vercel hosting, GitHub repository, Resend email"],
  ];
  return (
    <figure>
      <div className="relative">
      <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl bg-[#cf3d1d]/15" />
      <div className="relative rounded-2xl bg-white dark:bg-[#161b22] ring-1 ring-[#1e2530]/10 dark:ring-white/10 p-6 sm:p-8 shadow-[0_24px_60px_-30px_rgba(30,37,48,0.35)]">
        <div className="flex items-center justify-between pb-5 border-b border-dashed border-[#1e2530]/15 dark:border-white/15">
          <div>
            <p className="text-sm font-semibold text-[#1e2530] dark:text-[#f3f4f6]">Plan & fixed quote</p>
            <p className="font-mono text-xs text-[#6b7280] dark:text-[#9ca3af] mt-0.5">Sample for an example project</p>
          </div>
          <span className="font-mono text-xs px-2 py-1 rounded-md bg-[#059669]/10 text-[#059669]">Ready to sign</span>
        </div>
        <dl className="divide-y divide-[#1e2530]/10 dark:divide-white/10">
          {rows.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-4 py-3.5">
              <dt className="text-xs font-semibold text-[#6b7280] dark:text-[#9ca3af] pt-0.5">{k}</dt>
              <dd className="text-sm text-[#1e2530] dark:text-[#e5e7eb] leading-relaxed">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      </div>
      <figcaption className="mt-5 text-sm text-[#6b7280] dark:text-[#9ca3af]">An example of the plan you get after the first call.</figcaption>
    </figure>
  );
}
