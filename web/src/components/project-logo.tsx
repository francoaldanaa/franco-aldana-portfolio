"use client";

import { useTheme } from "next-themes";
import { useEffect, useState, type CSSProperties } from "react";

type LogoMode = "static" | "theme-tint" | "theme-pair" | "current-color";

type Props = {
  name: string;
  mode: LogoMode;
  /** Static logo, or dark-theme (light-colored) asset for theme-pair. */
  src: string;
  /** Light-theme (dark-colored) asset for theme-pair. */
  lightSrc?: string;
  className?: string;
  style?: CSSProperties;
};

export function ProjectLogo({
  name,
  mode,
  src,
  lightSrc,
  className,
  style,
}: Props) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isLight = mounted && resolvedTheme === "light";

  if (mode === "theme-pair") {
    const pairSrc = isLight ? (lightSrc ?? src) : src;
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={pairSrc} alt="" className={className} style={style} />
    );
  }

  if (mode === "current-color") {
    // Inline SVG via mask keeps edges crisp and follows ink color.
    return (
      <span
        role="img"
        aria-label={name}
        className={className}
        style={{
          ...style,
          display: "inline-block",
          backgroundColor: "var(--ink-primary)",
          WebkitMaskImage: `url(${src})`,
          maskImage: `url(${src})`,
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
          WebkitMaskSize: "contain",
          maskSize: "contain",
          WebkitMaskPosition: "left center",
          maskPosition: "left center",
        }}
      />
    );
  }

  if (mode === "theme-tint") {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt=""
        className={`${className ?? ""} logo-theme-tint`}
        style={style}
      />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={name} className={className} style={style} />
  );
}
