import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div className={cn(align === "center" ? "text-center mx-auto max-w-2xl" : "max-w-2xl", className)}>
      {eyebrow ? (
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">{eyebrow}</p>
      ) : null}
      <h2 className="font-display text-4xl text-cream md:text-5xl">{title}</h2>
      {body ? <p className="mt-4 text-base leading-7 text-sand">{body}</p> : null}
    </div>
  );
}
