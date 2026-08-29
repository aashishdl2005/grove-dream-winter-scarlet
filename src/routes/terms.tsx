import { createFileRoute } from "@tanstack/react-router";
import { getCategoriesFn, getSettingsFn } from "@/lib/server/fns";
import { ProsePage } from "@/components/prose-page";

export const Route = createFileRoute("/terms")({
  loader: async () => {
    const [settings, categories] = await Promise.all([getSettingsFn(), getCategoriesFn()]);
    return { settings, categories };
  },
  head: () => ({ meta: [{ title: "Terms — NEPBEADS" }] }),
  component: Page,
});

function Page() {
  const { settings, categories } = Route.useLoaderData();
  return (
    <ProsePage settings={settings} categories={categories} title="Terms">
      <p>Listings are invitations to inquire, not binding offers until we confirm a bead in writing on WhatsApp or email.</p>
      <p>Descriptions of traditional associations are cultural. They are not warranties of health, wealth, legal, or spiritual outcomes.</p>
      <p>Photographs show the type of piece; rare beads are sold from the photographs we send you at the time of inquiry.</p>
      <p>Governing conversations: Kathmandu, Nepal. If a term cannot be enforced, the rest still apply.</p>
    </ProsePage>
  );
}
