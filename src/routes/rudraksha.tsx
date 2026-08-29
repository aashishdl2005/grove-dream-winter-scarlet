import { createFileRoute } from "@tanstack/react-router";
import { getCategoriesFn, getMukhiIndexFn, getSettingsFn } from "@/lib/server/fns";
import { SiteShell } from "@/components/layout/site-shell";
import { MukhiCard } from "@/components/product/mukhi-card";
import { Breadcrumb } from "@/components/breadcrumb";
import { WhatsAppButton } from "@/components/whatsapp-button";

export const Route = createFileRoute("/rudraksha")({
  loader: async () => {
    const [settings, categories, mukhi] = await Promise.all([
      getSettingsFn(),
      getCategoriesFn(),
      getMukhiIndexFn(),
    ]);
    return { settings, categories, mukhi };
  },
  head: () => ({
    meta: [
      { title: "Rudraksha Mukhi — NEPBEADS" },
      { name: "description", content: "1 Mukhi to 21 Mukhi, Gauri Shankar, Ganesh, Garbha Gauri and Trijuti." },
    ],
  }),
  component: Page,
});

function Page() {
  const { settings, categories, mukhi } = Route.useLoaderData();
  const numbered = mukhi.filter((m) => m.mukhi_number !== null);
  const special = mukhi.filter((m) => m.mukhi_number === null);
  return (
    <SiteShell settings={settings} categories={categories}>
      <main className="mx-auto max-w-[1280px] px-5 py-16 md:px-10">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Rudraksha" }]} />
        <h1 className="mt-8 font-display text-5xl text-cream md:text-6xl">Divine lineage</h1>
        <p className="mt-4 max-w-2xl text-sand leading-7">
          Each mukhi is a natural cleft count. Tradition later mapped faces to stories and planets. We describe both the seed and the story — and we do not sell results.
        </p>
        <div className="mt-12 grid gap-4 md:grid-cols-4">
          {numbered.map((m, i) => (
            <MukhiCard key={m.id} mukhi={m} featured={i === 4} />
          ))}
        </div>
        <h2 className="mt-20 font-display text-4xl text-cream">Joined and formed</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {special.map((m) => (
            <MukhiCard key={m.id} mukhi={m} />
          ))}
        </div>
        <div className="mt-16">
          <WhatsAppButton
            number={settings.whatsapp_number || ""}
            text="Hello Nepbeads, I would like guidance on choosing a mukhi."
          />
        </div>
      </main>
    </SiteShell>
  );
}
