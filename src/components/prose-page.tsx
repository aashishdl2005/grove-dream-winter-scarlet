import type { ReactNode } from "react";
import type { Category, SettingMap } from "@/lib/data/types";
import { SiteShell } from "@/components/layout/site-shell";
import { Breadcrumb } from "@/components/breadcrumb";

export function ProsePage({
  settings,
  categories,
  title,
  eyebrow,
  children,
}: {
  settings: SettingMap;
  categories: Category[];
  title: string;
  eyebrow?: string;
  children: ReactNode;
}) {
  return (
    <SiteShell settings={settings} categories={categories} showFooterVideo={false}>
      <main className="mx-auto max-w-3xl px-5 py-16 md:px-10">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: title }]} />
        {eyebrow ? <p className="mt-8 text-[11px] uppercase tracking-[0.28em] text-gold">{eyebrow}</p> : null}
        <h1 className="mt-3 font-display text-5xl text-cream">{title}</h1>
        <div className="mt-8 space-y-5 text-sm leading-7 text-sand">{children}</div>
      </main>
    </SiteShell>
  );
}
