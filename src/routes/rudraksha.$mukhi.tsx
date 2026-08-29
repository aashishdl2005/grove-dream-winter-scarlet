import { createFileRoute, notFound } from "@tanstack/react-router";
import { getMukhiPageFn, getCategoriesFn, getSettingsFn } from "@/lib/server/fns";
import { SiteShell } from "@/components/layout/site-shell";
import { ProductCard } from "@/components/product/product-card";
import { Breadcrumb } from "@/components/breadcrumb";
import { BeadVisual } from "@/components/bead-visual";
import { FaqList } from "@/components/faq-list";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { JsonLd } from "@/components/json-ld";
import { EmptyState } from "@/components/ui/skeleton";

export const Route = createFileRoute("/rudraksha/$mukhi")({
  loader: async ({ params }) => {
    const [{ mukhi, products }, settings, categories] = await Promise.all([
      getMukhiPageFn({ data: { slug: params.mukhi } }),
      getSettingsFn(),
      getCategoriesFn(),
    ]);
    if (!mukhi) throw notFound();
    return { mukhi, products, settings, categories };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData?.mukhi.seo_title || `${loaderData?.mukhi.name} — NEPBEADS` },
      { name: "description", content: loaderData?.mukhi.seo_description || loaderData?.mukhi.tagline || "" },
    ],
  }),
  component: MukhiPage,
});

function MukhiPage() {
  const { mukhi, products, settings, categories } = Route.useLoaderData();
  let faqs: { question: string; answer: string }[] = [];
  try {
    const parsed = JSON.parse(mukhi.faq_json || "[]") as { q?: string; a?: string; question?: string; answer?: string }[];
    faqs = parsed.map((f) => ({ question: f.question || f.q || "", answer: f.answer || f.a || "" }));
  } catch {
    faqs = [];
  }
  return (
    <SiteShell settings={settings} categories={categories}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: mukhi.name,
          description: mukhi.description,
        }}
      />
      <header className="relative min-h-[56vh] overflow-hidden">
        {mukhi.hero_image_url ? (
          <img src={mukhi.hero_image_url} alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-obsidian/70 to-obsidian/40" />
        <div className="relative z-10 mx-auto flex min-h-[56vh] max-w-[1280px] flex-col justify-end px-5 py-16 md:px-10">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Rudraksha", href: "/rudraksha" }, { label: mukhi.name }]} />
          <p className="mt-6 text-[11px] uppercase tracking-[0.28em] text-gold">{mukhi.deity}{mukhi.planet ? ` · ${mukhi.planet}` : ""}</p>
          <h1 className="mt-3 font-display text-5xl text-cream md:text-7xl">{mukhi.name}</h1>
          <p className="mt-4 max-w-2xl text-lg text-sand">{mukhi.tagline}</p>
        </div>
      </header>
      <main className="mx-auto grid max-w-[1280px] gap-12 px-5 py-16 md:grid-cols-2 md:px-10">
        <div className="grid place-items-center rounded-xl bg-surface p-8">
          <BeadVisual faces={mukhi.mukhi_number ?? 5} size={280} label={mukhi.name} />
        </div>
        <div className="space-y-8">
          <section>
            <h2 className="font-display text-3xl text-cream">The seed</h2>
            <p className="mt-3 text-sm leading-7 text-sand">{mukhi.description}</p>
          </section>
          <section>
            <h2 className="font-display text-3xl text-cream">Traditional associations</h2>
            <p className="mt-3 text-sm leading-7 text-sand">{mukhi.traditional_associations}</p>
          </section>
          <section>
            <h2 className="font-display text-3xl text-cream">Physical characteristics</h2>
            <p className="mt-3 text-sm leading-7 text-sand">{mukhi.physical_characteristics}</p>
          </section>
          <section>
            <h2 className="font-display text-3xl text-cream">Authenticity</h2>
            <p className="mt-3 text-sm leading-7 text-sand">{mukhi.authenticity_info}</p>
          </section>
          <WhatsAppButton
            number={settings.whatsapp_number || ""}
            text={`Hello Nepbeads, I am interested in ${mukhi.name}. Please provide more details.`}
          />
        </div>
      </main>
      <section className="mx-auto max-w-[1280px] px-5 pb-20 md:px-10">
        <h2 className="font-display text-4xl text-cream">Available pieces</h2>
        {products.length === 0 ? (
          <div className="mt-8">
            <EmptyState title="None on the shelf" body="Write on WhatsApp — we will tell you if a bead is incoming." />
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
        {faqs.length > 0 ? (
          <div className="mx-auto mt-20 max-w-3xl">
            <h2 className="mb-6 font-display text-4xl text-cream">Questions</h2>
            <FaqList items={faqs} />
          </div>
        ) : null}
      </section>
    </SiteShell>
  );
}
