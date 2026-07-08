import { IconGlyph } from "@/components/IconGlyph/IconGlyph";

export function FinalCTA() {
  return (
    <section className="section-shell pb-10 pt-16">
      <div className="final-card-shadow overflow-hidden rounded-[2.5rem] bg-card p-8 md:p-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2 className="max-w-3xl text-heading-1 font-semibold leading-tight">
              Start with one quiet ritual your skin can trust.
            </h2>
          </div>
          <a
            href="#top"
            className="cta-shadow-soft inline-flex items-center justify-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-bold text-primary-foreground transition hover:-translate-y-1"
          >
            Back to top <IconGlyph icon="solar:arrow-right-linear" size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
