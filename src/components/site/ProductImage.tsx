import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

type ProductImageProps = {
  src: string;
  alt: string;
  className?: string;
  /** Marks the first photo on the page so the browser fetches it first. */
  priority?: boolean;
};

/**
 * Every product photo on the site renders through this. It always loads
 * straight away, retries once with a fresh URL if the photo fails, and then
 * shows a plain placeholder instead of the browser's broken-image icon.
 */
export function ProductImage({ src, alt, className, priority = false }: ProductImageProps) {
  const [failures, setFailures] = useState(0);
  const ref = useRef<HTMLImageElement>(null);

  // A photo can fail before the page becomes interactive, in which case the
  // error event is never delivered; catch that case here.
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setFailures((n) => Math.max(n, 1));
    }
  }, []);

  if (failures >= 2) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          className,
          "flex items-center justify-center bg-oatmeal p-4 text-center font-serif text-sm italic text-muted-foreground",
        )}
      >
        Photo coming soon
      </div>
    );
  }

  return (
    <img
      ref={ref}
      key={failures}
      src={failures === 0 ? src : `${src}?retry=${failures}`}
      alt={alt}
      width={864}
      height={1152}
      loading="eager"
      decoding="async"
      fetchPriority={priority ? "high" : undefined}
      onError={() => setFailures((n) => n + 1)}
      className={className}
    />
  );
}
