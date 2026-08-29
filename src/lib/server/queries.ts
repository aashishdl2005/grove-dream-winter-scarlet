import { getSql } from "@/lib/db";
import { ensureSeeded } from "./seed";
import type {
  Category,
  Faq,
  HomepageSection,
  Mukhi,
  Product,
  ProductImage,
  ProductVideo,
  SettingMap,
  SiteBundle,
} from "@/lib/data/types";

const PRODUCT_SELECT = `
  p.id, p.name, p.slug, p.sku, p.category_id, p.mukhi_id, p.description,
  p.price::text as price, p.old_price::text as old_price, p.stock, p.featured, p.published,
  p.size_label, p.weight_label, p.origin, p.authenticity_info, p.video_url,
  p.display_order, p.seo_title, p.seo_description,
  p.created_at::text as created_at, p.updated_at::text as updated_at,
  c.name as category_name, c.slug as category_slug,
  m.name as mukhi_name, m.slug as mukhi_slug
`;

export async function loadSettings(): Promise<SettingMap> {
  await ensureSeeded();
  const sql = await getSql();
  const rows = await sql<{ key: string; value: string }>`select key, value from settings`;
  const map: SettingMap = {};
  for (const r of rows) map[r.key] = r.value;
  return map;
}

export async function loadCategories(all = false): Promise<Category[]> {
  await ensureSeeded();
  const sql = await getSql();
  if (all) {
    return sql<Category>`select * from categories order by display_order, id`;
  }
  return sql<Category>`select * from categories where published = true order by display_order, id`;
}

export async function loadMukhi(all = false): Promise<Mukhi[]> {
  await ensureSeeded();
  const sql = await getSql();
  if (all) {
    return sql<Mukhi>`select * from mukhi_categories order by display_order, id`;
  }
  return sql<Mukhi>`select * from mukhi_categories where published = true order by display_order, id`;
}

export async function loadMukhiBySlug(slug: string): Promise<Mukhi | null> {
  await ensureSeeded();
  const sql = await getSql();
  const rows = await sql<Mukhi>`select * from mukhi_categories where slug = ${slug} limit 1`;
  return rows[0] ?? null;
}

export async function attachMedia(products: Product[]): Promise<Product[]> {
  if (products.length === 0) return products;
  const sql = await getSql();
  const ids = products.map((p) => p.id);
  const placeholders = ids.map((_, i) => `$${i + 1}`).join(",");
  const images = await sql.query<ProductImage>(
    `select * from product_images where product_id in (${placeholders}) order by display_order, id`,
    ids,
  );
  const videos = await sql.query<ProductVideo>(
    `select * from product_videos where product_id in (${placeholders}) order by display_order, id`,
    ids,
  );
  const byP = new Map<number, ProductImage[]>();
  const byV = new Map<number, ProductVideo[]>();
  for (const img of images) {
    const list = byP.get(img.product_id) ?? [];
    list.push(img);
    byP.set(img.product_id, list);
  }
  for (const v of videos) {
    const list = byV.get(v.product_id) ?? [];
    list.push(v);
    byV.set(v.product_id, list);
  }
  return products.map((p) => ({
    ...p,
    images: byP.get(p.id) ?? [],
    videos: byV.get(p.id) ?? [],
  }));
}

export async function loadProducts(opts: {
  featured?: boolean;
  categorySlug?: string;
  mukhiSlug?: string;
  publishedOnly?: boolean;
  search?: string;
  limit?: number;
} = {}): Promise<Product[]> {
  await ensureSeeded();
  const sql = await getSql();
  const publishedOnly = opts.publishedOnly !== false;
  const clauses: string[] = [];
  const params: unknown[] = [];
  let i = 1;
  if (publishedOnly) clauses.push("p.published = true");
  if (opts.featured) clauses.push("p.featured = true");
  if (opts.categorySlug) {
    clauses.push(`c.slug = $${i++}`);
    params.push(opts.categorySlug);
  }
  if (opts.mukhiSlug) {
    clauses.push(`m.slug = $${i++}`);
    params.push(opts.mukhiSlug);
  }
  if (opts.search) {
    clauses.push(`(p.name ilike $${i} or p.description ilike $${i} or p.sku ilike $${i})`);
    params.push(`%${opts.search}%`);
    i += 1;
  }
  const where = clauses.length ? `where ${clauses.join(" and ")}` : "";
  const limit = opts.limit ? `limit ${Number(opts.limit)}` : "";
  const rows = await sql.query<Product>(
    `select ${PRODUCT_SELECT}
     from products p
     left join categories c on c.id = p.category_id
     left join mukhi_categories m on m.id = p.mukhi_id
     ${where}
     order by p.display_order, p.id
     ${limit}`,
    params,
  );
  return attachMedia(rows);
}

export async function loadProductBySlug(slug: string): Promise<Product | null> {
  await ensureSeeded();
  const sql = await getSql();
  const rows = await sql.query<Product>(
    `select ${PRODUCT_SELECT}
     from products p
     left join categories c on c.id = p.category_id
     left join mukhi_categories m on m.id = p.mukhi_id
     where p.slug = $1
     limit 1`,
    [slug],
  );
  if (!rows[0]) return null;
  const [withMedia] = await attachMedia(rows);
  return withMedia ?? null;
}

export async function loadFaqs(all = false): Promise<Faq[]> {
  await ensureSeeded();
  const sql = await getSql();
  if (all) return sql<Faq>`select * from faqs order by display_order, id`;
  return sql<Faq>`select * from faqs where published = true order by display_order, id`;
}

export async function loadSections(): Promise<HomepageSection[]> {
  await ensureSeeded();
  const sql = await getSql();
  return sql<HomepageSection>`select * from homepage_sections order by display_order, id`;
}

export async function loadSiteBundle(): Promise<SiteBundle> {
  const [settings, categories, mukhi, featured, faqs, sections] = await Promise.all([
    loadSettings(),
    loadCategories(),
    loadMukhi(),
    loadProducts({ featured: true, limit: 8 }),
    loadFaqs(),
    loadSections(),
  ]);
  return { settings, categories, mukhi, featured, faqs, sections };
}

export async function loadRelated(product: Product, limit = 4): Promise<Product[]> {
  const sql = await getSql();
  const rows = await sql.query<Product>(
    `select ${PRODUCT_SELECT}
     from products p
     left join categories c on c.id = p.category_id
     left join mukhi_categories m on m.id = p.mukhi_id
     where p.published = true and p.id <> $1
       and (p.mukhi_id = $2 or p.category_id = $3)
     order by p.featured desc, p.display_order
     limit $4`,
    [product.id, product.mukhi_id, product.category_id, limit],
  );
  return attachMedia(rows);
}
