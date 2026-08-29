import { Link } from "@tanstack/react-router";
import type { SettingMap } from "@/lib/data/types";
import { VideoBackground } from "@/components/video-background";
import { WhatsAppButton } from "@/components/whatsapp-button";

export function FooterVideo({ settings }: { settings: SettingMap }) {
  if (settings.footer_video_enabled === "false") return null;
  return (
    <section className="relative min-h-[52vh] overflow-hidden">
      <VideoBackground
        src={settings.footer_video_url}
        poster={settings.footer_video_poster || "/images/forest.jpg"}
        mobileImage={settings.footer_mobile_image || "/images/forest.jpg"}
        enabled={settings.footer_video_enabled !== "false"}
        overlayClassName="bg-obsidian/70"
      />
      <div className="relative z-10 mx-auto flex min-h-[52vh] max-w-3xl flex-col items-center justify-center px-6 text-center">
        <p className="text-[11px] uppercase tracking-[0.28em] text-gold">The Himalaya, held still</p>
        <h2 className="mt-4 font-display text-4xl text-cream md:text-6xl">A seed from high country</h2>
        <p className="mt-4 text-sand">Selected in Nepal. Described without theatre. Inquire when you are ready.</p>
        <div className="mt-8">
          <WhatsAppButton
            number={settings.whatsapp_number || ""}
            text="Hello Nepbeads, I would like to know more about your Rudraksha."
            label="Chat on WhatsApp"
          />
        </div>
      </div>
    </section>
  );
}

export function Footer({ settings }: { settings: SettingMap }) {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-cream/10 bg-obsidian px-6 py-16">
      <div className="mx-auto grid max-w-[1280px] gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-3xl tracking-[0.2em] text-gold">NEPBEADS</p>
          <p className="mt-4 max-w-md text-sm leading-7 text-sand">
            Authentic Nepali Rudraksha, chosen for form, origin and honesty. We are a small house in Kathmandu. There is no cart — conversation happens on WhatsApp.
          </p>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-gold">House</p>
          <ul className="mt-4 space-y-2 text-sm text-sand">
            <li><Link to="/shop" className="hover:text-cream">Shop</Link></li>
            <li><Link to="/rudraksha" className="hover:text-cream">Rudraksha</Link></li>
            <li><Link to="/collections" className="hover:text-cream">Collections</Link></li>
            <li><Link to="/malas" className="hover:text-cream">Malas</Link></li>
            <li><Link to="/bracelets" className="hover:text-cream">Bracelets</Link></li>
            <li><Link to="/premium-rudraksha" className="hover:text-cream">Premium</Link></li>
            <li><Link to="/rare-rudraksha" className="hover:text-cream">Rare</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-gold">Pages</p>
          <ul className="mt-4 space-y-2 text-sm text-sand">
            <li><Link to="/about" className="hover:text-cream">About</Link></li>
            <li><Link to="/our-story" className="hover:text-cream">Our story</Link></li>
            <li><Link to="/authenticity" className="hover:text-cream">Authenticity</Link></li>
            <li><Link to="/guide" className="hover:text-cream">Guide</Link></li>
            <li><Link to="/faq" className="hover:text-cream">FAQ</Link></li>
            <li><Link to="/contact" className="hover:text-cream">Contact</Link></li>
            <li><Link to="/shipping" className="hover:text-cream">Shipping</Link></li>
            <li><Link to="/returns" className="hover:text-cream">Returns</Link></li>
            <li><Link to="/privacy" className="hover:text-cream">Privacy</Link></li>
            <li><Link to="/terms" className="hover:text-cream">Terms</Link></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-[1280px] flex-col gap-3 border-t border-cream/10 pt-8 text-xs text-muted md:flex-row md:items-center md:justify-between">
        <p>© {year} NEPBEADS. All rights reserved.</p>
        <p>
          {settings.address || "Kathmandu, Nepal"}
          {settings.contact_email ? ` · ${settings.contact_email}` : ""}
          {settings.contact_phone ? ` · ${settings.contact_phone}` : ""}
        </p>
        <div className="flex gap-4">
          {settings.instagram ? (
            <a href={settings.instagram} className="hover:text-cream" target="_blank" rel="noreferrer">
              Instagram
            </a>
          ) : null}
          {settings.facebook ? (
            <a href={settings.facebook} className="hover:text-cream" target="_blank" rel="noreferrer">
              Facebook
            </a>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
