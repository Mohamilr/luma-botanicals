import Image from "next/image";
import { ingredientImage } from "@/data/landing";
import { IconGlyph } from "@/components/IconGlyph/IconGlyph";

const ingredients = [
  "Aloe water",
  "Rosehip oil",
  "Oat extract",
  "Chamomile",
  "Squalane",
  "Vitamin E",
];

export function IngredientsSection() {
  return (
    <section
      id="ingredients"
      className="section-shell grid gap-10 py-16 lg:grid-cols-[0.95fr_1.05fr] lg:items-center"
    >
      <div className="image-card-shadow overflow-hidden rounded-[2rem] border border-border bg-card">
        <Image
          src={ingredientImage}
          alt="Organic skincare ingredients including aloe, chamomile, rosehip, and serum drops"
          width={900}
          height={900}
          className="aspect-square w-full object-cover"
        />
      </div>
      <div>
        <div className="mb-6 h-px w-24 bg-border" />
        <h2 className="text-heading-1 font-semibold leading-tight">
          Calm ingredients, chosen with restraint.
        </h2>
        <p className="mt-5 text-body-large leading-relaxed text-muted-foreground">
          Every formula starts with a simple question: will this help the skin
          feel safer, softer, and more comfortable tomorrow?
        </p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {ingredients.map((item) => (
            <div key={item} className="flex items-center gap-3 rounded-2xl bg-card/70 p-4">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <IconGlyph icon="solar:check-circle-bold" size={15} />
              </span>
              <span className="font-semibold">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
