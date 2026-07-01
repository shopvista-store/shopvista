import { NextResponse } from "next/server";
import { ADMIN_COOKIE } from "@/lib/admin-auth-edge";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const res = NextResponse.redirect(`${url.origin}/admin/login`);
  res.cookies.delete(ADMIN_COOKIE);
  return res;
}

export async function POST(request: Request) {
  return GET(request);
}
