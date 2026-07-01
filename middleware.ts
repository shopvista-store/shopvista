import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";
import { ADMIN_COOKIE } from "@/lib/admin-auth-edge";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Admin routes — gate behind cookie set by /admin/login.
  const isAdminRoute =
    (pathname.startsWith("/admin") && !pathname.startsWith("/admin/login")) ||
    pathname.startsWith("/super-admin");

  if (isAdminRoute) {
    const token = request.cookies.get(ADMIN_COOKIE)?.value;
    const expected = process.env.ADMIN_TOKEN_HASH;
    // We re-derive the token from env on the edge.
    const computed = await edgeAdminToken();
    if (!token || token !== (expected || computed)) {
      const url = request.nextUrl.clone();
      url.pathname = "/admin/login";
      url.searchParams.set("next", pathname);
      return NextResponse.redirect(url);
    }
  }

  return await updateSession(request);
}

async function edgeAdminToken(): Promise<string> {
  const username = process.env.ADMIN_USERNAME?.trim() || "admin";
  const password = process.env.ADMIN_PASSWORD?.trim() || "ohp-admin-2026";
  const data = new TextEncoder().encode(`${username}:${password}`);
  const buf = await crypto.subtle.digest("SHA-256", data);
  const arr = Array.from(new Uint8Array(buf));
  return arr.map((b) => b.toString(16).padStart(2, "0")).join("");
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
