import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { adminAddMediaFn, adminDeleteMediaFn, adminListMediaFn } from "@/lib/server/fns";
import type { MediaItem } from "@/lib/data/types";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/media")({ component: Page });

function Page() {
  const [rows, setRows] = useState<MediaItem[]>([]);
  const [url, setUrl] = useState("");
  const [kind, setKind] = useState<"image" | "video">("image");
  const [progress, setProgress] = useState<string | null>(null);

  async function reload() {
    setRows(await adminListMediaFn());
  }
  useEffect(() => {
    void reload();
  }, []);

  async function addUrl() {
    const res = await adminAddMediaFn({ data: { url, kind, filename: url.split("/").pop() } });
    if (!res.ok) {
      toast.error(res.error);
      return;
    }
    toast.success("Media added");
    setUrl("");
    await reload();
  }

  async function onFile(file: File) {
    const allowed = ["image/jpeg", "image/png", "image/webp", "image/avif", "video/mp4", "video/webm"];
    if (!allowed.includes(file.type)) {
      toast.error("Use JPG, PNG, WEBP, AVIF, MP4 or WEBM");
      return;
    }
    if (file.size > 1_500_000 && file.type.startsWith("image/")) {
      toast.error("Image too large for inline storage. Host it and paste the URL.");
      return;
    }
    if (file.type.startsWith("video/")) {
      toast.error("Videos must be added as a URL (cloud storage).");
      return;
    }
    setProgress("Reading file…");
    const dataUrl = await new Promise<string>((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(String(r.result));
      r.onerror = () => reject(new Error("read failed"));
      r.readAsDataURL(file);
    });
    const res = await adminAddMediaFn({
      data: { url: dataUrl, kind: "image", filename: file.name, mime_type: file.type, size_bytes: file.size },
    });
    setProgress(null);
    if (!res.ok) {
      toast.error(res.error);
      return;
    }
    toast.success("Uploaded");
    await reload();
  }

  return (
    <div>
      <h1 className="font-display text-4xl">Media library</h1>
      <p className="mt-2 text-sm text-sand">Paste a cloud URL, or upload a small image. Videos use URL only so the public site stays fast.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Input className="max-w-md" placeholder="https://… or /images/…" value={url} onChange={(e) => setUrl(e.target.value)} />
        <select
          className="h-11 rounded-md border border-outline bg-surface px-3 text-sm"
          value={kind}
          onChange={(e) => setKind(e.target.value as "image" | "video")}
        >
          <option value="image">Image</option>
          <option value="video">Video</option>
        </select>
        <Button onClick={() => void addUrl()}>Add URL</Button>
      </div>
      <div className="mt-4">
        <Label>Upload image</Label>
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) void onFile(f);
          }}
        />
        {progress ? <p className="mt-2 text-sm text-gold">{progress}</p> : null}
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {rows.map((m) => (
          <figure key={m.id} className="rounded-xl border border-cream/10 bg-surface p-2">
            {m.kind === "video" ? (
              <video src={m.url} className="aspect-video w-full rounded-md object-cover" muted />
            ) : (
              <img src={m.url} alt={m.alt || m.filename || ""} className="aspect-square w-full rounded-md object-cover" />
            )}
            <figcaption className="mt-2 truncate text-xs text-muted">{m.filename || m.url.slice(0, 40)}</figcaption>
            <div className="mt-2 flex gap-2 text-xs">
              <button
                type="button"
                className="text-gold"
                onClick={() => {
                  void navigator.clipboard.writeText(m.url);
                  toast.success("URL copied");
                }}
              >
                Copy URL
              </button>
              <button
                type="button"
                className="text-sand"
                onClick={async () => {
                  if (!confirm("Delete this file record?")) return;
                  await adminDeleteMediaFn({ data: { id: m.id } });
                  await reload();
                }}
              >
                Delete
              </button>
            </div>
          </figure>
        ))}
      </div>
    </div>
  );
}
