import { createFileRoute } from "@tanstack/react-router";
import { getCategoriesFn, getProductsFn, getSettingsFn } from "@/lib/server/fns";
import { CatalogPage } from "@/components/catalog-page";

export const Route = createFileRoute("/premium-rudraksha")({
  loader: async () => {
    const [settings, categories, products] = await Promise.all([
      getSettingsFn(),
      getCategoriesFn(),
      getProductsFn({ data: { categorySlug: "premium-rudraksha" } }),
    ]);
    return { settings, categories, products };
  },
  head: () => ({ meta: [{ title: "Premium Rudraksha — NEPBEADS" }] }),
  component: Page,
});

function Page() {
  const d = Route.useLoaderData();
  return (
    <CatalogPage
      {...d}
      title="Premium Rudraksha"
      body="Larger, well-defined Nepali beads reserved for collectors who value presence and proportion."
      crumbs={[{ label: "Home", href: "/" }, { label: "Premium Rudraksha" }]}
    />
  );
}
