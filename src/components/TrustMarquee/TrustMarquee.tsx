const trustItems = [
  "Dermatologist reviewed",
  "Organic botanicals",
  "No synthetic fragrance",
  "Refill-friendly packaging",
];

export function TrustMarquee() {
  return (
    <section className="border-y border-border bg-card/50 py-5">
      <div className="section-shell grid grid-cols-2 gap-3 text-center text-[0.72rem] font-semibold uppercase leading-snug tracking-[0.18em] text-muted-foreground md:hidden">
        {trustItems.map((item) => (
          <span key={item} className="rounded-2xl border border-border bg-card/55 px-3 py-4">
            {item}
          </span>
        ))}
      </div>

      <div className="hidden overflow-hidden md:block">
        <div className="marquee flex w-max text-sm font-semibold uppercase tracking-[0.22em] text-muted-foreground">
          {[...Array(2)].map((_, group) => (
            <div key={group} className="flex shrink-0 items-center gap-16 pr-16">
              {trustItems.map((item) => (
                <span key={`${group}-${item}`} className="whitespace-nowrap">
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
