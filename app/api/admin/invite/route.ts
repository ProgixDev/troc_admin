import { NextResponse, type NextRequest } from "next/server";

import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

const ROLES = new Set(["super-admin", "moderator", "analyst"]);

/**
 * Invites a new back-office admin: creates their `auth.users` row via
 * Supabase's invite email (service role only — the browser client can't do
 * this) and adds them to `admins` so `/auth/callback` lets them in the
 * moment they accept. Guarded by the caller's own admin session, checked
 * the same way `(dashboard)/layout.tsx` does.
 */
export async function POST(request: NextRequest) {
  const caller = createClient();
  const {
    data: { user },
  } = await caller.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const { data: callerAdmin } = await caller
    .from("admins")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();
  if (!callerAdmin) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }
  const { email, name, role } = (body as Record<string, unknown>) ?? {};
  if (typeof email !== "string" || !email.trim()) {
    return NextResponse.json({ error: "email_required" }, { status: 400 });
  }
  if (typeof role !== "string" || !ROLES.has(role)) {
    return NextResponse.json({ error: "invalid_role" }, { status: 400 });
  }

  const admin = createAdminClient();
  const { origin } = request.nextUrl;
  const { data: invited, error: inviteError } =
    await admin.auth.admin.inviteUserByEmail(email.trim(), {
      // `flow=invite` survives the redirect (Supabase only appends `code`)
      // so `/auth/callback` knows to send this session to set a password
      // first, instead of straight into the dashboard.
      redirectTo: `${origin}/auth/callback?redirect=/&flow=invite`,
    });

  if (inviteError || !invited.user) {
    // Supabase's own message is already admin-facing and specific enough
    // ("User already registered", rate limits, invalid email…).
    return NextResponse.json(
      { error: inviteError?.message ?? "invite_failed" },
      { status: 422 },
    );
  }

  const { error: insertError } = await admin.from("admins").insert({
    user_id: invited.user.id,
    role: role as "super-admin" | "moderator" | "analyst",
    name: typeof name === "string" ? name.trim() : "",
  });
  if (insertError) {
    return NextResponse.json({ error: insertError.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
