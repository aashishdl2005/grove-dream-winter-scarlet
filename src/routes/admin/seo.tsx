import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { adminListSeoFn, adminSaveSeoFn } from "@/lib/server/fns";
import type { SeoRow } from "@/lib/data/types";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/seo")({ component: Page });

function Page() {
  const [rows, setRows] = useState<SeoRow[]>([]);
  const [path, setPath] = useState("/");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  useEffect(() => {
    void adminListSeoFn().then(setRows);
  }, []);

  return (
    <div>
      <h1 className="font-display text-4xl">SEO</h1>
      <form
        className="mt-6 max-w-xl space-y-3"
        onSubmit={async (e) => {
          e.preventDefault();
          await adminSaveSeoFn({ data: { path, title, description } });
          toast.success("SEO saved");
          setRows(await adminListSeoFn());
        }}
      >
        <div>
          <Label>Path</Label>
          <Input value={path} onChange={(e) => setPath(e.target.value)} />
        </div>
        <div>
          <Label>Title</Label>
          <Input value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>
        <div>
          <Label>Description</Label>
          <Input value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>
        <Button type="submit">Save</Button>
      </form>
      <ul className="mt-8 divide-y divide-cream/10 text-sm">
        {rows.map((r) => (
          <li key={r.id} className="py-3">
            <p className="text-gold">{r.path}</p>
            <p>{r.title}</p>
            <p className="text-muted">{r.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
