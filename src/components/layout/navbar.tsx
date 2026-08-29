import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, Search, X } from "lucide-react";
import type { Category, Product, SettingMap } from "@/lib/data/types";
import { cn } from "@/lib/utils";
import { searchProductsFn } from "@/lib/server/fns";

const LINKS = [
  { to: "/shop", label: "Shop" },
  { to: "/rudraksha", label: "Lineage" },
  { to: "/collections", label: "Collections" },
  { to: "/guide", label: "Guide" },
  { to: "/about", label: "About" },
] as const;

export function AnnouncementBar({ settings }: { settings: SettingMap }) {
  if (settings.announcement_enabled === "false") return null;
  const text = settings.announcement_text || "Hand-selected Nepali Rudraksha";
  return (
    <div className="relative z-[60] bg-obsidian text-center text-[11px] uppercase tracking-[0.22em] text-sand">
      <p className="px-4 py-2">{text}</p>
    </div>
  );
}

export function Navbar({ settings, categories }: { settings: SettingMap; categories: Category[] }) {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState("");
  const [results, setResults] = useState<Product[]>([]);

  useEffect(() => {
    if (!searchOpen) return;
    const t = setTimeout(() => {
      if (q.trim().length < 2) {
        setResults([]);
        return;
      }
      void searchProductsFn({ data: { q } }).then(setResults);
    }, 200);
    return () => clearTimeout(t);
  }, [q, searchOpen]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-50 px-3 pt-3 md:px-6">
        <nav
          className="mx-auto flex h-16 max-w-[1280px] items-center justify-between rounded-xl border border-cream/10 bg-charcoal/80 px-4 shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-xl md:h-20 md:px-8"
          aria-label="Primary"
        >
          <Link to="/" className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-full border border-gold/30 bg-obsidian">
              <svg viewBox="0 0 32 32" className="size-7" aria-hidden>
                <circle cx="16" cy="16" r="10" fill="#4a240c" stroke="#c9a227" strokeWidth="1.2" />
                <path d="M16 7.5v17M12 9.5v13M20 9.5v13M9.5 12.5v7M22.5 12.5v7" stroke="#c9a227" strokeWidth="1" fill="none" />
              </svg>
            </span>
            <span className="font-display text-xl tracking-[0.22em] text-gold md:text-2xl">NEPBEADS</span>
          </Link>
          <div className="hidden items-center gap-8 lg:flex">
            {LINKS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="text-[11px] font-semibold uppercase tracking-[0.18em] text-sand hover:text-cream"
              >
                {l.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="grid size-11 place-items-center rounded-full text-sand hover:text-gold"
              aria-label="Search"
              onClick={() => setSearchOpen(true)}
            >
              <Search className="size-5" />
            </button>
            <Link
              to="/contact"
              className="hidden h-11 items-center rounded-full bg-gold px-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-primary-foreground md:inline-flex"
            >
              Consultation
            </Link>
            <button
              type="button"
              className="grid size-11 place-items-center rounded-full text-cream lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>
      </header>

      <div
        className={cn(
          "fixed inset-0 z-[70] bg-obsidian/95 backdrop-blur-md transition-opacity duration-200 lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <div className="flex h-full flex-col px-6 pt-24">
          <nav className="flex flex-col gap-2" aria-label="Mobile">
            {LINKS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="border-b border-cream/10 py-4 font-display text-3xl text-cream"
              >
                {l.label}
              </Link>
            ))}
            {categories.slice(0, 6).map((c) => (
              <Link
                key={c.slug}
                to="/collections/$slug"
                params={{ slug: c.slug }}
                onClick={() => setOpen(false)}
                className="py-2 text-sm uppercase tracking-[0.16em] text-sand"
              >
                {c.name}
              </Link>
            ))}
            <Link to="/contact" onClick={() => setOpen(false)} className="mt-6 text-gold">
              WhatsApp consultation
            </Link>
          </nav>
        </div>
      </div>

      {searchOpen ? (
        <div className="fixed inset-0 z-[80] bg-obsidian/90 p-4 pt-24" role="dialog" aria-label="Search">
          <div className="mx-auto max-w-xl rounded-xl border border-cream/10 bg-surface p-4">
            <div className="flex items-center gap-2">
              <Search className="size-4 text-gold" />
              <input
                autoFocus
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search beads, malas, mukhi…"
                className="h-12 flex-1 bg-transparent text-cream outline-none placeholder:text-muted"
                onKeyDown={(e) => {
                  if (e.key === "Escape") setSearchOpen(false);
                  if (e.key === "Enter" && q.trim()) {
                    setSearchOpen(false);
                    window.location.href = `/shop?q=${encodeURIComponent(q.trim())}`;
                  }
                }}
              />
              <button type="button" className="size-11 text-sand" onClick={() => setSearchOpen(false)} aria-label="Close search">
                <X className="size-5" />
              </button>
            </div>
            <ul className="mt-3 max-h-80 overflow-auto">
              {results.map((p) => (
                <li key={p.id}>
                  <Link
                    to="/products/$slug"
                    params={{ slug: p.slug }}
                    className="block rounded-md px-2 py-3 text-sm text-cream hover:bg-cream/5"
                    onClick={() => setSearchOpen(false)}
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </>
  );
}
