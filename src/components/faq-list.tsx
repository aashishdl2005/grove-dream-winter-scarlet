import { useState } from "react";
import type { Faq } from "@/lib/data/types";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";

export function FaqList({ items }: { items: Faq[] | { question: string; answer: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-cream/10 border-y border-cream/10">
      {items.map((item, i) => {
        const q = "question" in item ? item.question : "";
        const a = "answer" in item ? item.answer : "";
        const isOpen = open === i;
        return (
          <div key={i}>
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 py-5 text-left"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
            >
              <span className="font-display text-xl text-cream">{q}</span>
              <ChevronDown className={cn("size-5 shrink-0 text-gold transition-transform", isOpen && "rotate-180")} />
            </button>
            <div className={cn("grid transition-[grid-template-rows] duration-200", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
              <p className="overflow-hidden pb-5 text-sm leading-7 text-sand">{a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
