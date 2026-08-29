import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { getCategoriesFn, getSettingsFn, submitContactFn } from "@/lib/server/fns";
import { SiteShell } from "@/components/layout/site-shell";
import { Breadcrumb } from "@/components/breadcrumb";
import { Input, Label, Textarea } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  loader: async () => {
    const [settings, categories] = await Promise.all([getSettingsFn(), getCategoriesFn()]);
    return { settings, categories };
  },
  head: () => ({ meta: [{ title: "Contact — NEPBEADS" }] }),
  component: Page,
});

function Page() {
  const { settings, categories } = Route.useLoaderData();
  const [pending, setPending] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    setPending(true);
    try {
      const res = await submitContactFn({
        data: {
          name: String(fd.get("name") || ""),
          email: String(fd.get("email") || ""),
          phone: String(fd.get("phone") || ""),
          message: String(fd.get("message") || ""),
          website: honeypot,
        },
      });
      if (!res.ok) {
        toast.error(res.error || "Could not send");
        return;
      }
      toast.success("Message received. We will reply by email or WhatsApp.");
      form.reset();
    } catch {
      toast.error("Could not send. Try WhatsApp.");
    } finally {
      setPending(false);
    }
  }

  return (
    <SiteShell settings={settings} categories={categories} showFooterVideo={false}>
      <main className="mx-auto grid max-w-[1280px] gap-12 px-5 py-16 md:grid-cols-2 md:px-10">
        <div>
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
          <h1 className="mt-8 font-display text-5xl text-cream">Write to the house</h1>
          <p className="mt-4 text-sand leading-7">
            A short note is enough. For a specific bead, WhatsApp is faster — we can send photographs the same day.
          </p>
          <dl className="mt-8 space-y-3 text-sm text-sand">
            <div>
              <dt className="text-[11px] uppercase tracking-[0.16em] text-muted">Email</dt>
              <dd>{settings.contact_email}</dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.16em] text-muted">Phone</dt>
              <dd>{settings.contact_phone}</dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.16em] text-muted">Address</dt>
              <dd>{settings.address}</dd>
            </div>
          </dl>
          <div className="mt-8">
            <WhatsAppButton
              number={settings.whatsapp_number || ""}
              text="Hello Nepbeads, I would like to get in touch."
            />
          </div>
        </div>
        <form onSubmit={onSubmit} className="rounded-xl border border-cream/10 bg-surface p-6">
          <div className="hidden" aria-hidden>
            <input tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
          </div>
          <div>
            <Label htmlFor="name">Name</Label>
            <Input id="name" name="name" required minLength={2} />
          </div>
          <div className="mt-4">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" required />
          </div>
          <div className="mt-4">
            <Label htmlFor="phone">Phone</Label>
            <Input id="phone" name="phone" />
          </div>
          <div className="mt-4">
            <Label htmlFor="message">Message</Label>
            <Textarea id="message" name="message" required minLength={10} />
          </div>
          <Button type="submit" className="mt-6 w-full" disabled={pending}>
            {pending ? "Sending" : "Send message"}
          </Button>
        </form>
      </main>
    </SiteShell>
  );
}
