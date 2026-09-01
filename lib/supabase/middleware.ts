import { NextResponse, type NextRequest } from "next/server";
import { createServerClient, type CookieOptions } from "@supabase/ssr";

import type { Database } from "./database.types";

type CookieToSet = { name: string; value: string; options?: CookieOptions };

/** Routes reachable without a session. */
const PUBLIC_PATHS = ["/login", "/auth"];

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/**
 * Refreshes the Supabase session on every request and gates the back-office:
 * no session, or a session whose user is not in `admins`, is bounced to
 * `/login`. Signed-in admins hitting `/login` are sent to the overview.
 *
 * Any failure here (missing `NEXT_PUBLIC_SUPABASE_*` env vars in the deploy
 * environment, Supabase unreachable) must not turn into an opaque
 * `MIDDLEWARE_INVOCATION_FAILED` 500 on every URL: public routes are let
 * through so `/login` still renders, everything else is redirected there.
 */
export async function updateSession(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isPublic = PUBLIC_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`));

  const bounceToLogin = (reason?: string) => {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.search = "";
    url.searchParams.set("redirect", pathname);
    if (reason) url.searchParams.set("error", reason);
    return NextResponse.redirect(url);
  };

  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    // The deploy is missing its Supabase configuration — nothing can be
    // authenticated. Let public pages render; send the rest to /login.
    return isPublic ? NextResponse.next({ request }) : bounceToLogin("config");
  }

  let response = NextResponse.next({ request });

  try {
    const supabase = createServerClient<Database>(SUPABASE_URL, SUPABASE_ANON_KEY, {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet: CookieToSet[]) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options),
          );
        },
      },
    });

    const {
      data: { user },
    } = await supabase.auth.getUser();

    let isAdmin = false;
    if (user) {
      const { data } = await supabase
        .from("admins")
        .select("user_id")
        .eq("user_id", user.id)
        .maybeSingle();
      isAdmin = Boolean(data);
    }

    if (!isAdmin && !isPublic) {
      return bounceToLogin();
    }

    if (isAdmin && pathname === "/login") {
      const url = request.nextUrl.clone();
      url.pathname = "/";
      url.search = "";
      return NextResponse.redirect(url);
    }

    return response;
  } catch {
    return isPublic ? NextResponse.next({ request }) : bounceToLogin("auth");
  }
}
