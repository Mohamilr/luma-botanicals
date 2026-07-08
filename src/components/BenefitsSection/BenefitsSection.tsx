import { benefits } from "@/data/landing";
import { BenefitCard } from "@/components/BenefitCard/BenefitCard";

export function BenefitsSection() {
  return (
    <section id="benefits" className="section-shell py-24">
      <div className="flex flex-col items-center justify-center">
        <h2 className="text-heading-1 font-semibold leading-tight">
          A softer approach to visible glow.
        </h2>
        <p className="mt-5 max-w-2xl text-body text-center leading-relaxed text-muted-foreground">
          Luma is designed for people who want healthy-looking skin without a
          complicated shelf full of aggressive products.
        </p>
      </div>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {benefits.map((benefit) => (
          <BenefitCard key={benefit.title} {...benefit} />
        ))}
      </div>
    </section>
  );
}
