import { IconGlyph } from "@/components/IconGlyph/IconGlyph";

type BenefitCardProps = {
  icon: string;
  title: string;
  copy: string;
};

export function BenefitCard({ icon, title, copy }: BenefitCardProps) {
  return (
    <article className="soft-card rounded-[1.75rem] p-6 transition duration-300 hover:-translate-y-2">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <IconGlyph icon={icon} size={22} />
      </div>
      <h3 className="mt-6 text-xl font-bold">{title}</h3>
      <p className="mt-3 text-body leading-relaxed text-muted-foreground">{copy}</p>
    </article>
  );
}
