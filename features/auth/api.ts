import { supabase } from "@/lib/supabase/client";

/**
 * Signs an admin in. A valid Supabase session is not enough — the account
 * must also be in the `admins` table, otherwise the session is torn down
 * again and the caller sees an "accès refusé" error.
 */
export async function signIn(email: string, password: string): Promise<void> {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw new Error(mapAuthError(error.message));

  const { data: admin, error: adminError } = await supabase
    .from("admins")
    .select("user_id")
    .eq("user_id", data.user.id)
    .maybeSingle();

  if (adminError || !admin) {
    await supabase.auth.signOut();
    throw new Error("Ce compte n'a pas accès au back-office.");
  }
}

export async function signOut(): Promise<void> {
  await supabase.auth.signOut();
}

/** Used once, right after an invited admin lands on `/auth/set-password`. */
export async function updatePassword(password: string): Promise<void> {
  const { error } = await supabase.auth.updateUser({ password });
  if (error) throw new Error(error.message);
}

/**
 * Redirects to Google, which returns to `/auth/callback` where the session is
 * finalised and the `admins` check runs. Requires the Google provider to be
 * enabled in Supabase → Authentication → Providers.
 */
export async function signInWithGoogle(redirect: string): Promise<void> {
  const callback = `${window.location.origin}/auth/callback?redirect=${encodeURIComponent(redirect)}`;
  const { error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: callback },
  });
  if (error) throw new Error(error.message);
}

function mapAuthError(message: string): string {
  if (/invalid login credentials/i.test(message)) return "E-mail ou mot de passe incorrect.";
  if (/email not confirmed/i.test(message)) return "Cet e-mail n'a pas encore été confirmé.";
  return message;
}
