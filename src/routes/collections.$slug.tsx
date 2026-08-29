import { createFileRoute, notFound } from "@tanstack/react-router";
import { getCollectionFn, getCategoriesFn, getSettingsFn } from "@/lib/server/fns";
import { CatalogPage } from "@/components/catalog-page";

export const Route = createFileRoute("/collections/$slug")({
  loader: async ({ params }) => {
    const [{ category, products }, settings, categories] = await Promise.all([
      getCollectionFn({ data: { slug: params.slug } }),
      getSettingsFn(),
      getCategoriesFn(),
    ]);
    if (!category) throw notFound();
    return { category, products, settings, categories };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.category.name ?? "Collection"} — NEPBEADS` },
      { name: "description", content: loaderData?.category.description ?? "" },
    ],
  }),
  component: CollectionSlugPage,
});

function CollectionSlugPage() {
  const { category, products, settings, categories } = Route.useLoaderData();
  return (
    <CatalogPage
      settings={settings}
      categories={categories}
      title={category.name}
      body={category.description ?? undefined}
      products={products}
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Collections", href: "/collections" },
        { label: category.name },
      ]}
    />
  );
}
