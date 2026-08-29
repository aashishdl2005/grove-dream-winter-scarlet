import { createFileRoute } from "@tanstack/react-router";
import { getCategoriesFn, getSettingsFn } from "@/lib/server/fns";
import { ProsePage } from "@/components/prose-page";

export const Route = createFileRoute("/shipping")({
  loader: async () => {
    const [settings, categories] = await Promise.all([getSettingsFn(), getCategoriesFn()]);
    return { settings, categories };
  },
  head: () => ({ meta: [{ title: "Shipping — NEPBEADS" }] }),
  component: Page,
});

function Page() {
  const { settings, categories } = Route.useLoaderData();
  return (
    <ProsePage settings={settings} categories={categories} title="Shipping">
      <p>We pack from Kathmandu. Courier and timing depend on destination and the season. We will quote a route when you confirm a bead.</p>
      <p>Beads are wrapped to protect the surface. Malas are coiled so knots are not crushed.</p>
      <p>Customs, duties and local taxes are the receiver’s responsibility unless we agree otherwise in writing.</p>
      <p>Tracking is shared when the courier provides it. Weather and strikes can delay mountain and air routes — we will say so if we know.</p>
    </ProsePage>
  );
}
