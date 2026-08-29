import { createFileRoute } from "@tanstack/react-router";
import { getCategoriesFn, getProductsFn, getSettingsFn } from "@/lib/server/fns";
import { CatalogPage } from "@/components/catalog-page";

export const Route = createFileRoute("/rare-rudraksha")({
  loader: async () => {
    const [settings, categories, products] = await Promise.all([
      getSettingsFn(),
      getCategoriesFn(),
      getProductsFn({ data: { categorySlug: "rare-rudraksha" } }),
    ]);
    return { settings, categories, products };
  },
  head: () => ({ meta: [{ title: "Rare Rudraksha — NEPBEADS" }] }),
  component: Page,
});

function Page() {
  const d = Route.useLoaderData();
  return (
    <CatalogPage
      {...d}
      title="Rare Rudraksha"
      body="Uncommon mukhi counts and naturally joined forms. Stock is thin by nature — inquire before you travel."
      crumbs={[{ label: "Home", href: "/" }, { label: "Rare Rudraksha" }]}
    />
  );
}
