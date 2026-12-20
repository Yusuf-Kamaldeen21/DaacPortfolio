import { NextResponse } from "next/server";
import { z } from "zod";
import { appendActivityLog, updateStore } from "@/lib/data/store";
import { getSessionUser, isAdminRole, isStaffRole } from "@/lib/auth";

const patchSchema = z.object({
  status: z.enum(["unread", "read", "responded", "archived"]).optional(),
  responseNote: z.string().max(4000).optional(),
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
  const parsed = patchSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  let updated = null;
  updateStore((draft) => {
    const item = draft.enquiries.find((e) => e.id === id);
    if (!item) return;
    if (parsed.data.status) {
      item.status = parsed.data.status;
      if (parsed.data.status === "responded") {
        item.respondedAt = new Date().toISOString();
      }
    }
    if (parsed.data.responseNote !== undefined) {
      item.responseNote = parsed.data.responseNote;
    }
    updated = { ...item };
    appendActivityLog(draft, {
      actorEmail: user.email,
      actorRole: user.role,
      action: "ENQUIRY_UPDATED",
      entityType: "enquiry",
      entityId: item.id,
      details: `Enquiry marked ${item.status}`,
    });
  });

  if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ enquiry: updated });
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
  let ok = false;
  updateStore((draft) => {
    const idx = draft.enquiries.findIndex((e) => e.id === id);
    if (idx === -1) return;
    draft.enquiries.splice(idx, 1);
    ok = true;
  });
  return ok
    ? NextResponse.json({ ok: true })
    : NextResponse.json({ error: "Not found" }, { status: 404 });
}
