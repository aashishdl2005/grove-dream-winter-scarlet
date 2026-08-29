import type { ErrorComponentProps } from "@tanstack/react-router";
import { TriangleAlert } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function AppErrorComponent({ error }: ErrorComponentProps) {
  const message = error.message || "An unexpected error occurred. Try reloading the page.";
  const isForbidden = message === "Forbidden";
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-3 bg-charcoal px-6 text-center text-cream">
      <span className="text-gold" aria-hidden>
        <TriangleAlert className="size-10" strokeWidth={1.5} />
      </span>
      <h1 className="font-display text-3xl">
        {isForbidden ? "403 — Not permitted" : "Something went wrong"}
      </h1>
      <p className="max-w-md text-sm break-words text-sand">{message}</p>
      <Link
        to="/"
        className="mt-4 inline-flex h-11 items-center rounded-full border border-cream/15 px-5 text-xs uppercase tracking-[0.16em] text-gold"
      >
        Home
      </Link>
    </main>
  );
}
