import { createFileRoute } from "@tanstack/react-router";
import { getAdminDashboardFn } from "@/lib/server/fns";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/admin/")({
  component: Dashboard,
});

function Dashboard() {
  const [stats, setStats] = useState<{
    products: number;
    published: number;
    unread: number;
    media: number;
    lowStock: number;
  } | null>(null);

  useEffect(() => {
    void getAdminDashboardFn().then(setStats);
  }, []);

  const cards = [
    { label: "Products", value: stats?.products, href: "/admin/products" },
    { label: "Published", value: stats?.published, href: "/admin/products" },
    { label: "Unread messages", value: stats?.unread, href: "/admin/messages" },
    { label: "Media files", value: stats?.media, href: "/admin/media" },
    { label: "Low stock", value: stats?.lowStock, href: "/admin/products" },
  ];

  return (
    <div>
      <h1 className="font-display text-4xl text-cream">Dashboard</h1>
      <p className="mt-2 text-sm text-sand">The house at a glance. Changes here appear on the public site.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c) => (
          <a key={c.label} href={c.href} className="rounded-xl border border-cream/10 bg-surface p-6">
            <p className="text-[11px] uppercase tracking-[0.16em] text-muted">{c.label}</p>
            <p className="mt-3 font-display text-4xl text-gold">{c.value ?? "—"}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
