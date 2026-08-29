import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-md bg-cream/8", className)} />;
}

export function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-xl border border-cream/10 bg-surface px-6 py-12 text-center">
      <p className="font-display text-2xl text-cream">{title}</p>
      <p className="mt-2 text-sm text-muted">{body}</p>
    </div>
  );
}
