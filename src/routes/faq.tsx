import { createFileRoute } from "@tanstack/react-router";
import { getCategoriesFn, getFaqsFn, getSettingsFn } from "@/lib/server/fns";
import { SiteShell } from "@/components/layout/site-shell";
import { FaqList } from "@/components/faq-list";
import { Breadcrumb } from "@/components/breadcrumb";

export const Route = createFileRoute("/faq")({
  loader: async () => {
    const [settings, categories, faqs] = await Promise.all([
      getSettingsFn(),
      getCategoriesFn(),
      getFaqsFn(),
    ]);
    return { settings, categories, faqs };
  },
  head: () => ({ meta: [{ title: "FAQ — NEPBEADS" }] }),
  component: Page,
});

function Page() {
  const { settings, categories, faqs } = Route.useLoaderData();
  return (
    <SiteShell settings={settings} categories={categories} showFooterVideo={false}>
      <main className="mx-auto max-w-3xl px-5 py-16 md:px-10">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "FAQ" }]} />
        <h1 className="mt-8 font-display text-5xl text-cream">Questions</h1>
        <div className="mt-10">
          <FaqList items={faqs} />
        </div>
      </main>
    </SiteShell>
  );
}
