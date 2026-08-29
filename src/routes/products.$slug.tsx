import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getProductFn, getCategoriesFn, getSettingsFn } from "@/lib/server/fns";
import { SiteShell } from "@/components/layout/site-shell";
import { Gallery } from "@/components/product/gallery";
import { ProductCard } from "@/components/product/product-card";
import { Breadcrumb } from "@/components/breadcrumb";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { JsonLd } from "@/components/json-ld";
import { formatPrice, productInquiryText } from "@/lib/utils";

export const Route = createFileRoute("/products/$slug")({
  loader: async ({ params }) => {
    const [{ product, related }, settings, categories] = await Promise.all([
      getProductFn({ data: { slug: params.slug } }),
      getSettingsFn(),
      getCategoriesFn(),
    ]);
    if (!product) throw notFound();
    return { product, related, settings, categories };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData?.product.seo_title || `${loaderData?.product.name} — NEPBEADS` },
      { name: "description", content: loaderData?.product.seo_description || loaderData?.product.description?.slice(0, 160) || "" },
    ],
  }),
  component: ProductPage,
});

function ProductPage() {
  const { product, related, settings, categories } = Route.useLoaderData();
  const url = `/products/${product.slug}`;
  const available = product.stock > 0;
  return (
    <SiteShell settings={settings} categories={categories} showFooterVideo={false}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.name,
          description: product.description,
          image: product.images?.map((i) => i.url) ?? [],
          sku: product.sku,
          brand: { "@type": "Brand", name: "NEPBEADS" },
          offers: {
            "@type": "Offer",
            priceCurrency: settings.currency || "USD",
            price: product.price,
            availability: available ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
            url,
          },
        }}
      />
      <main className="mx-auto max-w-[1280px] px-5 py-12 md:px-10">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Shop", href: "/shop" },
            { label: product.name },
          ]}
        />
        <div className="mt-10 grid gap-12 lg:grid-cols-2">
          <Gallery images={product.images ?? []} videos={product.videos ?? []} name={product.name} />
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-gold">
              {product.mukhi_name || product.category_name} · {product.origin || "Nepal"}
            </p>
            <h1 className="mt-3 font-display text-4xl text-cream md:text-5xl">{product.name}</h1>
            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-xl text-cream">{formatPrice(product.price, settings.currency || "USD")}</span>
              {product.old_price ? (
                <span className="text-sm text-muted line-through">{formatPrice(product.old_price, settings.currency || "USD")}</span>
              ) : null}
            </div>
            <p className="mt-2 text-sm text-sand">
              {available ? `${product.stock} in house` : "Currently inquire — we will confirm if a similar bead is incoming."}
            </p>
            <p className="mt-6 text-sm leading-7 text-sand">{product.description}</p>
            <dl className="mt-8 grid grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-[11px] uppercase tracking-[0.16em] text-muted">Size</dt>
                <dd className="mt-1 text-cream">{product.size_label || "On request"}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.16em] text-muted">Weight</dt>
                <dd className="mt-1 text-cream">{product.weight_label || "On request"}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.16em] text-muted">Origin</dt>
                <dd className="mt-1 text-cream">{product.origin || "Nepal"}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.16em] text-muted">SKU</dt>
                <dd className="mt-1 text-cream">{product.sku}</dd>
              </div>
            </dl>
            {product.authenticity_info ? (
              <p className="mt-6 rounded-lg border border-cream/10 bg-surface p-4 text-sm leading-6 text-sand">
                {product.authenticity_info}
              </p>
            ) : null}
            {product.video_url ? (
              <video src={product.video_url} controls playsInline className="mt-6 w-full rounded-lg" />
            ) : null}
            <div className="mt-8">
              <WhatsAppButton
                number={settings.whatsapp_number || ""}
                text={productInquiryText(product.name, url)}
                label="Inquire on WhatsApp"
              />
            </div>
            {product.mukhi_slug ? (
              <p className="mt-6 text-sm">
                <Link to="/rudraksha/$mukhi" params={{ mukhi: product.mukhi_slug }} className="text-gold">
                  Read the {product.mukhi_name} guide
                </Link>
              </p>
            ) : null}
          </div>
        </div>
        {related.length > 0 ? (
          <section className="mt-20">
            <h2 className="font-display text-3xl text-cream">Related</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        ) : null}
      </main>
    </SiteShell>
  );
}
