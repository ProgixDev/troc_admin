import { redirect } from "next/navigation";

import { AppShell } from "@/components/layout/app-shell";
import { createClient } from "@/lib/supabase/server";

/**
 * Shell for every authenticated route. The middleware already gates access;
 * this second check hands the shell a guaranteed-admin session to render
 * the topbar identity from.
 */
export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: admin } = await supabase
    .from("admins")
    .select("role, name")
    .eq("user_id", user.id)
    .maybeSingle();

  if (!admin) redirect("/login");

  return (
    <AppShell
      account={{
        name: admin.name || user.email || "Admin",
        email: user.email ?? "",
        role: admin.role,
      }}
    >
      {children}
    </AppShell>
  );
}
