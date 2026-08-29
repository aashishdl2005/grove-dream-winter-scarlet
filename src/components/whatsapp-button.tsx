import { MessageCircle } from "lucide-react";
import { whatsappHref } from "@/lib/utils";
import { cn } from "@/lib/utils";

export function WhatsAppButton({
  number,
  text,
  label = "Chat on WhatsApp",
  className,
  variant = "gold",
}: {
  number: string;
  text: string;
  label?: string;
  className?: string;
  variant?: "gold" | "outline" | "float";
}) {
  const href = whatsappHref(number, text);
  if (variant === "float") {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className={cn(
          "fixed bottom-5 right-5 z-50 grid size-14 place-items-center rounded-full bg-gold text-primary-foreground shadow-[0_12px_40px_rgba(0,0,0,0.45)] hover:bg-gold-bright transition-transform duration-150 active:scale-[0.96]",
          className,
        )}
      >
        <MessageCircle className="size-6" />
      </a>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-xs font-semibold uppercase tracking-[0.16em] transition-transform duration-150 active:scale-[0.96]",
        variant === "gold"
          ? "bg-gold text-primary-foreground hover:bg-gold-bright"
          : "border border-cream/15 bg-surface-3 text-gold hover:bg-surface-4",
        className,
      )}
    >
      <MessageCircle className="size-4" />
      {label}
    </a>
  );
}
