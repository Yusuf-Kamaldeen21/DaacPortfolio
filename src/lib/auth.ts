import crypto from "node:crypto";
import { cookies } from "next/headers";
import type { UserRole } from "@/lib/types";
import { createServerSupabaseClient, isServerSupabaseConfigured } from "@/lib/supabase/server";

export const SESSION_COOKIE_NAME = "daac_session";
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 12; // 12 hours

export interface SessionUser {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  mode: "supabase" | "demo";
}

function getSessionSecret(): string {
  return (
    process.env.AUTH_SESSION_SECRET ||
    "daac-dev-local-session-secret-change-in-production-2026"
  );
}

function signPayload(payloadB64: string): string {
  return crypto
    .createHmac("sha256", getSessionSecret())
    .update(payloadB64)
    .digest("base64url");
}

export function createDemoSessionToken(user: Omit<SessionUser, "mode">): string {
  const payload = {
    ...user,
    mode: "demo" as const,
    exp: Math.floor(Date.now() / 1000) + SESSION_MAX_AGE_SECONDS,
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = signPayload(payloadB64);
  return `${payloadB64}.${sig}`;
}

export function verifyDemoSessionToken(token: string): SessionUser | null {
  try {
    const [payloadB64, sig] = token.split(".");
    if (!payloadB64 || !sig) return null;
    const expected = signPayload(payloadB64);
    const sigBuf = Buffer.from(sig);
    const expBuf = Buffer.from(expected);
    if (sigBuf.length !== expBuf.length) return null;
    if (!crypto.timingSafeEqual(sigBuf, expBuf)) return null;

    const decoded = JSON.parse(
      Buffer.from(payloadB64, "base64url").toString("utf-8")
    ) as SessionUser & { exp: number };

    if (!decoded.exp || decoded.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return {
      id: decoded.id,
      email: decoded.email,
      fullName: decoded.fullName,
      role: decoded.role,
      mode: "demo",
    };
  } catch {
    return null;
  }
}

export async function getSessionUser(): Promise<SessionUser | null> {
  if (isServerSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (!supabase) return null;
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return null;

    const { data: profile } = await supabase
      .from("profiles")
      .select("id, email, full_name, role, active")
      .eq("id", user.id)
      .single();

    if (!profile || !profile.active) return null;
    return {
      id: profile.id,
      email: profile.email,
      fullName: profile.full_name,
      role: profile.role as UserRole,
      mode: "supabase",
    };
  }

  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyDemoSessionToken(token);
}

export function isStaffRole(role: UserRole): boolean {
  return ["super_admin", "admin", "content_editor", "consultant"].includes(role);
}

export function isAdminRole(role: UserRole): boolean {
  return ["super_admin", "admin"].includes(role);
}

export function getDemoCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  };
}

export function verifyDemoCredentials(
  email: string,
  password: string
): Omit<SessionUser, "mode"> | null {
  const normalized = email.trim().toLowerCase();
  const adminEmail = (
    process.env.DEMO_ADMIN_EMAIL || "admin@daacdataconsult.com.ng"
  ).toLowerCase();
  const adminPassword = process.env.DEMO_ADMIN_PASSWORD || "ChangeMe2026!";

  const clientEmail = (
    process.env.DEMO_CLIENT_EMAIL || "client@example.org"
  ).toLowerCase();
  const clientPassword = process.env.DEMO_CLIENT_PASSWORD || "ClientDemo2026!";

  if (normalized === adminEmail && password === adminPassword) {
    return {
      id: "usr-super-1",
      email: adminEmail,
      fullName: "Alex Aliyu",
      role: "super_admin",
    };
  }

  if (normalized === clientEmail && password === clientPassword) {
    return {
      id: "usr-client-demo",
      email: clientEmail,
      fullName: "Sample Client User",
      role: "client",
    };
  }

  return null;
}
