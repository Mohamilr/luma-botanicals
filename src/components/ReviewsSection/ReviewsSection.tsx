import { reviews } from "@/data/landing";
import { IconGlyph } from "@/components/IconGlyph/IconGlyph";

export function ReviewsSection() {
  return (
    <section className="section-shell py-20">
      <div className="grid gap-5 md:grid-cols-3">
        {reviews.map((review) => (
          <article key={review.name} className="soft-card rounded-[1.75rem] p-6">
            <div className="flex gap-1 text-secondary">
              {[...Array(5)].map((_, index) => (
                <IconGlyph key={index} icon="solar:star-bold" size={17} />
              ))}
            </div>
            <p className="mt-5 text-lg leading-relaxed">“{review.quote}”</p>
            <p className="mt-5 text-sm font-bold text-muted-foreground">{review.name}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
