import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { authMiddleware } from "@/lib/auth/middleware";
import { getSql } from "@/lib/db";
import { ensureSeeded } from "./seed";
import {
  loadCategories,
  loadFaqs,
  loadMukhi,
  loadMukhiBySlug,
  loadProductBySlug,
  loadProducts,
  loadRelated,
  loadSections,
  loadSettings,
  loadSiteBundle,
} from "./queries";
import type {
  ActivityRow,
  AdminUserRow,
  ContactMessage,
  MediaItem,
  Review,
  SeoRow,
} from "@/lib/data/types";

export class ForbiddenError extends Error {
  readonly status = 403;
  constructor() {
    super("Forbidden");
    this.name = "ForbiddenError";
  }
}

async function requireAdmin(userId: string, email?: string | null) {
  const sql = await getSql();
  await ensureSeeded();
  const any = await sql<{ n: number }>`select count(*)::int as n from admin_users`;
  if ((any[0]?.n ?? 0) === 0) {
    await sql`
      insert into admin_users (user_id, email, role)
      values (${userId}, ${email ?? null}, ${"owner"})
    `;
    await sql`
      insert into admin_activity (user_id, action, entity, detail)
      values (${userId}, ${"first-admin"}, ${"admin_users"}, ${"First administrator created"})
    `;
    return { role: "owner" as const };
  }
  const me = await sql<{ role: string }>`select role from admin_users where user_id = ${userId}`;
  if (!me[0]) throw new ForbiddenError();
  return { role: me[0].role };
}

async function logActivity(
  userId: string,
  action: string,
  entity?: string,
  entityId?: string,
  detail?: string,
) {
  const sql = await getSql();
  await sql`
    insert into admin_activity (user_id, action, entity, entity_id, detail)
    values (${userId}, ${action}, ${entity ?? null}, ${entityId ?? null}, ${detail ?? null})
  `;
}

export const getSiteBundle = createServerFn({ method: "GET" }).handler(async () => {
  return loadSiteBundle();
});

export const getSettingsFn = createServerFn({ method: "GET" }).handler(async () => {
  return loadSettings();
});

export const getProductsFn = createServerFn({ method: "GET" })
  .validator(
    z.object({
      featured: z.boolean().optional(),
      categorySlug: z.string().optional(),
      mukhiSlug: z.string().optional(),
      search: z.string().optional(),
      limit: z.number().optional(),
    }),
  )
  .handler(async ({ data }) => loadProducts(data));

export const getProductFn = createServerFn({ method: "GET" })
  .validator(z.object({ slug: z.string() }))
  .handler(async ({ data }) => {
    const product = await loadProductBySlug(data.slug);
    if (!product || !product.published) return { product: null, related: [] };
    const related = await loadRelated(product);
    return { product, related };
  });

export const getMukhiPageFn = createServerFn({ method: "GET" })
  .validator(z.object({ slug: z.string() }))
  .handler(async ({ data }) => {
    const mukhi = await loadMukhiBySlug(data.slug);
    if (!mukhi || !mukhi.published) return { mukhi: null, products: [] };
    const products = await loadProducts({ mukhiSlug: data.slug });
    return { mukhi, products };
  });

export const getMukhiIndexFn = createServerFn({ method: "GET" }).handler(async () => {
  return loadMukhi();
});

export const getCategoriesFn = createServerFn({ method: "GET" }).handler(async () => {
  return loadCategories();
});

export const getFaqsFn = createServerFn({ method: "GET" }).handler(async () => loadFaqs());

export const getCollectionFn = createServerFn({ method: "GET" })
  .validator(z.object({ slug: z.string() }))
  .handler(async ({ data }) => {
    const cats = await loadCategories();
    const category = cats.find((c) => c.slug === data.slug) ?? null;
    const products = category ? await loadProducts({ categorySlug: data.slug }) : [];
    return { category, products };
  });

export const searchProductsFn = createServerFn({ method: "GET" })
  .validator(z.object({ q: z.string() }))
  .handler(async ({ data }) => {
    const q = data.q.trim();
    if (q.length < 2) return [];
    return loadProducts({ search: q, limit: 24 });
  });

export const submitContactFn = createServerFn({ method: "POST" })
  .validator(
    z.object({
      name: z.string().min(2).max(120),
      email: z.string().email().max(200),
      phone: z.string().max(40).optional(),
      message: z.string().min(10).max(4000),
      website: z.string().optional(), // honeypot
    }),
  )
  .handler(async ({ data }) => {
    if (data.website) return { ok: true };
    await ensureSeeded();
    const sql = await getSql();
    const key = data.email.toLowerCase();
    const window = await sql<{ count: number; window_start: string }>`
      select count, window_start::text as window_start from contact_rate where key = ${key}
    `;
    const now = Date.now();
    if (window[0]) {
      const start = Date.parse(window[0].window_start);
      if (now - start < 10 * 60 * 1000 && window[0].count >= 5) {
        return { ok: false, error: "Please wait before sending another message." };
      }
      if (now - start >= 10 * 60 * 1000) {
        await sql`update contact_rate set count = 1, window_start = now() where key = ${key}`;
      } else {
        await sql`update contact_rate set count = count + 1 where key = ${key}`;
      }
    } else {
      await sql`insert into contact_rate (key, count) values (${key}, 1)`;
    }
    await sql`
      insert into contact_messages (name, email, phone, message)
      values (${data.name.trim()}, ${data.email.trim()}, ${data.phone?.trim() || null}, ${data.message.trim()})
    `;
    return { ok: true };
  });

export const getAdminMeFn = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    try {
      const admin = await requireAdmin(context.userId);
      return { ok: true as const, userId: context.userId, role: admin.role };
    } catch (err) {
      if (err instanceof ForbiddenError) {
        return { ok: false as const, userId: context.userId, role: null };
      }
      throw err;
    }
  });

export const getAdminDashboardFn = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    await requireAdmin(context.userId);
    const sql = await getSql();
    const products = await sql<{ n: number }>`select count(*)::int as n from products`;
    const published = await sql<{ n: number }>`select count(*)::int as n from products where published = true`;
    const messages = await sql<{ n: number }>`select count(*)::int as n from contact_messages where read = false`;
    const media = await sql<{ n: number }>`select count(*)::int as n from media`;
    const low = await sql<{ n: number }>`select count(*)::int as n from products where stock <= 2`;
    return {
      products: products[0]?.n ?? 0,
      published: published[0]?.n ?? 0,
      unread: messages[0]?.n ?? 0,
      media: media[0]?.n ?? 0,
      lowStock: low[0]?.n ?? 0,
    };
  });

export const adminListProductsFn = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    await requireAdmin(context.userId);
    return loadProducts({ publishedOnly: false });
  });

export const adminSaveProductFn = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(
    z.object({
      id: z.number().optional(),
      name: z.string().min(2),
      slug: z.string().min(2),
      sku: z.string().optional(),
      category_id: z.number().nullable().optional(),
      mukhi_id: z.number().nullable().optional(),
      description: z.string().optional(),
      price: z.number(),
      old_price: z.number().nullable().optional(),
      stock: z.number().int(),
      featured: z.boolean(),
      published: z.boolean(),
      size_label: z.string().optional(),
      weight_label: z.string().optional(),
      origin: z.string().optional(),
      authenticity_info: z.string().optional(),
      video_url: z.string().optional(),
      display_order: z.number().int().optional(),
      seo_title: z.string().optional(),
      seo_description: z.string().optional(),
      images: z.array(z.object({ url: z.string(), alt: z.string().optional() })).optional(),
    }),
  )
  .handler(async ({ context, data }) => {
    await requireAdmin(context.userId);
    const sql = await getSql();
    let id = data.id;
    if (id) {
      await sql`
        update products set
          name = ${data.name}, slug = ${data.slug}, sku = ${data.sku || null},
          category_id = ${data.category_id ?? null}, mukhi_id = ${data.mukhi_id ?? null},
          description = ${data.description ?? null}, price = ${data.price},
          old_price = ${data.old_price ?? null}, stock = ${data.stock},
          featured = ${data.featured}, published = ${data.published},
          size_label = ${data.size_label ?? null}, weight_label = ${data.weight_label ?? null},
          origin = ${data.origin ?? null}, authenticity_info = ${data.authenticity_info ?? null},
          video_url = ${data.video_url || null}, display_order = ${data.display_order ?? 0},
          seo_title = ${data.seo_title ?? null}, seo_description = ${data.seo_description ?? null},
          updated_at = now()
        where id = ${id}
      `;
    } else {
      const rows = await sql<{ id: number }>`
        insert into products (
          name, slug, sku, category_id, mukhi_id, description, price, old_price, stock,
          featured, published, size_label, weight_label, origin, authenticity_info,
          video_url, display_order, seo_title, seo_description
        ) values (
          ${data.name}, ${data.slug}, ${data.sku || null}, ${data.category_id ?? null},
          ${data.mukhi_id ?? null}, ${data.description ?? null}, ${data.price},
          ${data.old_price ?? null}, ${data.stock}, ${data.featured}, ${data.published},
          ${data.size_label ?? null}, ${data.weight_label ?? null}, ${data.origin ?? null},
          ${data.authenticity_info ?? null}, ${data.video_url || null}, ${data.display_order ?? 0},
          ${data.seo_title ?? null}, ${data.seo_description ?? null}
        ) returning id
      `;
      id = rows[0]!.id;
    }
    if (data.images && id) {
      await sql`delete from product_images where product_id = ${id}`;
      let order = 0;
      for (const img of data.images) {
        if (!img.url) continue;
        await sql`
          insert into product_images (product_id, url, alt, display_order)
          values (${id}, ${img.url}, ${img.alt ?? data.name}, ${order++})
        `;
      }
    }
    await logActivity(context.userId, data.id ? "update" : "create", "product", String(id), data.name);
    return { id };
  });

export const adminDeleteProductFn = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(z.object({ id: z.number() }))
  .handler(async ({ context, data }) => {
    await requireAdmin(context.userId);
    const sql = await getSql();
    await sql`delete from products where id = ${data.id}`;
    await logActivity(context.userId, "delete", "product", String(data.id));
    return { ok: true };
  });

export const adminListMukhiFn = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    await requireAdmin(context.userId);
    return loadMukhi(true);
  });

export const adminSaveMukhiFn = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(
    z.object({
      id: z.number().optional(),
      slug: z.string().min(1),
      name: z.string().min(1),
      mukhi_number: z.number().nullable().optional(),
      tagline: z.string().optional(),
      description: z.string().optional(),
      traditional_associations: z.string().optional(),
      physical_characteristics: z.string().optional(),
      authenticity_info: z.string().optional(),
      deity: z.string().optional(),
      planet: z.string().optional(),
      hero_image_url: z.string().optional(),
      seo_title: z.string().optional(),
      seo_description: z.string().optional(),
      display_order: z.number().optional(),
      published: z.boolean(),
      faq_json: z.string().optional(),
    }),
  )
  .handler(async ({ context, data }) => {
    await requireAdmin(context.userId);
    const sql = await getSql();
    if (data.id) {
      await sql`
        update mukhi_categories set
          slug = ${data.slug}, name = ${data.name}, mukhi_number = ${data.mukhi_number ?? null},
          tagline = ${data.tagline ?? null}, description = ${data.description ?? null},
          traditional_associations = ${data.traditional_associations ?? null},
          physical_characteristics = ${data.physical_characteristics ?? null},
          authenticity_info = ${data.authenticity_info ?? null},
          deity = ${data.deity ?? null}, planet = ${data.planet ?? null},
          hero_image_url = ${data.hero_image_url ?? null},
          seo_title = ${data.seo_title ?? null}, seo_description = ${data.seo_description ?? null},
          display_order = ${data.display_order ?? 0}, published = ${data.published},
          faq_json = ${data.faq_json ?? "[]"}
        where id = ${data.id}
      `;
      await logActivity(context.userId, "update", "mukhi", String(data.id), data.name);
      return { id: data.id };
    }
    const rows = await sql<{ id: number }>`
      insert into mukhi_categories (
        slug, name, mukhi_number, tagline, description, traditional_associations,
        physical_characteristics, authenticity_info, deity, planet, hero_image_url,
        seo_title, seo_description, display_order, published, faq_json
      ) values (
        ${data.slug}, ${data.name}, ${data.mukhi_number ?? null}, ${data.tagline ?? null},
        ${data.description ?? null}, ${data.traditional_associations ?? null},
        ${data.physical_characteristics ?? null}, ${data.authenticity_info ?? null},
        ${data.deity ?? null}, ${data.planet ?? null}, ${data.hero_image_url ?? null},
        ${data.seo_title ?? null}, ${data.seo_description ?? null}, ${data.display_order ?? 0},
        ${data.published}, ${data.faq_json ?? "[]"}
      ) returning id
    `;
    await logActivity(context.userId, "create", "mukhi", String(rows[0]!.id), data.name);
    return { id: rows[0]!.id };
  });

export const adminListCategoriesFn = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    await requireAdmin(context.userId);
    return loadCategories(true);
  });

export const adminSaveCategoryFn = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(
    z.object({
      id: z.number().optional(),
      name: z.string().min(1),
      slug: z.string().min(1),
      description: z.string().optional(),
      image_url: z.string().optional(),
      display_order: z.number().optional(),
      published: z.boolean(),
    }),
  )
  .handler(async ({ context, data }) => {
    await requireAdmin(context.userId);
    const sql = await getSql();
    if (data.id) {
      await sql`
        update categories set name = ${data.name}, slug = ${data.slug},
          description = ${data.description ?? null}, image_url = ${data.image_url ?? null},
          display_order = ${data.display_order ?? 0}, published = ${data.published}
        where id = ${data.id}
      `;
      return { id: data.id };
    }
    const rows = await sql<{ id: number }>`
      insert into categories (name, slug, description, image_url, display_order, published)
      values (${data.name}, ${data.slug}, ${data.description ?? null}, ${data.image_url ?? null},
        ${data.display_order ?? 0}, ${data.published})
      returning id
    `;
    await logActivity(context.userId, "save", "category", String(rows[0]!.id), data.name);
    return { id: rows[0]!.id };
  });

export const adminListMediaFn = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    await requireAdmin(context.userId);
    const sql = await getSql();
    return sql<MediaItem>`
      select id, url, filename, mime_type, size_bytes, kind, alt, created_by, created_at::text as created_at
      from media order by id desc
    `;
  });

export const adminAddMediaFn = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(
    z.object({
      url: z.string().min(1),
      filename: z.string().optional(),
      mime_type: z.string().optional(),
      size_bytes: z.number().optional(),
      kind: z.enum(["image", "video"]),
      alt: z.string().optional(),
    }),
  )
  .handler(async ({ context, data }) => {
    await requireAdmin(context.userId);
    if (data.url.startsWith("data:") && data.url.length > 1_800_000) {
      return { ok: false as const, error: "File too large. Use a URL for large media." };
    }
    const allowed = ["image/jpeg", "image/png", "image/webp", "image/avif", "image/jpg", "video/mp4", "video/webm"];
    if (data.mime_type && !allowed.includes(data.mime_type) && !data.url.startsWith("http") && !data.url.startsWith("/")) {
      return { ok: false as const, error: "Unsupported file type." };
    }
    const sql = await getSql();
    const rows = await sql<{ id: number }>`
      insert into media (url, filename, mime_type, size_bytes, kind, alt, created_by)
      values (${data.url}, ${data.filename ?? null}, ${data.mime_type ?? null},
        ${data.size_bytes ?? null}, ${data.kind}, ${data.alt ?? null}, ${context.userId})
      returning id
    `;
    await logActivity(context.userId, "create", "media", String(rows[0]!.id), data.filename);
    return { ok: true as const, id: rows[0]!.id };
  });

export const adminDeleteMediaFn = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(z.object({ id: z.number() }))
  .handler(async ({ context, data }) => {
    await requireAdmin(context.userId);
    const sql = await getSql();
    await sql`delete from media where id = ${data.id}`;
    await logActivity(context.userId, "delete", "media", String(data.id));
    return { ok: true };
  });

export const adminSaveSettingsFn = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((data: Record<string, string>) => data)
  .handler(async ({ context, data }) => {
    await requireAdmin(context.userId);
    const sql = await getSql();
    for (const [key, value] of Object.entries(data)) {
      await sql`
        insert into settings (key, value, updated_at) values (${key}, ${value}, now())
        on conflict (key) do update set value = excluded.value, updated_at = now()
      `;
    }
    await logActivity(context.userId, "update", "settings", undefined, Object.keys(data).join(","));
    return { ok: true };
  });

export const adminListFaqsFn = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    await requireAdmin(context.userId);
    return loadFaqs(true);
  });

export const adminSaveFaqFn = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(
    z.object({
      id: z.number().optional(),
      question: z.string().min(4),
      answer: z.string().min(4),
      category: z.string().optional(),
      display_order: z.number().optional(),
      published: z.boolean(),
    }),
  )
  .handler(async ({ context, data }) => {
    await requireAdmin(context.userId);
    const sql = await getSql();
    if (data.id) {
      await sql`
        update faqs set question = ${data.question}, answer = ${data.answer},
          category = ${data.category ?? null}, display_order = ${data.display_order ?? 0},
          published = ${data.published}
        where id = ${data.id}
      `;
      return { id: data.id };
    }
    const rows = await sql<{ id: number }>`
      insert into faqs (question, answer, category, display_order, published)
      values (${data.question}, ${data.answer}, ${data.category ?? null}, ${data.display_order ?? 0}, ${data.published})
      returning id
    `;
    return { id: rows[0]!.id };
  });

export const adminDeleteFaqFn = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(z.object({ id: z.number() }))
  .handler(async ({ context, data }) => {
    await requireAdmin(context.userId);
    const sql = await getSql();
    await sql`delete from faqs where id = ${data.id}`;
    return { ok: true };
  });

export const adminListSectionsFn = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    await requireAdmin(context.userId);
    return loadSections();
  });

export const adminSaveSectionFn = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(
    z.object({
      id: z.number(),
      title: z.string().optional(),
      subtitle: z.string().optional(),
      body: z.string().optional(),
      media_url: z.string().optional(),
      cta_label: z.string().optional(),
      cta_href: z.string().optional(),
      enabled: z.boolean(),
    }),
  )
  .handler(async ({ context, data }) => {
    await requireAdmin(context.userId);
    const sql = await getSql();
    await sql`
      update homepage_sections set
        title = ${data.title ?? null}, subtitle = ${data.subtitle ?? null},
        body = ${data.body ?? null}, media_url = ${data.media_url ?? null},
        cta_label = ${data.cta_label ?? null}, cta_href = ${data.cta_href ?? null},
        enabled = ${data.enabled}
      where id = ${data.id}
    `;
    await logActivity(context.userId, "update", "homepage", String(data.id));
    return { ok: true };
  });

export const adminListMessagesFn = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    await requireAdmin(context.userId);
    const sql = await getSql();
    return sql<ContactMessage>`
      select id, name, email, phone, message, read, created_at::text as created_at
      from contact_messages order by created_at desc
    `;
  });

export const adminMarkMessageFn = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(z.object({ id: z.number(), read: z.boolean() }))
  .handler(async ({ context, data }) => {
    await requireAdmin(context.userId);
    const sql = await getSql();
    await sql`update contact_messages set read = ${data.read} where id = ${data.id}`;
    return { ok: true };
  });

export const adminDeleteMessageFn = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(z.object({ id: z.number() }))
  .handler(async ({ context, data }) => {
    await requireAdmin(context.userId);
    const sql = await getSql();
    await sql`delete from contact_messages where id = ${data.id}`;
    return { ok: true };
  });

export const adminListReviewsFn = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    await requireAdmin(context.userId);
    const sql = await getSql();
    return sql<Review>`
      select id, product_id, author_name, body, rating, published, created_at::text as created_at
      from reviews order by id desc
    `;
  });

export const adminSaveReviewFn = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(
    z.object({
      id: z.number().optional(),
      author_name: z.string().min(2),
      body: z.string().min(8),
      rating: z.number().min(1).max(5).optional(),
      product_id: z.number().nullable().optional(),
      published: z.boolean(),
    }),
  )
  .handler(async ({ context, data }) => {
    await requireAdmin(context.userId);
    const sql = await getSql();
    if (data.id) {
      await sql`
        update reviews set author_name = ${data.author_name}, body = ${data.body},
          rating = ${data.rating ?? null}, product_id = ${data.product_id ?? null},
          published = ${data.published}
        where id = ${data.id}
      `;
      return { id: data.id };
    }
    const rows = await sql<{ id: number }>`
      insert into reviews (author_name, body, rating, product_id, published)
      values (${data.author_name}, ${data.body}, ${data.rating ?? null}, ${data.product_id ?? null}, ${data.published})
      returning id
    `;
    return { id: rows[0]!.id };
  });

export const adminListSeoFn = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    await requireAdmin(context.userId);
    const sql = await getSql();
    return sql<SeoRow>`select * from seo_metadata order by path`;
  });

export const adminSaveSeoFn = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(
    z.object({
      path: z.string().min(1),
      title: z.string().optional(),
      description: z.string().optional(),
      og_image: z.string().optional(),
    }),
  )
  .handler(async ({ context, data }) => {
    await requireAdmin(context.userId);
    const sql = await getSql();
    await sql`
      insert into seo_metadata (path, title, description, og_image)
      values (${data.path}, ${data.title ?? null}, ${data.description ?? null}, ${data.og_image ?? null})
      on conflict (path) do update set
        title = excluded.title, description = excluded.description, og_image = excluded.og_image
    `;
    return { ok: true };
  });

export const adminListUsersFn = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    await requireAdmin(context.userId);
    const sql = await getSql();
    return sql<AdminUserRow>`
      select user_id, email, role, created_at::text as created_at from admin_users order by created_at
    `;
  });

export const adminAddUserFn = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(z.object({ user_id: z.string().min(1), email: z.string().optional(), role: z.string().optional() }))
  .handler(async ({ context, data }) => {
    const me = await requireAdmin(context.userId);
    if (me.role !== "owner") throw new ForbiddenError();
    const sql = await getSql();
    await sql`
      insert into admin_users (user_id, email, role)
      values (${data.user_id}, ${data.email ?? null}, ${data.role ?? "admin"})
      on conflict (user_id) do update set email = excluded.email, role = excluded.role
    `;
    return { ok: true };
  });

export const adminRemoveUserFn = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator(z.object({ user_id: z.string() }))
  .handler(async ({ context, data }) => {
    const me = await requireAdmin(context.userId);
    if (me.role !== "owner") throw new ForbiddenError();
    if (data.user_id === context.userId) return { ok: false, error: "You cannot remove yourself." };
    const sql = await getSql();
    await sql`delete from admin_users where user_id = ${data.user_id}`;
    return { ok: true };
  });

export const adminListActivityFn = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    await requireAdmin(context.userId);
    const sql = await getSql();
    return sql<ActivityRow>`
      select id, user_id, action, entity, entity_id, detail, created_at::text as created_at
      from admin_activity order by id desc limit 100
    `;
  });

export const getSitemapDataFn = createServerFn({ method: "GET" }).handler(async () => {
  const [products, mukhi, cats] = await Promise.all([
    loadProducts({ publishedOnly: true }),
    loadMukhi(),
    loadCategories(),
  ]);
  return {
    products: products.map((p) => p.slug),
    mukhi: mukhi.map((m) => m.slug),
    categories: cats.map((c) => c.slug),
  };
});
