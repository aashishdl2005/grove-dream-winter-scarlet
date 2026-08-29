# NEPBEADS

Authentic Nepali Rudraksha house — a product showcase and WhatsApp inquiry site with a full administrator CMS.

This project runs on **TanStack Start** (Vite) so it can be previewed and deployed on the Grok App Builder / Vercel path. The public experience, catalogue, admin CMS, and WhatsApp flow match a production storefront.

## Stack

- React 19, TypeScript, TanStack Start / Router / Query
- Tailwind CSS v4, Radix / shadcn-style UI, Lucide, Motion
- PostgreSQL via `@/lib/db` (Neon in production, PGLite in preview)
- Better Auth (Google, X, email/password) for administrators
- WhatsApp inquiry (no cart, no payment)

## Preview / local

The platform starts the app for you. Administrators sign in at `/admin/login`. The first successful sign-in becomes the owner.

## Database

Schema lives in `migrations/`:

- `0001_auth.sql` — Better Auth tables
- `0002_schema.sql` — catalogue, CMS, contact, settings

On first run the catalogue is seeded (mukhi 1–21, special forms, products, FAQs, homepage, settings).

## Environment (deployed)

The host injects these. Do not commit secrets.

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Neon / Postgres connection |
| Auth client credentials | Injected with the app |
| Optional cloud media URLs | Stored in Settings / Media, not in code |

WhatsApp number is **not** an env var in the UI — it is stored in `settings.whatsapp_number` and edited in Admin → Settings.

## Admin

1. Open `/admin/login`
2. Create an email/password account **or** continue with Google / X
3. The first signed-in user is stored as `owner` in `admin_users`
4. Later users must be added under Admin users (owner only)

### What you can change

- **Products** — name, slug, SKU, category, mukhi, copy, prices, stock, images, video, SEO, publish
- **Mukhi pages** — all 1–21 plus Gauri Shankar, Ganesh, Garbha Gauri, Trijuti, malas
- **Categories / collections**
- **Media** — URL or small image upload; copy URL into products
- **Videos** — hero and footer MP4/WEBM URLs, posters, mobile stills, enable/disable
- **Homepage** — section titles and bodies
- **FAQ, SEO, messages, settings, admin users, activity**

Public pages read the same database. Saving in admin is enough; no code edit.

## WhatsApp

Every product, mukhi, collection, contact page and the floating button builds:

```
Hello Nepbeads,
I am interested in [PRODUCT NAME].
Please provide more details.
Product URL:
[PRODUCT URL]
Thank you.
```

Change the number in Admin → Settings (`whatsapp_number`, digits with country code, e.g. `97798…`).

## Hero and footer video

Admin → Videos:

- `hero_video_url` / `footer_video_url`
- posters and mobile fallback images
- `*_enabled` = `true` or `false`

Use a cloud URL (Vercel Blob, Cloudinary, Mux, etc.). Large files should not be committed to git.

## SEO

Unique titles and descriptions on key routes. Product JSON-LD includes name, image, brand, offers, availability, price. `/sitemap.xml` and `/robots.txt` are generated. Admin → SEO can override path metadata.

## Vercel

`vite.config.ts` already uses the Nitro Vercel preset. Deploy the repo; provision Postgres; set `DATABASE_URL`. Migrations run on `npm run build`.

Custom domain: attach it in the Vercel project, then keep WhatsApp and canonical URLs consistent with that host.

## Troubleshooting

- Empty catalogue after a preview restart: PGLite is in-memory; seed runs again automatically.
- Cannot access admin: sign in first; if another user already became owner, they must add your user id.
- Video silent on mobile: expected (muted autoplay). Mobile uses the fallback image when configured.
- Image upload rejected: host large files and paste the URL.

## Quality

```
npm run typecheck
npm run build
```
