import { NextResponse } from "next/server";
import { newsletterSchema } from "@/lib/validations";
import { appendActivityLog, createId, getStore, updateStore } from "@/lib/data/store";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { getSessionUser, isAdminRole } from "@/lib/auth";

export async function GET() {
  const user = await getSessionUser();
  if (!user || !isAdminRole(user.role)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ subscribers: getStore().newsletter });
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`newsletter:${ip}`, 10, 60_000 * 10);
  if (!limit.allowed) {
    return NextResponse.json({ error: "Too many attempts. Please wait." }, { status: 429 });
  }

  const parsed = newsletterSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please enter a valid email address and confirm consent." },
      { status: 400 }
    );
  }

  const email = parsed.data.email.toLowerCase();
  let alreadySubscribed = false;

  updateStore((draft) => {
    if (draft.newsletter.some((n) => n.email.toLowerCase() === email)) {
      alreadySubscribed = true;
      return;
    }
    draft.newsletter.unshift({
      id: createId("sub"),
      email,
      name: parsed.data.name || "",
      consentGiven: true,
      subscribedAt: new Date().toISOString(),
    });
    appendActivityLog(draft, {
      actorEmail: email,
      actorRole: "public",
      action: "NEWSLETTER_SUBSCRIBED",
      entityType: "newsletter",
      entityId: email,
      details: `Subscribed ${email} to Insights updates.`,
    });
  });

  return NextResponse.json({
    ok: true,
    message: alreadySubscribed
      ? "You are already subscribed to DAAC Data Consult insights."
      : "Thank you for subscribing to our insights newsletter.",
  });
}
