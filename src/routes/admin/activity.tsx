import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { adminListActivityFn } from "@/lib/server/fns";
import type { ActivityRow } from "@/lib/data/types";

export const Route = createFileRoute("/admin/activity")({ component: Page });

function Page() {
  const [rows, setRows] = useState<ActivityRow[]>([]);
  useEffect(() => {
    void adminListActivityFn().then(setRows);
  }, []);
  return (
    <div>
      <h1 className="font-display text-4xl">Activity</h1>
      <ul className="mt-6 divide-y divide-cream/10 text-sm">
        {rows.map((r) => (
          <li key={r.id} className="py-3">
            <p className="text-cream">
              {r.action} {r.entity} {r.entity_id}
            </p>
            <p className="text-muted">
              {r.detail} · {r.created_at}
            </p>
          </li>
        ))}
        {rows.length === 0 ? <p className="text-muted">No activity yet.</p> : null}
      </ul>
    </div>
  );
}
