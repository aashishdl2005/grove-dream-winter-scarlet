import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { adminDeleteMessageFn, adminListMessagesFn, adminMarkMessageFn } from "@/lib/server/fns";
import type { ContactMessage } from "@/lib/data/types";

export const Route = createFileRoute("/admin/messages")({ component: Page });

function Page() {
  const [rows, setRows] = useState<ContactMessage[]>([]);
  const [q, setQ] = useState("");
  async function reload() {
    setRows(await adminListMessagesFn());
  }
  useEffect(() => {
    void reload();
  }, []);
  const filtered = rows.filter(
    (r) =>
      r.name.toLowerCase().includes(q.toLowerCase()) ||
      r.email.toLowerCase().includes(q.toLowerCase()) ||
      r.message.toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <div>
      <h1 className="font-display text-4xl">Messages</h1>
      <input
        className="mt-4 h-11 w-full max-w-sm rounded-md border border-outline bg-surface px-3 text-sm"
        placeholder="Search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <ul className="mt-6 space-y-3">
        {filtered.map((m) => (
          <li key={m.id} className="rounded-xl border border-cream/10 bg-surface p-4">
            <div className="flex justify-between gap-3">
              <p className="text-cream">
                {m.name} · {m.email}
                {m.phone ? ` · ${m.phone}` : ""}
              </p>
              <span className="text-xs text-muted">{m.read ? "Read" : "New"}</span>
            </div>
            <p className="mt-2 text-sm text-sand">{m.message}</p>
            <p className="mt-2 text-xs text-muted">{m.created_at}</p>
            <div className="mt-3 flex gap-3 text-xs">
              <button type="button" className="text-gold" onClick={async () => { await adminMarkMessageFn({ data: { id: m.id, read: !m.read } }); await reload(); }}>
                {m.read ? "Mark unread" : "Mark read"}
              </button>
              <button type="button" className="text-sand" onClick={async () => { await adminDeleteMessageFn({ data: { id: m.id } }); await reload(); }}>
                Delete
              </button>
            </div>
          </li>
        ))}
        {filtered.length === 0 ? <p className="text-sm text-muted">No messages.</p> : null}
      </ul>
    </div>
  );
}
