import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/403")({
  component: () => (
    <main className="grid min-h-screen place-items-center bg-charcoal px-6 text-center">
      <div>
        <p className="text-[11px] uppercase tracking-[0.28em] text-gold">403</p>
        <h1 className="mt-4 font-display text-5xl text-cream">Not permitted</h1>
        <p className="mt-3 text-sand">This room of the house is locked.</p>
        <Link
          to="/"
          className="mt-8 inline-flex h-12 items-center rounded-full bg-gold px-6 text-xs font-semibold uppercase tracking-[0.16em] text-primary-foreground"
        >
          Return home
        </Link>
      </div>
    </main>
  ),
});
