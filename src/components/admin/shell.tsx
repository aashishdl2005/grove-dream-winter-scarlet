import type { ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { UserButton } from "@/lib/auth/gates";
import { cn } from "@/lib/utils";
import {
  Activity,
  Box,
  CircleDot,
  FolderTree,
  Home,
  Image,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Search,
  Settings,
  Shield,
  Star,
  Users,
  Video,
} from "lucide-react";

const NAV = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/admin/products", label: "Products", icon: Box },
  { to: "/admin/mukhi", label: "Mukhi", icon: CircleDot },
  { to: "/admin/categories", label: "Categories", icon: FolderTree },
  { to: "/admin/media", label: "Media", icon: Image },
  { to: "/admin/videos", label: "Videos", icon: Video },
  { to: "/admin/homepage", label: "Homepage", icon: Home },
  { to: "/admin/faq", label: "FAQ", icon: Search },
  { to: "/admin/reviews", label: "Reviews", icon: Star },
  { to: "/admin/seo", label: "SEO", icon: Shield },
  { to: "/admin/messages", label: "Messages", icon: MessageSquare },
  { to: "/admin/settings", label: "Settings", icon: Settings },
  { to: "/admin/users", label: "Admin users", icon: Users },
  { to: "/admin/activity", label: "Activity", icon: Activity },
] as const;

export function AdminShell({ children, role }: { children: ReactNode; role: string }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className="min-h-screen bg-obsidian text-cream lg:grid lg:grid-cols-[240px_1fr]">
      <aside className="border-b border-cream/10 bg-charcoal lg:min-h-screen lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between px-4 py-4">
          <Link to="/admin" className="font-display tracking-[0.18em] text-gold">
            NEPBEADS
          </Link>
          <span className="text-[10px] uppercase tracking-widest text-muted">{role}</span>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-2 pb-3 lg:flex-col lg:overflow-visible" aria-label="Admin">
          {NAV.map((item) => {
            const exact = "exact" in item && item.exact;
            const active = exact ? pathname === item.to : pathname.startsWith(item.to);
            const Icon = item.icon;
            return (
              <a
                key={item.to}
                href={item.to}
                className={cn(
                  "flex shrink-0 items-center gap-2 rounded-md px-3 py-2 text-sm",
                  active ? "bg-surface-3 text-gold" : "text-sand hover:bg-cream/5",
                )}
              >
                <Icon className="size-4" />
                {item.label}
              </a>
            );
          })}
        </nav>
        <div className="hidden items-center justify-between px-4 py-4 lg:flex">
          <UserButton />
          <Link to="/" className="text-xs text-muted hover:text-cream" title="Public site">
            <LogOut className="size-4" />
          </Link>
        </div>
      </aside>
      <div className="min-w-0 p-4 md:p-8">{children}</div>
    </div>
  );
}
