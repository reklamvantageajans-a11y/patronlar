import React from "react";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

/**
 * Faithful crisp vector recreation of Patronlar Gündemi's official logo
 * ("PATRONLAR" bold white + "GÜNDEMİ" bold corporate blue #0078B8 inside a clean white pill).
 */
export function BrandLogo({ size = "md", className = "" }: BrandLogoProps) {
  const styles = {
    sm: {
      text: "text-[15px]",
      badge: "text-[14px] px-1.5 py-[2px] rounded-[3px]",
      gap: "gap-1.5",
    },
    md: {
      text: "text-[17px] sm:text-[18.5px]",
      badge: "text-[15.5px] sm:text-[17px] px-1.5 py-[2px] rounded-[4px]",
      gap: "gap-1.5",
    },
    lg: {
      text: "text-[23px]",
      badge: "text-[21px] px-2.5 py-[3px] rounded-[4px]",
      gap: "gap-2",
    },
  }[size];

  return (
    <span
      className={`inline-flex items-center select-none leading-none tracking-tight ${styles.gap} ${className}`}
      style={{ fontFamily: "var(--font-heading)" }}
      aria-label="Patronlar Gündemi"
    >
      <span className={`font-extrabold text-white tracking-[-0.02em] ${styles.text}`}>
        PATRONLAR
      </span>
      <span
        className={`font-black bg-white text-[#0078B8] tracking-[-0.02em] shadow-[0_1px_2px_rgba(0,0,0,0.18)] ${styles.badge}`}
      >
        GÜNDEMİ
      </span>
    </span>
  );
}
