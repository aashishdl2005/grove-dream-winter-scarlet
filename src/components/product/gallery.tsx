import { useState } from "react";
import type { ProductImage, ProductVideo } from "@/lib/data/types";
import { cn } from "@/lib/utils";

export function Gallery({
  images,
  videos,
  name,
}: {
  images: ProductImage[];
  videos: ProductVideo[];
  name: string;
}) {
  const items = [
    ...images.map((i) => ({ type: "image" as const, url: i.url, alt: i.alt || name })),
    ...videos.map((v) => ({ type: "video" as const, url: v.url, poster: v.poster_url, alt: name })),
  ];
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);
  const current = items[active] ?? items[0];

  if (!current) {
    return <div className="aspect-square rounded-xl bg-surface" />;
  }

  return (
    <div>
      <button
        type="button"
        className="relative aspect-square w-full overflow-hidden rounded-xl bg-obsidian"
        onClick={() => current.type === "image" && setZoom(true)}
        aria-label={current.type === "image" ? "Zoom image" : "Play video"}
      >
        {current.type === "image" ? (
          <img src={current.url} alt={current.alt} className="h-full w-full object-cover" />
        ) : (
          <video
            src={current.url}
            poster={current.poster || undefined}
            controls
            playsInline
            className="h-full w-full object-cover"
          />
        )}
      </button>
      {items.length > 1 ? (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {items.map((item, i) => (
            <button
              key={`${item.url}-${i}`}
              type="button"
              onClick={() => setActive(i)}
              className={cn(
                "size-16 shrink-0 overflow-hidden rounded-md border",
                i === active ? "border-gold" : "border-cream/10",
              )}
              aria-label={`View ${i + 1}`}
            >
              {item.type === "image" ? (
                <img src={item.url} alt="" className="h-full w-full object-cover" />
              ) : (
                <span className="grid h-full place-items-center bg-surface text-[10px] uppercase tracking-widest text-gold">
                  Video
                </span>
              )}
            </button>
          ))}
        </div>
      ) : null}
      {zoom && current.type === "image" ? (
        <div
          className="fixed inset-0 z-[80] grid place-items-center bg-obsidian/90 p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Zoomed product image"
          onClick={() => setZoom(false)}
        >
          <img src={current.url} alt={current.alt} className="max-h-full max-w-full object-contain" />
        </div>
      ) : null}
    </div>
  );
}
