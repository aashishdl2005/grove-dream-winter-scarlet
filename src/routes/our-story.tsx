import { createFileRoute } from "@tanstack/react-router";
import { getCategoriesFn, getSettingsFn } from "@/lib/server/fns";
import { SiteShell } from "@/components/layout/site-shell";
import { Breadcrumb } from "@/components/breadcrumb";

export const Route = createFileRoute("/our-story")({
  loader: async () => {
    const [settings, categories] = await Promise.all([getSettingsFn(), getCategoriesFn()]);
    return { settings, categories };
  },
  head: () => ({ meta: [{ title: "Our story — NEPBEADS" }] }),
  component: Page,
});

function Page() {
  const { settings, categories } = Route.useLoaderData();
  return (
    <SiteShell settings={settings} categories={categories}>
      <main>
        <section className="relative min-h-[48vh]">
          <img src="/images/forest.jpg" alt="Himalayan forest" className="absolute inset-0 h-full w-full object-cover opacity-50" />
          <div className="absolute inset-0 bg-obsidian/60" />
          <div className="relative z-10 mx-auto flex min-h-[48vh] max-w-3xl flex-col justify-end px-6 py-16">
            <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Our story" }]} />
            <h1 className="mt-6 font-display text-5xl text-cream">The sacred forest</h1>
          </div>
        </section>
        <article className="mx-auto max-w-3xl space-y-5 px-6 py-16 text-sm leading-7 text-sand">
          <p>
            Rudraksha trees prefer mist, slope and time. In Nepal the fruit is gathered when it falls, not stripped from a living branch for speed. The seed is cleaned, dried, and only then does anyone count the faces.
          </p>
          <p>
            We work with people who have done this for years. They know a Nepali five-mukhi from an Indonesian cousin by weight and groove. They refuse a bead that has been sawn to invent a rarer count.
          </p>
          <p>
            Nepbeads exists to put those seeds in front of you without a carnival of claims. The Himalaya does not need a slogan. The bead does not need a miracle attached to the invoice.
          </p>
          <p>
            If you visit Kathmandu, write ahead. The drawer is small on purpose.
          </p>
        </article>
      </main>
    </SiteShell>
  );
}
