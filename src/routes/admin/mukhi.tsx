import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { adminListMukhiFn, adminSaveMukhiFn } from "@/lib/server/fns";
import type { Mukhi } from "@/lib/data/types";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/mukhi")({ component: Page });

function Page() {
  const [rows, setRows] = useState<Mukhi[]>([]);
  const [edit, setEdit] = useState<Mukhi | null>(null);
  useEffect(() => {
    void adminListMukhiFn().then(setRows);
  }, []);

  async function save() {
    if (!edit) return;
    await adminSaveMukhiFn({
      data: {
        id: edit.id,
        slug: edit.slug,
        name: edit.name,
        mukhi_number: edit.mukhi_number,
        tagline: edit.tagline || "",
        description: edit.description || "",
        traditional_associations: edit.traditional_associations || "",
        physical_characteristics: edit.physical_characteristics || "",
        authenticity_info: edit.authenticity_info || "",
        deity: edit.deity || "",
        planet: edit.planet || "",
        hero_image_url: edit.hero_image_url || "",
        seo_title: edit.seo_title || "",
        seo_description: edit.seo_description || "",
        display_order: edit.display_order,
        published: edit.published,
        faq_json: edit.faq_json,
      },
    });
    toast.success("Mukhi saved — public page updated");
    setRows(await adminListMukhiFn());
    setEdit(null);
  }

  return (
    <div>
      <h1 className="font-display text-4xl">Mukhi pages</h1>
      <ul className="mt-6 divide-y divide-cream/10 rounded-xl border border-cream/10">
        {rows.map((m) => (
          <li key={m.id} className="flex items-center justify-between px-4 py-3">
            <span>{m.name}</span>
            <button type="button" className="text-gold" onClick={() => setEdit(m)}>
              Edit
            </button>
          </li>
        ))}
      </ul>
      {edit ? (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-obsidian/80 p-4">
          <div className="mx-auto max-w-2xl rounded-xl border border-cream/10 bg-charcoal p-6">
            <h2 className="font-display text-2xl">{edit.name}</h2>
            <div className="mt-4 space-y-3">
              <div>
                <Label>Name</Label>
                <Input value={edit.name} onChange={(e) => setEdit({ ...edit, name: e.target.value })} />
              </div>
              <div>
                <Label>Tagline</Label>
                <Input value={edit.tagline || ""} onChange={(e) => setEdit({ ...edit, tagline: e.target.value })} />
              </div>
              <div>
                <Label>Hero image URL</Label>
                <Input value={edit.hero_image_url || ""} onChange={(e) => setEdit({ ...edit, hero_image_url: e.target.value })} />
              </div>
              <div>
                <Label>Description</Label>
                <Textarea value={edit.description || ""} onChange={(e) => setEdit({ ...edit, description: e.target.value })} />
              </div>
              <div>
                <Label>Traditional associations</Label>
                <Textarea value={edit.traditional_associations || ""} onChange={(e) => setEdit({ ...edit, traditional_associations: e.target.value })} />
              </div>
              <div>
                <Label>Physical characteristics</Label>
                <Textarea value={edit.physical_characteristics || ""} onChange={(e) => setEdit({ ...edit, physical_characteristics: e.target.value })} />
              </div>
              <div>
                <Label>Authenticity</Label>
                <Textarea value={edit.authenticity_info || ""} onChange={(e) => setEdit({ ...edit, authenticity_info: e.target.value })} />
              </div>
              <div>
                <Label>SEO title</Label>
                <Input value={edit.seo_title || ""} onChange={(e) => setEdit({ ...edit, seo_title: e.target.value })} />
              </div>
              <div>
                <Label>SEO description</Label>
                <Input value={edit.seo_description || ""} onChange={(e) => setEdit({ ...edit, seo_description: e.target.value })} />
              </div>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={edit.published} onChange={(e) => setEdit({ ...edit, published: e.target.checked })} />
                Published
              </label>
            </div>
            <div className="mt-6 flex gap-3">
              <Button onClick={() => void save()}>Save</Button>
              <Button variant="outline" onClick={() => setEdit(null)}>
                Cancel
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
