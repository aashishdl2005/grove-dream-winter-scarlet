import { createFileRoute, Link } from "@tanstack/react-router";
import { getCategoriesFn, getSettingsFn } from "@/lib/server/fns";
import { SiteShell } from "@/components/layout/site-shell";
import { Breadcrumb } from "@/components/breadcrumb";

export const Route = createFileRoute("/collections")({
  loader: async () => {
    const [settings, categories] = await Promise.all([getSettingsFn(), getCategoriesFn()]);
    return { settings, categories };
  },
  head: () => ({ meta: [{ title: "Collections — NEPBEADS" }] }),
  component: CollectionsPage,
});

function CollectionsPage() {
  const { settings, categories } = Route.useLoaderData();
  return (
    <SiteShell settings={settings} categories={categories}>
      <main className="mx-auto max-w-[1280px] px-5 py-16 md:px-10">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Collections" }]} />
        <h1 className="mt-8 font-display text-5xl text-cream">Collections</h1>
        <p className="mt-4 max-w-xl text-sand">Beads, malas, bracelets, premium and rare forms — arranged so you can walk the house without a cart.</p>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {categories.map((c) => (
            <Link
              key={c.slug}
              to="/collections/$slug"
              params={{ slug: c.slug }}
              className="group relative min-h-64 overflow-hidden rounded-xl"
            >
              {c.image_url ? (
                <img src={c.image_url} alt="" className="absolute inset-0 h-full w-full object-cover opacity-60 transition-transform duration-500 group-hover:scale-105" />
              ) : null}
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent" />
              <div className="relative z-10 flex h-full flex-col justify-end p-8">
                <h2 className="font-display text-4xl text-cream">{c.name}</h2>
                <p className="mt-2 text-sm text-sand">{c.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </SiteShell>
  );
}
