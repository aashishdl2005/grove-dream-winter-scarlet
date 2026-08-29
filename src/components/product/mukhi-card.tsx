import { Link } from "@tanstack/react-router";
import type { Mukhi } from "@/lib/data/types";
import { BeadVisual } from "@/components/bead-visual";
import { cn } from "@/lib/utils";

export function MukhiCard({ mukhi, featured = false }: { mukhi: Mukhi; featured?: boolean }) {
  return (
    <Link
      to="/rudraksha/$mukhi"
      params={{ mukhi: mukhi.slug }}
      className={cn(
        "group relative overflow-hidden rounded-xl border border-cream/8 bg-surface p-6 transition-transform duration-200 hover:-translate-y-0.5",
        featured && "md:col-span-2 md:row-span-2 min-h-80",
      )}
    >
      {mukhi.hero_image_url ? (
        <img
          src={mukhi.hero_image_url}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-25 transition-opacity group-hover:opacity-35"
        />
      ) : null}
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/70 to-transparent" />
      <div className="relative z-10 flex h-full flex-col justify-between gap-6">
        <div className="flex items-start justify-between">
          <BeadVisual faces={mukhi.mukhi_number ?? 5} size={featured ? 120 : 72} />
          {mukhi.planet ? (
            <span className="text-[10px] uppercase tracking-[0.2em] text-gold">{mukhi.planet}</span>
          ) : null}
        </div>
        <div>
          <h3 className={cn("font-display text-cream", featured ? "text-4xl" : "text-2xl")}>{mukhi.name}</h3>
          <p className="mt-2 line-clamp-3 text-sm leading-6 text-sand">{mukhi.tagline}</p>
        </div>
      </div>
    </Link>
  );
}
