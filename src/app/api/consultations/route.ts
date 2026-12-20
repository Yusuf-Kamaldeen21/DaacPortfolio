import { NextResponse } from "next/server";
import { consultationSchema } from "@/lib/validations";
import { appendActivityLog, createId, getStore, updateStore } from "@/lib/data/store";
import { generateReferenceNumber } from "@/lib/utils";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { notifyConsultationSubmitted } from "@/lib/email";
import { getSessionUser, isStaffRole } from "@/lib/auth";
import type { ConsultationRequest } from "@/lib/types";

export async function GET() {
  const user = await getSessionUser();
  if (!user || !isStaffRole(user.role)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const store = getStore();
  return NextResponse.json({ consultations: store.consultations });
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`consultation:${ip}`, 8, 60_000 * 10);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        error: `Too many requests. Please try again in ${limit.resetInSeconds} seconds.`,
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }

  const parsed = consultationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please check the highlighted form fields.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const now = new Date().toISOString();
  const referenceNumber = generateReferenceNumber("DAAC");

  const booking: ConsultationRequest = {
    id: createId("con"),
    referenceNumber,
    fullName: data.fullName,
    organizationName: data.organizationName || "",
    email: data.email,
    phone: data.phone,
    serviceId: data.serviceId ?? null,
    serviceName: data.serviceName,
    preferredDate: data.preferredDate,
    preferredTime: data.preferredTime,
    consultationType: data.consultationType,
    projectDescription: data.projectDescription,
    estimatedBudget: data.estimatedBudget || "",
    attachmentUrl: data.attachmentUrl ?? null,
    attachmentName: data.attachmentName ?? null,
    privacyConsent: true,
    status: "pending",
    internalNotes: "",
    assignedTo: null,
    rescheduledDate: null,
    rescheduledTime: null,
    createdAt: now,
    updatedAt: now,
  };

  updateStore((draft) => {
    draft.consultations.unshift(booking);
    const currentMonth = draft.analytics.monthlyVisitors.at(-1);
    if (currentMonth) currentMonth.bookings += 1;
    appendActivityLog(draft, {
      actorEmail: data.email,
      actorRole: "public",
      action: "CONSULTATION_SUBMITTED",
      entityType: "consultation",
      entityId: booking.id,
      details: `${booking.referenceNumber} submitted by ${booking.fullName} for ${booking.serviceName} (pending approval).`,
    });
  });

  await notifyConsultationSubmitted(booking);

  return NextResponse.json(
    {
      referenceNumber: booking.referenceNumber,
      status: booking.status,
      message:
        "Your consultation request has been received and is pending review. It is not confirmed until approved by our team.",
      booking: {
        id: booking.id,
        referenceNumber: booking.referenceNumber,
        serviceName: booking.serviceName,
        preferredDate: booking.preferredDate,
        preferredTime: booking.preferredTime,
        consultationType: booking.consultationType,
        status: booking.status,
      },
    },
    { status: 201 }
  );
}
