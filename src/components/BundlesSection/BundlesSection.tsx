import { bundles } from "@/data/landing";
import { BundleCard } from "@/components/BundleCard/BundleCard";

export function BundlesSection() {
  return (
    <section id="bundles" className="section-shell py-20">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <h2 className="text-heading-1 font-semibold leading-tight">
            Choose your glow plan.
          </h2>
        </div>
        <p className="max-w-md text-body leading-relaxed text-muted-foreground">
          Fictional pricing and product packaging for portfolio demonstration.
          Built to show ecommerce landing page structure and conversion flow.
        </p>
      </div>
      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {bundles.map((bundle) => (
          <BundleCard key={bundle.name} {...bundle} />
        ))}
      </div>
    </section>
  );
}
