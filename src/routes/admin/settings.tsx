import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { adminSaveSettingsFn, getSettingsFn } from "@/lib/server/fns";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/settings")({ component: Page });

const FIELDS = [
  ["whatsapp_number", "WhatsApp number (digits with country code)"],
  ["contact_email", "Email"],
  ["contact_phone", "Phone"],
  ["address", "Address"],
  ["instagram", "Instagram URL"],
  ["facebook", "Facebook URL"],
  ["youtube", "YouTube URL"],
  ["announcement_text", "Announcement bar"],
  ["announcement_enabled", "Announcement enabled (true/false)"],
  ["currency", "Currency code"],
  ["site_name", "Site name"],
  ["tagline", "Tagline"],
] as const;

function Page() {
  const [map, setMap] = useState<Record<string, string>>({});
  useEffect(() => {
    void getSettingsFn().then(setMap);
  }, []);
  return (
    <div>
      <h1 className="font-display text-4xl">Settings</h1>
      <p className="mt-2 text-sm text-sand">WhatsApp number is read by every public inquiry button. Do not hard-code it in pages.</p>
      <form
        className="mt-8 max-w-xl space-y-4"
        onSubmit={async (e) => {
          e.preventDefault();
          const payload: Record<string, string> = {};
          for (const [k] of FIELDS) payload[k] = map[k] ?? "";
          await adminSaveSettingsFn({ data: payload });
          toast.success("Settings saved");
        }}
      >
        {FIELDS.map(([key, label]) => (
          <div key={key}>
            <Label htmlFor={key}>{label}</Label>
            <Input id={key} value={map[key] ?? ""} onChange={(e) => setMap({ ...map, [key]: e.target.value })} />
          </div>
        ))}
        <Button type="submit">Save settings</Button>
      </form>
    </div>
  );
}
