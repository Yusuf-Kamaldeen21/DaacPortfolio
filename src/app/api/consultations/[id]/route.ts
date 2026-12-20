import { NextResponse } from "next/server";
import { z } from "zod";
import { appendActivityLog, updateStore } from "@/lib/data/store";
import { getSessionUser, isAdminRole, isStaffRole } from "@/lib/auth";
import { sendEmailSafe } from "@/lib/email";

const patchSchema = z.object({
  status: z
    .enum(["pending", "approved", "rescheduled", "declined", "completed"])
    .optional(),
  internalNotes: z.string().max(4000).optional(),
  assignedTo: z.string().max(120).nullable().optional(),
  rescheduledDate: z.string().max(30).nullable().optional(),
  rescheduledTime: z.string().max(30).nullable().optional(),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  if (!user || !isStaffRole(user.role)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const body = await request.json().catch(() => null);
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid update payload" }, { status: 400 });
  }

  let updated = null as ReturnType<typeof Object> | null;
  let notifyInfo: {
    email: string;
    name: string;
    ref: string;
    status: string;
    date: string;
    time: string;
  } | null = null;

  updateStore((draft) => {
    const item = draft.consultations.find((c) => c.id === id);
    if (!item) return;

    const prevStatus = item.status;
    if (parsed.data.status !== undefined) item.status = parsed.data.status;
    if (parsed.data.internalNotes !== undefined)
      item.internalNotes = parsed.data.internalNotes;
    if (parsed.data.assignedTo !== undefined)
      item.assignedTo = parsed.data.assignedTo;
    if (parsed.data.rescheduledDate !== undefined)
      item.rescheduledDate = parsed.data.rescheduledDate;
    if (parsed.data.rescheduledTime !== undefined)
      item.rescheduledTime = parsed.data.rescheduledTime;
    item.updatedAt = new Date().toISOString();

    updated = { ...item };

    appendActivityLog(draft, {
      actorEmail: user.email,
      actorRole: user.role,
      action: "CONSULTATION_UPDATED",
      entityType: "consultation",
      entityId: item.id,
      details: `${item.referenceNumber} status: ${prevStatus} → ${item.status}`,
    });

    if (parsed.data.status && parsed.data.status !== prevStatus) {
      notifyInfo = {
        email: item.email,
        name: item.fullName,
        ref: item.referenceNumber,
        status: item.status,
        date: item.rescheduledDate || item.preferredDate,
        time: item.rescheduledTime || item.preferredTime,
      };
    }
  });

  if (!updated) {
    return NextResponse.json({ error: "Consultation not found" }, { status: 404 });
  }

  if (notifyInfo) {
    const info = notifyInfo as {
      email: string;
      name: string;
      ref: string;
      status: string;
      date: string;
      time: string;
    };
    await sendEmailSafe({
      to: info.email,
      subject: `Update on Consultation ${info.ref} — DAAC Data Consult`,
      html: `<p>Dear ${info.name},</p><p>Your consultation request <strong>${info.ref}</strong> has been updated to: <strong>${info.status.toUpperCase()}</strong>.</p><p>Scheduled slot: ${info.date} at ${info.time}</p>`,
    });
  }

  return NextResponse.json({ consultation: updated });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  if (!user || !isAdminRole(user.role)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await context.params;
  let removed = false;

  updateStore((draft) => {
    const idx = draft.consultations.findIndex((c) => c.id === id);
    if (idx === -1) return;
    const [item] = draft.consultations.splice(idx, 1);
    removed = true;
    appendActivityLog(draft, {
      actorEmail: user.email,
      actorRole: user.role,
      action: "CONSULTATION_DELETED",
      entityType: "consultation",
      entityId: id,
      details: `Removed ${item.referenceNumber}`,
    });
  });

  if (!removed) {
    return NextResponse.json({ error: "Consultation not found" }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
