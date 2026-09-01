"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { LogIn } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { Logo } from "@/components/layout/logo";
import { signIn, signInWithGoogle } from "./api";

const ERROR_MESSAGES: Record<string, string> = {
  oauth: "La connexion Google a échoué. Réessayez.",
  forbidden: "Ce compte n'a pas accès au back-office.",
  config:
    "Configuration Supabase manquante sur le serveur (NEXT_PUBLIC_SUPABASE_URL / " +
    "NEXT_PUBLIC_SUPABASE_ANON_KEY). Ajoutez ces variables d'environnement au déploiement.",
  auth: "Service d'authentification indisponible. Réessayez dans un instant.",
};

export function LoginView() {
  const router = useRouter();
  const params = useSearchParams();
  const redirect = params.get("redirect") || "/";

  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState<string | null>(
    ERROR_MESSAGES[params.get("error") ?? ""] ?? null,
  );
  const [pending, setPending] = React.useState(false);

  const google = async () => {
    setError(null);
    try {
      await signInWithGoogle(redirect);
    } catch {
      setError(ERROR_MESSAGES.oauth);
    }
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setPending(true);
    setError(null);
    try {
      await signIn(email.trim(), password);
      router.replace(redirect);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Connexion impossible.");
      setPending(false);
    }
  };

  return (
    <div className="grid min-h-screen place-items-center bg-page px-4">
      <div className="w-full max-w-[380px]">
        <div className="mb-8 flex flex-col items-center gap-3 text-center">
          <Logo className="size-11" />
          <div>
            <h1 className="font-display text-lg font-semibold tracking-[-0.01em] text-ink">
              Troc Travail — Back-office
            </h1>
            <p className="mt-1 text-[13px] text-muted">Réservé aux administrateurs.</p>
          </div>
        </div>

        <form
          onSubmit={submit}
          className="space-y-4 rounded-2xl border border-black/[0.06] bg-white p-6 shadow-subtle"
        >
          <Field label="E-mail">
            <Input
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="vous@troctravail.fr"
            />
          </Field>
          <Field label="Mot de passe">
            <Input
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </Field>

          {error && (
            <p className="rounded-xl bg-negative/[0.08] px-3 py-2 text-[13px] text-negative">
              {error}
            </p>
          )}

          <Button type="submit" variant="primary" size="lg" className="w-full" disabled={pending}>
            <LogIn strokeWidth={1.6} />
            {pending ? "Connexion…" : "Se connecter"}
          </Button>

          <div className="flex items-center gap-3 py-1">
            <span className="h-px flex-1 bg-black/[0.08]" />
            <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-faint">
              ou
            </span>
            <span className="h-px flex-1 bg-black/[0.08]" />
          </div>

          <Button
            type="button"
            variant="secondary"
            size="lg"
            className="w-full"
            onClick={google}
            disabled={pending}
          >
            <svg viewBox="0 0 24 24" className="size-[18px]" aria-hidden>
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.57c2.08-1.92 3.28-4.74 3.28-8.09Z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.76c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09a6.6 6.6 0 0 1 0-4.18V7.07H2.18a11 11 0 0 0 0 9.86l3.66-2.84Z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1a11 11 0 0 0-9.82 6.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38Z"
              />
            </svg>
            Continuer avec Google
          </Button>
        </form>
      </div>
    </div>
  );
}
