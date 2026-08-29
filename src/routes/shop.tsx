import { createFileRoute } from "@tanstack/react-router";
import { getCategoriesFn, getProductsFn, getSettingsFn } from "@/lib/server/fns";
import { CatalogPage } from "@/components/catalog-page";

type ShopSearch = { q?: string };

export const Route = createFileRoute("/shop")({
  validateSearch: (s: Record<string, unknown>): ShopSearch => ({
    q: typeof s.q === "string" ? s.q : undefined,
  }),
  loaderDeps: ({ search }) => ({ q: search.q }),
  loader: async ({ deps }) => {
    const [settings, categories, products] = await Promise.all([
      getSettingsFn(),
      getCategoriesFn(),
      getProductsFn({ data: { search: deps.q } }),
    ]);
    return { settings, categories, products, q: deps.q };
  },
  head: () => ({ meta: [{ title: "Shop Rudraksha — NEPBEADS" }] }),
  component: ShopPage,
});

function ShopPage() {
  const { settings, categories, products, q } = Route.useLoaderData();
  return (
    <CatalogPage
      settings={settings}
      categories={categories}
      title={q ? `Search: ${q}` : "The shop"}
      eyebrow="All listings"
      body="Every published bead, mala and bracelet. Prices are a starting point — confirm availability on WhatsApp."
      products={products}
      crumbs={[{ label: "Home", href: "/" }, { label: "Shop" }]}
    />
  );
}
