import { createFileRoute } from "@tanstack/react-router";
import { getCategoriesFn, getSettingsFn } from "@/lib/server/fns";
import { ProsePage } from "@/components/prose-page";

export const Route = createFileRoute("/about")({
  loader: async () => {
    const [settings, categories] = await Promise.all([getSettingsFn(), getCategoriesFn()]);
    return { settings, categories };
  },
  head: () => ({ meta: [{ title: "About — NEPBEADS" }] }),
  component: Page,
});

function Page() {
  const { settings, categories } = Route.useLoaderData();
  return (
    <ProsePage settings={settings} categories={categories} title="About Nepbeads" eyebrow="The house">
      <p>
        Nepbeads is a small Kathmandu house for authentic Nepali Rudraksha. We buy from collectors who know the fruit, the drying, and the difference between a natural cleft and a tool mark.
      </p>
      <p>
        We do not run a cart. A listing is an invitation to write on WhatsApp. You will receive current photographs, size, and whether the bead is still in the drawer.
      </p>
      <p>
        Traditional stories — deities, planets, qualities — are part of Himalayan Shaiva culture. We repeat them as culture. We do not sell health, wealth, or guaranteed spiritual results.
      </p>
      <p>
        If you want a bead that looks like a catalogue fantasy, we are the wrong house. If you want a seed that grew on a slope in Nepal, we will try to find it.
      </p>
    </ProsePage>
  );
}
