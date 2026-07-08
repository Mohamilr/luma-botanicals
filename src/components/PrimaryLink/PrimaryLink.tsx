import type { ReactNode } from "react";
import { IconGlyph } from "@/components/IconGlyph/IconGlyph";

type PrimaryLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

export function PrimaryLink({
  href,
  children,
  variant = "primary",
  className = "",
}: PrimaryLinkProps) {
  const styles =
    variant === "primary"
      ? "bg-primary text-primary-foreground cta-shadow hover-primary"
      : "border border-border bg-card/70 text-foreground backdrop-blur hover:border-primary/35";

  return (
    <a
      href={href}
      className={`group inline-flex items-center justify-center gap-3 rounded-full px-7 py-4 text-sm font-bold transition hover:-translate-y-1 ${styles} ${className}`}
    >
      {children}
      {variant === "primary" && (
        <IconGlyph
          icon="solar:arrow-right-linear"
          size={18}
          className="transition group-hover:translate-x-1"
        />
      )}
    </a>
  );
}
