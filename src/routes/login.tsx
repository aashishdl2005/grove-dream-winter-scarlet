import { createFileRoute, Link } from "@tanstack/react-router";
import { GROK_PROVIDERS, authEnabled, signIn, authClient } from "@/lib/auth/client";
import { useState, type FormEvent } from "react";
import { Input, Label } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/login")({ component: Login });

function Login() {
  return <AuthScreen callbackURL="/" title="Sign in" />;
}

export function AuthScreen({
  callbackURL,
  title,
}: {
  callbackURL: string;
  title: string;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"in" | "up">("in");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onEmail(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setPending(true);
    try {
      if (mode === "up") {
        const res = await authClient.signUp.email({
          email,
          password,
          name: email.split("@")[0] ?? "Admin",
          callbackURL,
        });
        if (res.error) throw new Error(res.error.message);
      } else {
        const res = await authClient.signIn.email({ email, password, callbackURL });
        if (res.error) throw new Error(res.error.message);
      }
      window.location.href = callbackURL;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sign-in failed");
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-obsidian px-6">
      <div className="w-full max-w-sm rounded-xl border border-cream/10 bg-surface p-8">
        <p className="text-center font-display text-2xl tracking-[0.2em] text-gold">NEPBEADS</p>
        <h1 className="mt-4 text-center font-display text-3xl text-cream">{title}</h1>
        <p className="mt-2 text-center text-sm text-sand">Administrators only. First signed-in account becomes owner.</p>
        {authEnabled ? (
          <div className="mt-8 space-y-3">
            {GROK_PROVIDERS.map((p) => (
              <button
                key={p.providerId}
                type="button"
                onClick={() => signIn(p.providerId, { callbackURL, errorCallbackURL: callbackURL })}
                className="w-full rounded-full border border-cream/15 px-4 py-3 text-sm text-cream hover:bg-cream/5"
              >
                Continue with {p.label}
              </button>
            ))}
            <div className="relative py-2 text-center text-[11px] uppercase tracking-[0.2em] text-muted">Email</div>
            <form onSubmit={onEmail} className="space-y-3">
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
              </div>
              <div>
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete={mode === "up" ? "new-password" : "current-password"}
                />
              </div>
              {error ? <p className="text-sm text-destructive-foreground">{error}</p> : null}
              <Button type="submit" className="w-full" disabled={pending}>
                {pending ? "Please wait" : mode === "up" ? "Create account" : "Sign in"}
              </Button>
            </form>
            <button type="button" className="w-full text-xs text-sand underline" onClick={() => setMode(mode === "up" ? "in" : "up")}>
              {mode === "up" ? "Have an account? Sign in" : "First admin? Create an account"}
            </button>
          </div>
        ) : (
          <p className="mt-6 text-sm text-muted">Sign-in is disabled.</p>
        )}
        <p className="mt-8 text-center text-xs text-muted">
          <Link to="/" className="hover:text-cream">
            Back to the house
          </Link>
        </p>
      </div>
    </main>
  );
}
