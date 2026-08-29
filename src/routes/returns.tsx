import { createFileRoute } from "@tanstack/react-router";
import { getCategoriesFn, getSettingsFn } from "@/lib/server/fns";
import { ProsePage } from "@/components/prose-page";

export const Route = createFileRoute("/returns")({
  loader: async () => {
    const [settings, categories] = await Promise.all([getSettingsFn(), getCategoriesFn()]);
    return { settings, categories };
  },
  head: () => ({ meta: [{ title: "Returns — NEPBEADS" }] }),
  component: Page,
});

function Page() {
  const { settings, categories } = Route.useLoaderData();
  return (
    <ProsePage settings={settings} categories={categories} title="Returns">
      <p>If a bead is not as described, write within seven days of delivery with photographs. We will compare them to the listing and the images we sent you.</p>
      <p>We do not take back beads that have been worn, oiled, drilled further, or gifted, except where we made an error in the description.</p>
      <p>Return shipping for a genuine error is discussed case by case. Return shipping for a change of mind is yours.</p>
    </ProsePage>
  );
}
