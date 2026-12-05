"use client";

import { useState } from "react";
import { cn } from "@/lib/format";

export function Photo({
  src,
  alt,
  className,
  priority = false,
}: {
  src?: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return <div className={cn("bg-gold-soft", className)} role="img" aria-label={alt} />;
  }
  return (
    // User-supplied catalog photos can come from any host, so a plain image is the right fit.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className={className}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
