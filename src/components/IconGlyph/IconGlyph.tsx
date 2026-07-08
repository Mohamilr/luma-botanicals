"use client";

import { Icon } from "@iconify-icon/react";

type IconGlyphProps = {
  icon: string;
  size?: number;
  className?: string;
  ariaLabel?: string;
};

export function IconGlyph({
  icon,
  size = 18,
  className,
  ariaLabel,
}: IconGlyphProps) {
  return (
    <Icon
      icon={icon}
      width={size}
      height={size}
      className={className}
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : true}
    />
  );
}
