import { createFileRoute } from "@tanstack/react-router";
import { getCategoriesFn, getSettingsFn } from "@/lib/server/fns";
import { ProsePage } from "@/components/prose-page";

export const Route = createFileRoute("/authenticity")({
  loader: async () => {
    const [settings, categories] = await Promise.all([getSettingsFn(), getCategoriesFn()]);
    return { settings, categories };
  },
  head: () => ({ meta: [{ title: "Authenticity — NEPBEADS" }] }),
  component: Page,
});

function Page() {
  const { settings, categories } = Route.useLoaderData();
  return (
    <ProsePage settings={settings} categories={categories} title="Authenticity" eyebrow="How we look">
      <p>We look at three things before a bead is listed.</p>
      <p>
        <strong className="text-cream">Faces.</strong> Mukhi are natural grooves from pole to pole. A cut line, a filled crack, or a glued pair is not a mukhi. Higher counts are counted twice, from both ends.
      </p>
      <p>
        <strong className="text-cream">Origin.</strong> Nepali beads are typically larger and more deeply grooved. If a piece is not from Nepal, the listing says so. We do not relabel Indonesian beads as Nepali.
      </p>
      <p>
        <strong className="text-cream">Condition.</strong> We describe chips, drilled holes, oiling and repairs. A perfect photograph of a damaged bead is still a damaged bead.
      </p>
      <p>
        We do not invent laboratory theatre. If you need an independent X-ray, say so on WhatsApp and we will discuss what is possible for that piece.
      </p>
      <p>We will not sell: plastic, dyed seeds, carved one-mukhi, or assembled Gauri Shankar.</p>
    </ProsePage>
  );
}
