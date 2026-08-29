import { Link } from "@tanstack/react-router";
import type { Product } from "@/lib/data/types";
import { formatPrice } from "@/lib/utils";
import { BeadVisual } from "@/components/bead-visual";

export function ProductCard({ product }: { product: Product }) {
  const img = product.images?.[0]?.url;
  const faces = Number(product.mukhi_name?.match(/\d+/)?.[0] ?? 5);
  return (
    <Link
      to="/products/$slug"
      params={{ slug: product.slug }}
      className="group block rounded-xl bg-surface p-2 shadow-[var(--shadow-border)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-obsidian">
        {img ? (
          <img
            src={img}
            alt={product.images?.[0]?.alt || product.name}
            className="h-full w-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="grid h-full place-items-center">
            <BeadVisual faces={faces} size={180} />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent" />
        {product.stock <= 0 ? (
          <span className="absolute left-3 top-3 rounded-full bg-obsidian/80 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-sand">
            Inquire
          </span>
        ) : product.featured ? (
          <span className="absolute left-3 top-3 rounded-full bg-gold/90 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-primary-foreground">
            Featured
          </span>
        ) : null}
      </div>
      <div className="px-3 py-4">
        <p className="text-[10px] uppercase tracking-[0.2em] text-gold">{product.mukhi_name || product.category_name}</p>
        <h3 className="mt-1 font-display text-xl text-cream">{product.name}</h3>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-sm text-sand">{formatPrice(product.price)}</span>
          {product.old_price ? (
            <span className="text-xs text-muted line-through">{formatPrice(product.old_price)}</span>
          ) : null}
        </div>
      </div>
    </Link>
  );
}
