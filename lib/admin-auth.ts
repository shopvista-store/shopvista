import "server-only";
import { cookies } from "next/headers";
import { createHash, timingSafeEqual } from "crypto";

export const ADMIN_COOKIE = "ohp-admin-session";

const DEFAULT_USERNAME = "admin";
const DEFAULT_PASSWORD = "ohp-admin-2026";

export function getAdminUsername(): string {
  return process.env.ADMIN_USERNAME?.trim() || DEFAULT_USERNAME;
}

export function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD?.trim() || DEFAULT_PASSWORD;
}

/** Token stored in the cookie — sha256 of username:password.
 *  Anyone who knows the env-configured pair can re-derive it; nobody else can. */
export function adminToken(): string {
  return createHash("sha256")
    .update(`${getAdminUsername()}:${getAdminPassword()}`)
    .digest("hex");
}

function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  if (ab.length !== bb.length) return false;
  return timingSafeEqual(ab, bb);
}

export function verifyCredentials(username: string, password: string): boolean {
  return (
    safeEqual(username.trim(), getAdminUsername()) &&
    safeEqual(password, getAdminPassword())
  );
}

export function verifyToken(token: string | undefined | null): boolean {
  if (!token) return false;
  return safeEqual(token, adminToken());
}

export async function isAdminAuthed(): Promise<boolean> {
  const store = await cookies();
  return verifyToken(store.get(ADMIN_COOKIE)?.value);
}
