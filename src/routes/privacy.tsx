import { createFileRoute } from "@tanstack/react-router";
import { getCategoriesFn, getSettingsFn } from "@/lib/server/fns";
import { ProsePage } from "@/components/prose-page";

export const Route = createFileRoute("/privacy")({
  loader: async () => {
    const [settings, categories] = await Promise.all([getSettingsFn(), getCategoriesFn()]);
    return { settings, categories };
  },
  head: () => ({ meta: [{ title: "Privacy — NEPBEADS" }] }),
  component: Page,
});

function Page() {
  const { settings, categories } = Route.useLoaderData();
  return (
    <ProsePage settings={settings} categories={categories} title="Privacy">
      <p>We collect the name, email, phone and message you send through the contact form, and the account details of administrators who sign in.</p>
      <p>Contact messages are stored so we can reply. We do not sell lists. WhatsApp conversations follow WhatsApp’s own terms once you leave this site.</p>
      <p>Session cookies are used for administrator sign-in. The public catalogue does not require an account.</p>
      <p>To ask about data we hold, write to {settings.contact_email || "the house"}.</p>
    </ProsePage>
  );
}
