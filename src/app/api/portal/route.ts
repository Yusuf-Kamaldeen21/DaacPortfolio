import { NextResponse } from "next/server";
import { z } from "zod";
import { getSessionUser, isStaffRole } from "@/lib/auth";
import { createId, getStore, updateStore } from "@/lib/data/store";

export async function GET() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const store = getStore();
  const projects = isStaffRole(user.role)
    ? store.clientProjects
    : store.clientProjects.filter(
        (p) => p.clientEmail.toLowerCase() === user.email.toLowerCase()
      );

  const consultations = isStaffRole(user.role)
    ? store.consultations
    : store.consultations.filter(
        (c) => c.email.toLowerCase() === user.email.toLowerCase()
      );

  return NextResponse.json({ user, projects, consultations });
}

const messageSchema = z.object({
  projectId: z.string().min(1),
  type: z.enum(["message", "feedback", "document"]),
  content: z.string().trim().min(2).max(2000),
  fileUrl: z.string().max(500).optional(),
});

export async function POST(request: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const parsed = messageSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid submission" }, { status: 400 });
  }

  let authorized = false;
  let updatedProject = null;

  updateStore((draft) => {
    const project = draft.clientProjects.find((p) => p.id === parsed.data.projectId);
    if (!project) return;
    if (
      !isStaffRole(user.role) &&
      project.clientEmail.toLowerCase() !== user.email.toLowerCase()
    ) {
      return;
    }
    authorized = true;
    if (parsed.data.type === "message") {
      project.messages.push({
        id: createId("msg"),
        senderName: user.fullName,
        senderRole: isStaffRole(user.role) ? "consultant" : "client",
        body: parsed.data.content,
        createdAt: new Date().toISOString(),
      });
    } else if (parsed.data.type === "feedback") {
      project.feedback = parsed.data.content;
    } else if (parsed.data.type === "document" && parsed.data.fileUrl) {
      project.documents.push({
        id: createId("doc"),
        title: parsed.data.content,
        type: isStaffRole(user.role) ? "report" : "client_upload",
        fileUrl: parsed.data.fileUrl,
        uploadedBy: user.fullName,
        uploadedAt: new Date().toISOString(),
      });
    }
    updatedProject = project;
  });

  if (!authorized || !updatedProject) {
    return NextResponse.json({ error: "Project not found or unauthorized" }, { status: 403 });
  }

  return NextResponse.json({ project: updatedProject });
}
