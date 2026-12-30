"use client";

import React, { useState } from "react";

interface NewsImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export function NewsImage({ src, alt, className = "", priority = false }: NewsImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#00588A] via-[#0078B8] to-[#0B2239] text-white/90 p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <span
          className="text-xs font-extrabold tracking-widest uppercase opacity-80"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          PATRONLAR GÜNDEMİ
        </span>
        <span className="mt-1.5 text-[11px] line-clamp-2 max-w-[220px] opacity-75">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
