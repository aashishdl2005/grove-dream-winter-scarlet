import { createFileRoute, Link } from "@tanstack/react-router";
import { getCategoriesFn, getMukhiIndexFn, getSettingsFn } from "@/lib/server/fns";
import { SiteShell } from "@/components/layout/site-shell";
import { Breadcrumb } from "@/components/breadcrumb";

export const Route = createFileRoute("/guide")({
  loader: async () => {
    const [settings, categories, mukhi] = await Promise.all([
      getSettingsFn(),
      getCategoriesFn(),
      getMukhiIndexFn(),
    ]);
    return { settings, categories, mukhi };
  },
  head: () => ({ meta: [{ title: "Rudraksha guide — NEPBEADS" }] }),
  component: Page,
});

function Page() {
  const { settings, categories, mukhi } = Route.useLoaderData();
  return (
    <SiteShell settings={settings} categories={categories} showFooterVideo={false}>
      <main className="mx-auto max-w-3xl px-5 py-16 md:px-10">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Guide" }]} />
        <h1 className="mt-8 font-display text-5xl text-cream">A short guide</h1>
        <div className="mt-8 space-y-5 text-sm leading-7 text-sand">
          <p>
            Start with five-mukhi if you want a daily bead. It is the common Himalayan seed, well understood, and the backbone of most malas. Rare counts are for collectors who already know why they want them.
          </p>
          <p>
            Size is personal. A 7 mm mala turns easily in the hand. A 20 mm pendant is a presence at the chest. We list millimetres; we do not guess your preference.
          </p>
          <p>
            Care: keep dry after wearing, avoid soap baths, oil very lightly if the surface looks thirsty. Do not boil or varnish.
          </p>
          <p>Traditional planet and deity lists are below as culture — not as a prescription.</p>
        </div>
        <ul className="mt-10 divide-y divide-cream/10 border-y border-cream/10">
          {mukhi.filter((m) => m.mukhi_number).map((m) => (
            <li key={m.id} className="flex items-center justify-between py-3 text-sm">
              <Link to="/rudraksha/$mukhi" params={{ mukhi: m.slug }} className="text-cream hover:text-gold">
                {m.name}
              </Link>
              <span className="text-muted">{m.deity}</span>
            </li>
          ))}
        </ul>
      </main>
    </SiteShell>
  );
}
