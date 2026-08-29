import { createFileRoute } from "@tanstack/react-router";
import { getCategoriesFn, getProductsFn, getSettingsFn } from "@/lib/server/fns";
import { CatalogPage } from "@/components/catalog-page";

export const Route = createFileRoute("/malas")({
  loader: async () => {
    const [settings, categories, products] = await Promise.all([
      getSettingsFn(),
      getCategoriesFn(),
      getProductsFn({ data: { categorySlug: "malas" } }),
    ]);
    return { settings, categories, products };
  },
  head: () => ({ meta: [{ title: "Rudraksha Malas — NEPBEADS" }] }),
  component: Page,
});

function Page() {
  const d = Route.useLoaderData();
  return (
    <CatalogPage
      {...d}
      title="Malas"
      eyebrow="Japa"
      body="Knotted strands of Nepali Rudraksha for counting and wearing. Confirm meru and bead size on WhatsApp."
      crumbs={[{ label: "Home", href: "/" }, { label: "Malas" }]}
    />
  );
}
