import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { RedirectToSignIn } from "@/lib/auth/gates";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { getAdminMeFn } from "@/lib/server/fns";
import { AdminShell } from "./shell";
import { Skeleton } from "@/components/ui/skeleton";

export function AdminGate({ children }: { children: ReactNode }) {
  const { user, isPending } = useCurrentUserState();
  const [state, setState] = useState<{ ok: boolean; role: string | null } | "load">("load");

  useEffect(() => {
    if (isPending) return;
    if (!user) {
      setState({ ok: false, role: null });
      return;
    }
    void getAdminMeFn()
      .then((r) => setState({ ok: r.ok, role: r.role }))
      .catch(() => setState({ ok: false, role: null }));
  }, [user, isPending]);

  if (isPending || state === "load") {
    return (
      <div className="min-h-screen bg-obsidian p-8">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="mt-6 h-64 w-full" />
      </div>
    );
  }
  if (!user) return <RedirectToSignIn to="/admin/login" />;
  if (!state.ok) {
    return (
      <main className="grid min-h-screen place-items-center bg-obsidian px-6 text-center">
        <div>
          <h1 className="font-display text-4xl text-cream">403</h1>
          <p className="mt-3 text-sand">This account is not an administrator.</p>
          <Link to="/" className="mt-6 inline-block text-gold">
            Return home
          </Link>
        </div>
      </main>
    );
  }
  return <AdminShell role={state.role || "admin"}>{children}</AdminShell>;
}
