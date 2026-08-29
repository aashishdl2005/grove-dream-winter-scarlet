import { getSql } from "@/lib/db";
import {
  CATEGORIES,
  DEFAULT_SETTINGS,
  FAQS,
  HOMEPAGE_SECTIONS,
  MUKHI,
  PRODUCTS,
  SEO_PAGES,
} from "@/lib/data/seed-content";

const globalRef = globalThis as typeof globalThis & {
  __nepbeadsSeed__?: Promise<void>;
};

export async function ensureSeeded(): Promise<void> {
  if (!globalRef.__nepbeadsSeed__) {
    globalRef.__nepbeadsSeed__ = runSeed().catch((err) => {
      globalRef.__nepbeadsSeed__ = undefined;
      throw err;
    });
  }
  await globalRef.__nepbeadsSeed__;
}

async function runSeed() {
  const sql = await getSql();
  const existing = await sql<{ n: number }>`select count(*)::int as n from settings`;
  if ((existing[0]?.n ?? 0) > 0) return;

  await sql`insert into settings (key, value) values ('seeded', '1') on conflict (key) do nothing`;

  for (const [key, value] of Object.entries(DEFAULT_SETTINGS)) {
    await sql`insert into settings (key, value) values (${key}, ${value}) on conflict (key) do nothing`;
  }

  for (const c of CATEGORIES) {
    await sql`
      insert into categories (name, slug, description, image_url, display_order, published)
      values (${c.name}, ${c.slug}, ${c.description}, ${c.image_url}, ${c.display_order}, true)
      on conflict (slug) do nothing
    `;
  }

  for (const m of MUKHI) {
    const faqs = JSON.stringify([
      {
        q: `What is ${m.name}?`,
        a: m.description,
      },
      {
        q: "Are traditional associations proven?",
        a: "No. They belong to Himalayan Shaiva culture and later manuals. Nepbeads does not sell medical, financial or spiritual results.",
      },
      {
        q: "How do I buy this mukhi?",
        a: "Open WhatsApp from this page or a product listing. We confirm current stock, size and photographs before you decide.",
      },
    ]);
    await sql`
      insert into mukhi_categories (
        slug, name, mukhi_number, tagline, description, traditional_associations,
        physical_characteristics, authenticity_info, deity, planet, hero_image_url,
        seo_title, seo_description, display_order, published, faq_json
      ) values (
        ${m.slug}, ${m.name}, ${m.mukhi_number}, ${m.tagline}, ${m.description},
        ${m.traditional_associations}, ${m.physical_characteristics}, ${m.authenticity_info},
        ${m.deity}, ${m.planet}, ${m.hero_image_url},
        ${m.name + " | NEPBEADS"},
        ${m.tagline + " Authentic Nepali Rudraksha from Nepbeads."},
        ${m.display_order}, true, ${faqs}
      )
      on conflict (slug) do nothing
    `;
  }

  const cats = await sql<{ id: number; slug: string }>`select id, slug from categories`;
  const mukhis = await sql<{ id: number; slug: string }>`select id, slug from mukhi_categories`;
  const catMap = Object.fromEntries(cats.map((c) => [c.slug, c.id]));
  const mukhiMap = Object.fromEntries(mukhis.map((m) => [m.slug, m.id]));

  for (const p of PRODUCTS) {
    const categoryId = catMap[p.category_slug] ?? null;
    const mukhiId = mukhiMap[p.mukhi_slug] ?? null;
    await sql`
      insert into products (
        name, slug, sku, category_id, mukhi_id, description, price, old_price, stock,
        featured, published, size_label, weight_label, origin, authenticity_info,
        display_order, seo_title, seo_description
      ) values (
        ${p.name}, ${p.slug}, ${p.sku}, ${categoryId}, ${mukhiId}, ${p.description},
        ${p.price}, ${p.old_price}, ${p.stock}, ${p.featured}, true,
        ${p.size_label}, ${p.weight_label}, ${p.origin}, ${p.authenticity_info},
        ${p.display_order}, ${p.name + " | NEPBEADS"}, ${p.description.slice(0, 160)}
      )
      on conflict (slug) do nothing
    `;
    const row = await sql<{ id: number }>`select id from products where slug = ${p.slug}`;
    const id = row[0]?.id;
    if (id) {
      const existingImg = await sql<{ n: number }>`select count(*)::int as n from product_images where product_id = ${id}`;
      if ((existingImg[0]?.n ?? 0) === 0) {
        await sql`
          insert into product_images (product_id, url, alt, display_order)
          values (${id}, ${p.image}, ${p.name}, 0)
        `;
        await sql`
          insert into product_images (product_id, url, alt, display_order)
          values (${id}, ${"/images/himalaya.jpg"}, ${p.name + " in Himalayan context"}, 1)
        `;
      }
    }
  }

  for (const f of FAQS) {
    await sql`
      insert into faqs (question, answer, category, display_order, published)
      values (${f.question}, ${f.answer}, ${f.category}, ${f.display_order}, true)
    `;
  }

  for (const s of HOMEPAGE_SECTIONS) {
    await sql`
      insert into homepage_sections (key, title, subtitle, body, media_url, cta_label, cta_href, enabled, display_order)
      values (${s.key}, ${s.title}, ${s.subtitle}, ${s.body}, ${s.media_url}, ${s.cta_label}, ${s.cta_href}, true, ${s.display_order})
      on conflict (key) do nothing
    `;
  }

  for (const s of SEO_PAGES) {
    await sql`
      insert into seo_metadata (path, title, description)
      values (${s.path}, ${s.title}, ${s.description})
      on conflict (path) do nothing
    `;
  }

  const mediaUrls = [
    ["/images/himalaya.jpg", "himalaya.jpg", "image"],
    ["/images/mountains.jpg", "mountains.jpg", "image"],
    ["/images/temple.jpg", "temple.jpg", "image"],
    ["/images/prayer-flags.jpg", "prayer-flags.jpg", "image"],
    ["/images/forest.jpg", "forest.jpg", "image"],
    ["/images/mala.jpg", "mala.jpg", "image"],
    ["/images/texture.jpg", "texture.jpg", "image"],
    ["/images/beads.jpg", "beads.jpg", "image"],
    ["/images/valley.jpg", "valley.jpg", "image"],
    ["/images/kathmandu.jpg", "kathmandu.jpg", "image"],
    ["/images/meditation.jpg", "meditation.jpg", "image"],
  ] as const;
  for (const [url, filename, kind] of mediaUrls) {
    await sql`
      insert into media (url, filename, mime_type, kind, alt)
      values (${url}, ${filename}, ${"image/jpeg"}, ${kind}, ${filename})
    `;
  }
}
