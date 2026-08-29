import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { adminSaveSettingsFn, getSettingsFn } from "@/lib/server/fns";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/videos")({ component: Page });

const KEYS = [
  ["hero_video_url", "Hero video URL"],
  ["hero_video_poster", "Hero poster"],
  ["hero_mobile_image", "Hero mobile image"],
  ["hero_video_enabled", "Hero enabled (true/false)"],
  ["footer_video_url", "Footer video URL"],
  ["footer_video_poster", "Footer poster"],
  ["footer_mobile_image", "Footer mobile image"],
  ["footer_video_enabled", "Footer enabled (true/false)"],
] as const;

function Page() {
  const [map, setMap] = useState<Record<string, string>>({});
  useEffect(() => {
    void getSettingsFn().then(setMap);
  }, []);

  return (
    <div>
      <h1 className="font-display text-4xl">Hero and footer video</h1>
      <p className="mt-2 text-sm text-sand">
        Paste MP4/WEBM URLs from cloud storage. Disable to fall back to the poster. The public homepage updates immediately.
      </p>
      <form
        className="mt-8 max-w-xl space-y-4"
        onSubmit={async (e) => {
          e.preventDefault();
          const payload: Record<string, string> = {};
          for (const [k] of KEYS) payload[k] = map[k] ?? "";
          await adminSaveSettingsFn({ data: payload });
          toast.success("Video settings saved");
        }}
      >
        {KEYS.map(([key, label]) => (
          <div key={key}>
            <Label htmlFor={key}>{label}</Label>
            <Input id={key} value={map[key] ?? ""} onChange={(e) => setMap({ ...map, [key]: e.target.value })} />
          </div>
        ))}
        <Button type="submit">Save videos</Button>
      </form>
      {map.hero_video_url ? (
        <div className="mt-10 max-w-xl">
          <p className="mb-2 text-xs uppercase tracking-widest text-muted">Hero preview</p>
          <video src={map.hero_video_url} poster={map.hero_video_poster} controls className="w-full rounded-lg" />
        </div>
      ) : null}
      {map.footer_video_url ? (
        <div className="mt-8 max-w-xl">
          <p className="mb-2 text-xs uppercase tracking-widest text-muted">Footer preview</p>
          <video src={map.footer_video_url} poster={map.footer_video_poster} controls className="w-full rounded-lg" />
        </div>
      ) : null}
    </div>
  );
}
