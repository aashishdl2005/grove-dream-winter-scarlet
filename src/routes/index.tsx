import { createFileRoute, Link } from "@tanstack/react-router";
import { getSiteBundle } from "@/lib/server/fns";
import { SiteShell } from "@/components/layout/site-shell";
import { VideoBackground } from "@/components/video-background";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { ProductCard } from "@/components/product/product-card";
import { MukhiCard } from "@/components/product/mukhi-card";
import { SectionHeading } from "@/components/section-heading";
import { FaqList } from "@/components/faq-list";
import { BeadVisual } from "@/components/bead-visual";
import { JsonLd } from "@/components/json-ld";
import { Mountain, Leaf, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/")({
  loader: () => getSiteBundle(),
  head: () => ({
    meta: [
      { title: "NEPBEADS — Authentic Nepali Rudraksha" },
      {
        name: "description",
        content:
          "Ancient Himalayan beads, chosen for your journey. Authentic Rudraksha selected from Nepal with transparency and care.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  const { settings, categories, mukhi, featured, faqs, sections } = Route.useLoaderData();
  const hero = sections.find((s) => s.key === "hero");
  const story = sections.find((s) => s.key === "story");
  const why = sections.find((s) => s.key === "why");
  const specials = mukhi.filter((m) => ["gauri-shankar", "ganesh-rudraksha", "trijuti"].includes(m.slug));
  const lineage = mukhi.filter((m) => m.mukhi_number !== null).slice(0, 8);

  return (
    <SiteShell settings={settings} categories={categories}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Store",
          name: "NEPBEADS",
          description: "Authentic Nepali Rudraksha and sacred beads.",
          url: "/",
          telephone: settings.contact_phone,
          address: { "@type": "PostalAddress", addressLocality: settings.address || "Kathmandu", addressCountry: "NP" },
        }}
      />
      <section className="relative min-h-[92vh] overflow-hidden">
        <VideoBackground
          src={settings.hero_video_url}
          poster={settings.hero_video_poster || "/images/himalaya.jpg"}
          mobileImage={settings.hero_mobile_image || "/images/himalaya.jpg"}
          enabled={settings.hero_video_enabled !== "false"}
          overlayClassName="bg-obsidian/60"
        />
        <div className="grain-overlay absolute inset-0" />
        <div className="relative z-10 mx-auto flex min-h-[92vh] max-w-4xl flex-col items-center justify-center px-6 pb-20 pt-28 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-gold">
            {hero?.title || "AUTHENTIC NEPALI RUDRAKSHA"}
          </p>
          <h1 className="mt-6 font-display text-5xl leading-[1.05] text-cream md:text-7xl">
            {(hero?.subtitle || "Ancient Himalayan Beads.\nChosen for Your Journey.")
              .split("\n")
              .map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-sand md:text-lg">
            {hero?.body ||
              "Authentic Rudraksha beads carefully selected from Nepal and presented with transparency, craftsmanship and care."}
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/rudraksha"
              className="inline-flex h-12 items-center rounded-full border border-cream/15 bg-surface-3 px-7 text-xs font-semibold uppercase tracking-[0.16em] text-gold"
            >
              Explore Rudraksha
            </Link>
            <WhatsAppButton
              number={settings.whatsapp_number || ""}
              text="Hello Nepbeads, I would like to explore authentic Nepali Rudraksha."
              label="Chat on WhatsApp"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 py-24 md:px-10">
        <SectionHeading eyebrow="Trust" title="The Triad" body="Three quiet measures we hold every bead against." />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {[
            { icon: Mountain, title: "The Origin", body: "Sourced from Nepal’s high country. Each seed carries the weather of its slope — dense, deeply grooved, unvarnished." },
            { icon: Leaf, title: "The Harvest", body: "Fallen fruit, dried with patience. We do not list beads that have been carved, dyed or assembled to imitate a rarer mukhi." },
            { icon: ShieldCheck, title: "The Record", body: "Size, weight, origin and face count on the listing. WhatsApp for more photographs. No theatre, no invented certificates." },
          ].map((card) => (
            <article key={card.title} className="rounded-xl border border-cream/8 bg-surface p-8">
              <card.icon className="size-6 text-gold" />
              <h3 className="mt-6 font-display text-2xl text-cream">{card.title}</h3>
              <p className="mt-3 text-sm leading-7 text-sand">{card.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 py-12 md:px-10">
        <SectionHeading eyebrow="Selected" title="Featured relics" body="Pieces we are proud to show first. Inquire for current photographs." />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link to="/shop" className="text-xs uppercase tracking-[0.2em] text-gold">
            View the shop
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 py-24 md:px-10">
        <SectionHeading eyebrow="Divine lineage" title="Mukhi" body="Each face count is a botanical fact that tradition later named. Explore the line from one to twenty-one." />
        <div className="mt-12 grid gap-4 md:grid-cols-4">
          {lineage.map((m, i) => (
            <MukhiCard key={m.id} mukhi={m} featured={i === 0} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link to="/rudraksha" className="text-xs uppercase tracking-[0.2em] text-gold">
            All mukhi
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 py-12 md:px-10">
        <SectionHeading eyebrow="Collections" title="How the house is arranged" />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <Link
              key={c.slug}
              to="/collections/$slug"
              params={{ slug: c.slug }}
              className="group relative min-h-56 overflow-hidden rounded-xl"
            >
              {c.image_url ? (
                <img src={c.image_url} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              ) : null}
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/50 to-transparent" />
              <div className="relative z-10 flex h-full flex-col justify-end p-6">
                <h3 className="font-display text-3xl text-cream">{c.name}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-sand">{c.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 py-24 md:px-10">
        <SectionHeading eyebrow="Joined forms" title="Gauri Shankar, Ganesh, Trijuti" body="Naturally fused and formed beads — not carved imitations." />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {specials.map((m) => (
            <MukhiCard key={m.id} mukhi={m} />
          ))}
        </div>
      </section>

      {story?.enabled !== false ? (
        <section className="relative overflow-hidden py-28">
          <img src={story?.media_url || "/images/forest.jpg"} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-obsidian/70" />
          <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
            <p className="text-[11px] uppercase tracking-[0.28em] text-gold">Himalayan story</p>
            <h2 className="mt-4 font-display text-5xl text-cream">{story?.title || "The Sacred Forest"}</h2>
            <p className="mt-6 text-base leading-8 text-sand">{story?.body}</p>
            <Link to="/our-story" className="mt-8 inline-block text-xs uppercase tracking-[0.2em] text-gold">
              Read our story
            </Link>
          </div>
        </section>
      ) : null}

      <section className="mx-auto grid max-w-[1280px] items-center gap-12 px-5 py-24 md:grid-cols-2 md:px-10">
        <div className="flex justify-center">
          <BeadVisual faces={5} size={280} label="Panch Mukhi" />
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold">Why Nepbeads</p>
          <h2 className="mt-4 font-display text-4xl text-cream">{why?.title || "A quiet house"}</h2>
          <p className="mt-4 text-sand leading-7">{why?.body}</p>
          <ul className="mt-6 space-y-3 text-sm text-sand">
            <li>Nepali origin stated on every listing.</li>
            <li>Mukhi counted as natural clefts, not tool marks.</li>
            <li>WhatsApp for photographs, size and availability.</li>
            <li>No cart, no invented reviews, no medical claims.</li>
          </ul>
          <Link to="/authenticity" className="mt-8 inline-block text-xs uppercase tracking-[0.2em] text-gold">
            Authenticity
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-20 md:px-10">
        <SectionHeading eyebrow="Guide" title="Questions, answered plainly" />
        <div className="mt-10">
          <FaqList items={faqs.slice(0, 6)} />
        </div>
        <div className="mt-8 text-center">
          <Link to="/faq" className="text-xs uppercase tracking-[0.2em] text-gold">
            All questions
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
