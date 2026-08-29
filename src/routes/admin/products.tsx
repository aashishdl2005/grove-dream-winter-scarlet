import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  adminDeleteProductFn,
  adminListCategoriesFn,
  adminListMukhiFn,
  adminListProductsFn,
  adminSaveProductFn,
} from "@/lib/server/fns";
import type { Category, Mukhi, Product } from "@/lib/data/types";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { slugify } from "@/lib/utils";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/products")({ component: ProductsAdmin });

function emptyForm(): {
  id?: number;
  name: string;
  slug: string;
  sku: string;
  category_id: number | null;
  mukhi_id: number | null;
  description: string;
  price: number;
  old_price: number | null;
  stock: number;
  featured: boolean;
  published: boolean;
  size_label: string;
  weight_label: string;
  origin: string;
  authenticity_info: string;
  video_url: string;
  display_order: number;
  seo_title: string;
  seo_description: string;
  images: { url: string; alt?: string }[];
} {
  return {
    name: "",
    slug: "",
    sku: "",
    category_id: null,
    mukhi_id: null,
    description: "",
    price: 0,
    old_price: null,
    stock: 0,
    featured: false,
    published: true,
    size_label: "",
    weight_label: "",
    origin: "Nepal",
    authenticity_info: "",
    video_url: "",
    display_order: 0,
    seo_title: "",
    seo_description: "",
    images: [{ url: "" }],
  };
}

function ProductsAdmin() {
  const [rows, setRows] = useState<Product[]>([]);
  const [cats, setCats] = useState<Category[]>([]);
  const [mukhi, setMukhi] = useState<Mukhi[]>([]);
  const [form, setForm] = useState<ReturnType<typeof emptyForm> | null>(null);
  const [q, setQ] = useState("");

  async function reload() {
    const [p, c, m] = await Promise.all([adminListProductsFn(), adminListCategoriesFn(), adminListMukhiFn()]);
    setRows(p);
    setCats(c);
    setMukhi(m);
  }
  useEffect(() => {
    void reload();
  }, []);

  function edit(p?: Product) {
    if (!p) {
      setForm(emptyForm());
      return;
    }
    setForm({
      id: p.id,
      name: p.name,
      slug: p.slug,
      sku: p.sku || "",
      category_id: p.category_id,
      mukhi_id: p.mukhi_id,
      description: p.description || "",
      price: Number(p.price),
      old_price: p.old_price ? Number(p.old_price) : null,
      stock: p.stock,
      featured: p.featured,
      published: p.published,
      size_label: p.size_label || "",
      weight_label: p.weight_label || "",
      origin: p.origin || "",
      authenticity_info: p.authenticity_info || "",
      video_url: p.video_url || "",
      display_order: p.display_order,
      seo_title: p.seo_title || "",
      seo_description: p.seo_description || "",
      images: p.images?.length ? p.images.map((i) => ({ url: i.url, alt: i.alt || "" })) : [{ url: "" }],
    });
  }

  async function save() {
    if (!form) return;
    try {
      await adminSaveProductFn({
        data: {
          ...form,
          sku: form.sku || undefined,
          images: form.images.filter((i) => i.url),
        },
      });
      toast.success("Product saved");
      setForm(null);
      await reload();
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Save failed");
    }
  }

  const filtered = rows.filter((r) => r.name.toLowerCase().includes(q.toLowerCase()) || r.sku?.toLowerCase().includes(q.toLowerCase()));

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-4xl">Products</h1>
        <Button onClick={() => edit()}>New product</Button>
      </div>
      <Input className="mt-4 max-w-sm" placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="mt-6 overflow-x-auto rounded-xl border border-cream/10">
        <table className="w-full text-left text-sm">
          <thead className="bg-surface text-[11px] uppercase tracking-widest text-muted">
            <tr>
              <th className="px-3 py-3">Name</th>
              <th className="px-3 py-3">Price</th>
              <th className="px-3 py-3">Stock</th>
              <th className="px-3 py-3">Status</th>
              <th className="px-3 py-3" />
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id} className="border-t border-cream/10">
                <td className="px-3 py-3">{p.name}</td>
                <td className="px-3 py-3">{p.price}</td>
                <td className="px-3 py-3">{p.stock}</td>
                <td className="px-3 py-3">{p.published ? "Live" : "Draft"}</td>
                <td className="px-3 py-3 text-right">
                  <button type="button" className="text-gold" onClick={() => edit(p)}>
                    Edit
                  </button>
                  <button
                    type="button"
                    className="ml-3 text-sand"
                    onClick={async () => {
                      if (!confirm("Delete this product?")) return;
                      await adminDeleteProductFn({ data: { id: p.id } });
                      await reload();
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {form ? (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-obsidian/80 p-4" role="dialog" aria-modal>
          <div className="mx-auto max-w-2xl rounded-xl border border-cream/10 bg-charcoal p-6">
            <h2 className="font-display text-2xl">{form.id ? "Edit product" : "New product"}</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <div className="md:col-span-2">
                <Label>Name</Label>
                <Input
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value, slug: form.id ? form.slug : slugify(e.target.value) })
                  }
                />
              </div>
              <div>
                <Label>Slug</Label>
                <Input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
              </div>
              <div>
                <Label>SKU</Label>
                <Input value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} />
              </div>
              <div>
                <Label>Category</Label>
                <select
                  className="h-11 w-full rounded-md border border-outline bg-surface px-3 text-sm"
                  value={form.category_id ?? ""}
                  onChange={(e) => setForm({ ...form, category_id: e.target.value ? Number(e.target.value) : null })}
                >
                  <option value="">None</option>
                  {cats.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <Label>Mukhi</Label>
                <select
                  className="h-11 w-full rounded-md border border-outline bg-surface px-3 text-sm"
                  value={form.mukhi_id ?? ""}
                  onChange={(e) => setForm({ ...form, mukhi_id: e.target.value ? Number(e.target.value) : null })}
                >
                  <option value="">None</option>
                  {mukhi.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <Label>Price</Label>
                <Input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} />
              </div>
              <div>
                <Label>Compare-at</Label>
                <Input
                  type="number"
                  value={form.old_price ?? ""}
                  onChange={(e) => setForm({ ...form, old_price: e.target.value ? Number(e.target.value) : null })}
                />
              </div>
              <div>
                <Label>Stock</Label>
                <Input type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })} />
              </div>
              <div>
                <Label>Display order</Label>
                <Input type="number" value={form.display_order} onChange={(e) => setForm({ ...form, display_order: Number(e.target.value) })} />
              </div>
              <div>
                <Label>Size</Label>
                <Input value={form.size_label} onChange={(e) => setForm({ ...form, size_label: e.target.value })} />
              </div>
              <div>
                <Label>Weight</Label>
                <Input value={form.weight_label} onChange={(e) => setForm({ ...form, weight_label: e.target.value })} />
              </div>
              <div className="md:col-span-2">
                <Label>Origin</Label>
                <Input value={form.origin} onChange={(e) => setForm({ ...form, origin: e.target.value })} />
              </div>
              <div className="md:col-span-2">
                <Label>Description</Label>
                <Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>
              <div className="md:col-span-2">
                <Label>Authenticity</Label>
                <Textarea value={form.authenticity_info} onChange={(e) => setForm({ ...form, authenticity_info: e.target.value })} />
              </div>
              <div className="md:col-span-2">
                <Label>Video URL</Label>
                <Input value={form.video_url} onChange={(e) => setForm({ ...form, video_url: e.target.value })} />
              </div>
              <div className="md:col-span-2">
                <Label>Image URLs</Label>
                {form.images.map((img, i) => (
                  <Input
                    key={i}
                    className="mt-2"
                    value={img.url}
                    placeholder="/images/… or https://…"
                    onChange={(e) => {
                      const images = [...form.images];
                      images[i] = { ...img, url: e.target.value };
                      setForm({ ...form, images });
                    }}
                  />
                ))}
                <button type="button" className="mt-2 text-xs text-gold" onClick={() => setForm({ ...form, images: [...form.images, { url: "" }] })}>
                  Add image
                </button>
              </div>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} />
                Featured
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} />
                Published
              </label>
              <div>
                <Label>SEO title</Label>
                <Input value={form.seo_title} onChange={(e) => setForm({ ...form, seo_title: e.target.value })} />
              </div>
              <div>
                <Label>SEO description</Label>
                <Input value={form.seo_description} onChange={(e) => setForm({ ...form, seo_description: e.target.value })} />
              </div>
            </div>
            <div className="mt-6 flex gap-3">
              <Button onClick={() => void save()}>Save</Button>
              <Button variant="outline" onClick={() => setForm(null)}>
                Cancel
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
