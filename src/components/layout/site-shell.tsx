import type { ReactNode } from "react";
import type { Category, SettingMap } from "@/lib/data/types";
import { AnnouncementBar, Navbar } from "./navbar";
import { Footer, FooterVideo } from "./footer";
import { WhatsAppButton } from "@/components/whatsapp-button";

export function SiteShell({
  settings,
  categories,
  children,
  showFooterVideo = true,
}: {
  settings: SettingMap;
  categories: Category[];
  children: ReactNode;
  showFooterVideo?: boolean;
}) {
  return (
    <div className="min-h-screen bg-charcoal text-cream">
      <AnnouncementBar settings={settings} />
      <Navbar settings={settings} categories={categories} />
      {children}
      {showFooterVideo ? <FooterVideo settings={settings} /> : null}
      <Footer settings={settings} />
      <WhatsAppButton
        variant="float"
        number={settings.whatsapp_number || ""}
        text="Hello Nepbeads, I would like to know more about your Rudraksha."
      />
    </div>
  );
}
