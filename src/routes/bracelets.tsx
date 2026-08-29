import { createFileRoute } from "@tanstack/react-router";
import { getCategoriesFn, getProductsFn, getSettingsFn } from "@/lib/server/fns";
import { CatalogPage } from "@/components/catalog-page";

export const Route = createFileRoute("/bracelets")({
  loader: async () => {
    const [settings, categories, products] = await Promise.all([
      getSettingsFn(),
      getCategoriesFn(),
      getProductsFn({ data: { categorySlug: "bracelets" } }),
    ]);
    return { settings, categories, products };
  },
  head: () => ({ meta: [{ title: "Rudraksha Bracelets — NEPBEADS" }] }),
  component: Page,
});

function Page() {
  const d = Route.useLoaderData();
  return (
    <CatalogPage
      {...d}
      title="Bracelets"
      body="Wrist malas sized for daily wear. Tell us your wrist measurement when you write."
      crumbs={[{ label: "Home", href: "/" }, { label: "Bracelets" }]}
    />
  );
}
