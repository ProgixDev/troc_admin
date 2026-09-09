"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { KeyRound } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { Logo } from "@/components/layout/logo";
import { updatePassword } from "./api";

/**
 * Landed on straight after an admin invite is accepted (see
 * `/auth/callback`'s `flow=invite` branch) — the session is already valid,
 * there's just no password yet to sign back in with next time.
 */
export function SetPasswordView() {
  const router = useRouter();
  const [password, setPassword] = React.useState("");
  const [confirm, setConfirm] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [pending, setPending] = React.useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (password.length < 8) {
      setError("Le mot de passe doit contenir au moins 8 caractères.");
      return;
    }
    if (password !== confirm) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    }
    setPending(true);
    setError(null);
    try {
      await updatePassword(password);
      router.replace("/");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Action impossible.");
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
              Bienvenue dans l&apos;équipe
            </h1>
            <p className="mt-1 text-[13px] text-muted">
              Choisissez un mot de passe pour votre compte back-office.
            </p>
          </div>
        </div>

        <form
          onSubmit={submit}
          className="space-y-4 rounded-2xl border border-black/[0.06] bg-white p-6 shadow-subtle"
        >
          <Field label="Mot de passe">
            <Input
              type="password"
              autoComplete="new-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </Field>
          <Field label="Confirmer le mot de passe">
            <Input
              type="password"
              autoComplete="new-password"
              required
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="••••••••"
            />
          </Field>

          {error && (
            <p className="rounded-xl bg-negative/[0.08] px-3 py-2 text-[13px] text-negative">
              {error}
            </p>
          )}

          <Button type="submit" variant="primary" size="lg" className="w-full" disabled={pending}>
            <KeyRound strokeWidth={1.6} />
            {pending ? "Enregistrement…" : "Continuer"}
          </Button>
        </form>
      </div>
    </div>
  );
}
