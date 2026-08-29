import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { adminListSectionsFn, adminSaveSectionFn } from "@/lib/server/fns";
import type { HomepageSection } from "@/lib/data/types";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/homepage")({ component: Page });

function Page() {
  const [rows, setRows] = useState<HomepageSection[]>([]);
  useEffect(() => {
    void adminListSectionsFn().then(setRows);
  }, []);

  return (
    <div>
      <h1 className="font-display text-4xl">Homepage</h1>
      <p className="mt-2 text-sm text-sand">Edit section copy. Disable a block to hide it on the public site.</p>
      <div className="mt-8 space-y-6">
        {rows.map((s, idx) => (
          <form
            key={s.id}
            className="rounded-xl border border-cream/10 bg-surface p-4"
            onSubmit={async (e) => {
              e.preventDefault();
              await adminSaveSectionFn({
                data: {
                  id: s.id,
                  title: s.title || "",
                  subtitle: s.subtitle || "",
                  body: s.body || "",
                  media_url: s.media_url || "",
                  cta_label: s.cta_label || "",
                  cta_href: s.cta_href || "",
                  enabled: s.enabled,
                },
              });
              toast.success(`${s.key} saved`);
            }}
          >
            <p className="text-[11px] uppercase tracking-widest text-gold">{s.key}</p>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              <div>
                <Label>Title</Label>
                <Input value={s.title || ""} onChange={(e) => setRows(patch(rows, idx, { title: e.target.value }))} />
              </div>
              <div>
                <Label>Media URL</Label>
                <Input value={s.media_url || ""} onChange={(e) => setRows(patch(rows, idx, { media_url: e.target.value }))} />
              </div>
              <div className="md:col-span-2">
                <Label>Subtitle</Label>
                <Input value={s.subtitle || ""} onChange={(e) => setRows(patch(rows, idx, { subtitle: e.target.value }))} />
              </div>
              <div className="md:col-span-2">
                <Label>Body</Label>
                <Textarea value={s.body || ""} onChange={(e) => setRows(patch(rows, idx, { body: e.target.value }))} />
              </div>
              <div>
                <Label>CTA label</Label>
                <Input value={s.cta_label || ""} onChange={(e) => setRows(patch(rows, idx, { cta_label: e.target.value }))} />
              </div>
              <div>
                <Label>CTA href</Label>
                <Input value={s.cta_href || ""} onChange={(e) => setRows(patch(rows, idx, { cta_href: e.target.value }))} />
              </div>
            </div>
            <label className="mt-3 flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={s.enabled}
                onChange={(e) => setRows(patch(rows, idx, { enabled: e.target.checked }))}
              />
              Enabled
            </label>
            <Button type="submit" className="mt-4" size="sm">
              Save section
            </Button>
          </form>
        ))}
      </div>
    </div>
  );
}

function patch(rows: HomepageSection[], idx: number, part: Partial<HomepageSection>) {
  return rows.map((r, i) => (i === idx ? { ...r, ...part } : r));
}
