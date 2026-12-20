import { NextResponse } from "next/server";
import { loginSchema } from "@/lib/validations";
import {
  SESSION_COOKIE_NAME,
  createDemoSessionToken,
  getDemoCookieOptions,
  verifyDemoCredentials,
} from "@/lib/auth";
import { createServerSupabaseClient, isServerSupabaseConfigured } from "@/lib/supabase/server";
import { appendActivityLog, updateStore } from "@/lib/data/store";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`login:${ip}`, 10, 60_000 * 5);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many sign-in attempts. Please wait a few minutes." },
      { status: 429 }
    );
  }

  const parsed = loginSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please provide a valid email and password." },
      { status: 400 }
    );
  }

  const { email, password } = parsed.data;

  if (isServerSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    if (!supabase) {
      return NextResponse.json({ error: "Auth unavailable" }, { status: 500 });
    }
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error || !data.user) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }
    const { data: profile } = await supabase
      .from("profiles")
      .select("id, email, full_name, role, active")
      .eq("id", data.user.id)
      .single();
    if (!profile || !profile.active) {
      await supabase.auth.signOut();
      return NextResponse.json({ error: "Account inactive or unauthorized" }, { status: 403 });
    }
    return NextResponse.json({
      user: {
        id: profile.id,
        email: profile.email,
        fullName: profile.full_name,
        role: profile.role,
        mode: "supabase",
      },
    });
  }

  // Local Demo Auth mode
  const demoUser = verifyDemoCredentials(email, password);
  if (!demoUser) {
    return NextResponse.json(
      { error: "Invalid email or password." },
      { status: 401 }
    );
  }

  const token = createDemoSessionToken(demoUser);
  const res = NextResponse.json({
    user: { ...demoUser, mode: "demo" },
  });
  res.cookies.set(SESSION_COOKIE_NAME, token, getDemoCookieOptions());

  updateStore((draft) => {
    const existing = draft.users.find(
      (u) => u.email.toLowerCase() === demoUser.email.toLowerCase()
    );
    if (existing) existing.lastLoginAt = new Date().toISOString();
    appendActivityLog(draft, {
      actorEmail: demoUser.email,
      actorRole: demoUser.role,
      action: "USER_LOGIN",
      entityType: "auth",
      entityId: demoUser.id,
      details: `Signed in via demo session mode.`,
    });
  });

  return res;
}
