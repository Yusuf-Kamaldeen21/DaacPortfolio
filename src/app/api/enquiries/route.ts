import { NextResponse } from "next/server";
import { contactEnquirySchema } from "@/lib/validations";
import { appendActivityLog, createId, getStore, updateStore } from "@/lib/data/store";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { notifyEnquirySubmitted } from "@/lib/email";
import { getSessionUser, isStaffRole } from "@/lib/auth";
import type { ContactEnquiry } from "@/lib/types";

export async function GET() {
  const user = await getSessionUser();
  if (!user || !isStaffRole(user.role)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ enquiries: getStore().enquiries });
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`enquiry:${ip}`, 10, 60_000 * 10);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many messages submitted. Please wait a few minutes." },
      { status: 429 }
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = contactEnquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please check the required enquiry fields.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const enquiry: ContactEnquiry = {
    id: createId("enq"),
    fullName: parsed.data.fullName,
    organization: parsed.data.organization || "",
    email: parsed.data.email,
    phone: parsed.data.phone || "",
    subject: parsed.data.subject,
    message: parsed.data.message,
    privacyConsent: true,
    status: "unread",
    responseNote: "",
    respondedAt: null,
    createdAt: new Date().toISOString(),
  };

  updateStore((draft) => {
    draft.enquiries.unshift(enquiry);
    const currentMonth = draft.analytics.monthlyVisitors.at(-1);
    if (currentMonth) currentMonth.enquiries += 1;
    appendActivityLog(draft, {
      actorEmail: enquiry.email,
      actorRole: "public",
      action: "ENQUIRY_SUBMITTED",
      entityType: "enquiry",
      entityId: enquiry.id,
      details: `Enquiry "${enquiry.subject}" from ${enquiry.fullName}`,
    });
  });

  await notifyEnquirySubmitted(enquiry);

  return NextResponse.json(
    {
      id: enquiry.id,
      message: "Thank you for contacting DAAC Data Consult. Our team will respond shortly.",
    },
    { status: 201 }
  );
}
