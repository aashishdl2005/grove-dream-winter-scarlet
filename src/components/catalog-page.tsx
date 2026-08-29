import type { Category, Product, SettingMap } from "@/lib/data/types";
import { SiteShell } from "@/components/layout/site-shell";
import { ProductCard } from "@/components/product/product-card";
import { Breadcrumb } from "@/components/breadcrumb";
import { EmptyState } from "@/components/ui/skeleton";
import { WhatsAppButton } from "@/components/whatsapp-button";

export function CatalogPage({
  settings,
  categories,
  title,
  eyebrow,
  body,
  products,
  crumbs,
}: {
  settings: SettingMap;
  categories: Category[];
  title: string;
  eyebrow?: string;
  body?: string;
  products: Product[];
  crumbs: { label: string; href?: string }[];
}) {
  return (
    <SiteShell settings={settings} categories={categories}>
      <main className="mx-auto max-w-[1280px] px-5 py-16 md:px-10">
        <Breadcrumb items={crumbs} />
        <p className="mt-8 text-[11px] uppercase tracking-[0.28em] text-gold">{eyebrow || "Collection"}</p>
        <h1 className="mt-3 font-display text-5xl text-cream md:text-6xl">{title}</h1>
        {body ? <p className="mt-4 max-w-2xl text-sand leading-7">{body}</p> : null}
        {products.length === 0 ? (
          <div className="mt-12">
            <EmptyState title="Nothing listed just now" body="Ask on WhatsApp — stock moves, and we would rather show an empty shelf than a stale one." />
          </div>
        ) : (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
        <div className="mt-16">
          <WhatsAppButton
            number={settings.whatsapp_number || ""}
            text={`Hello Nepbeads, I am looking at ${title}. Please advise.`}
          />
        </div>
      </main>
    </SiteShell>
  );
}
