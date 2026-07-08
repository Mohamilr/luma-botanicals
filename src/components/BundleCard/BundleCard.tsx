import { IconGlyph } from "@/components/IconGlyph/IconGlyph";

type BundleCardProps = {
  name: string;
  price: string;
  detail: string;
  features: string[];
  highlighted?: boolean;
};

export function BundleCard({
  name,
  price,
  detail,
  features,
  highlighted = false,
}: BundleCardProps) {
  return (
    <article
      className={`rounded-[1.75rem] border p-6 transition duration-300 hover:-translate-y-2 ${highlighted
        ? "highlight-card-shadow border-primary bg-primary text-primary-foreground"
        : "border-border bg-card"
        }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-2xl font-bold">{name}</h3>
          <p
            className={`mt-2 text-sm ${highlighted ? "text-on-primary-subtle" : "text-muted-foreground"
              }`}
          >
            {detail}
          </p>
        </div>
        {highlighted && (
          <span className="rounded-full bg-white/16 px-3 py-1 text-xs font-bold text-primary-foreground">
            Best value
          </span>
        )}
      </div>
      <p className="mt-7 text-5xl font-semibold">{price}</p>
      <ul className="mt-7 grid gap-3">
        {features.map((feature) => (
          <li key={feature} className="flex items-center gap-3 text-sm font-medium">
            <IconGlyph icon="solar:check-circle-bold" size={17} />
            {feature}
          </li>
        ))}
      </ul>
      <a
        href="#"
        className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-4 text-sm font-bold transition hover:-translate-y-1 ${highlighted
          ? "bg-primary-foreground text-primary!"
          : "bg-primary text-primary-foreground"
          }`}
      >
        Add to routine <IconGlyph icon="solar:arrow-right-linear" size={17} />
      </a>
    </article>
  );
}
