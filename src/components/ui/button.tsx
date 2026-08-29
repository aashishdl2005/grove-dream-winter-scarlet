import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "@radix-ui/react-slot";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.16em] transition-[transform,background-color,box-shadow,color] duration-150 ease-out active:not-disabled:scale-[0.96] disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-gold",
  {
    variants: {
      variant: {
        gold:
          "rounded-full bg-gold text-primary-foreground shadow-[0_10px_30px_rgba(0,0,0,0.35)] hover:bg-gold-bright",
        outline:
          "rounded-full border border-cream/15 bg-surface-3 text-gold hover:bg-surface-4",
        ghost: "rounded-full text-sand hover:text-cream hover:bg-cream/5",
        dark: "rounded-full bg-obsidian text-cream border border-cream/10 hover:border-gold/40",
      },
      size: {
        sm: "h-10 px-4",
        md: "h-12 px-6",
        lg: "h-14 px-8",
        icon: "size-11 rounded-full",
      },
    },
    defaultVariants: { variant: "gold", size: "md" },
  },
);

export function Button({
  className,
  variant,
  size,
  asChild,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
