import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { adminListCategoriesFn, adminSaveCategoryFn } from "@/lib/server/fns";
import type { Category } from "@/lib/data/types";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { slugify } from "@/lib/utils";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/categories")({ component: Page });

function Page() {
  const [rows, setRows] = useState<Category[]>([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  useEffect(() => {
    void adminListCategoriesFn().then(setRows);
  }, []);

  return (
    <div>
      <h1 className="font-display text-4xl">Categories</h1>
      <form
        className="mt-6 max-w-lg space-y-3 rounded-xl border border-cream/10 bg-surface p-4"
        onSubmit={async (e) => {
          e.preventDefault();
          await adminSaveCategoryFn({
            data: { name, slug: slugify(name), description, image_url: image, published: true, display_order: rows.length + 1 },
          });
          toast.success("Category saved");
          setRows(await adminListCategoriesFn());
          setName("");
          setDescription("");
          setImage("");
        }}
      >
        <div>
          <Label>Name</Label>
          <Input value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div>
          <Label>Description</Label>
          <Textarea value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>
        <div>
          <Label>Image URL</Label>
          <Input value={image} onChange={(e) => setImage(e.target.value)} />
        </div>
        <Button type="submit">Add category</Button>
      </form>
      <ul className="mt-8 divide-y divide-cream/10">
        {rows.map((c) => (
          <li key={c.id} className="flex justify-between py-3">
            <span>{c.name}</span>
            <span className="text-muted">{c.slug}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
