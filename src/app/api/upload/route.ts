import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { ALLOWED_UPLOAD_MIME_TYPES, MAX_UPLOAD_SIZE_BYTES } from "@/lib/validations";
import { getSessionUser, isStaffRole } from "@/lib/auth";
import { appendActivityLog, createId, updateStore } from "@/lib/data/store";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import type { MediaAsset } from "@/lib/types";

export async function POST(request: Request) {
  const formData = await request.formData().catch(() => null);
  if (!formData) {
    return NextResponse.json({ error: "No upload payload received." }, { status: 400 });
  }

  const file = formData.get("file");
  const category = String(formData.get("category") || "general") as MediaAsset["category"];
  const scope = String(formData.get("scope") || "public"); // "public" | "admin"

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Missing file." }, { status: 400 });
  }

  if (scope === "admin") {
    const user = await getSessionUser();
    if (!user || !isStaffRole(user.role)) {
      return NextResponse.json({ error: "Unauthorized upload." }, { status: 401 });
    }
  }

  if (!ALLOWED_UPLOAD_MIME_TYPES.has(file.type)) {
    return NextResponse.json(
      {
        error:
          "Unsupported file type. Allowed: JPEG, PNG, WebP, SVG, PDF, DOC, DOCX, XLSX, CSV.",
      },
      { status: 400 }
    );
  }

  if (file.size > MAX_UPLOAD_SIZE_BYTES) {
    return NextResponse.json(
      { error: "File exceeds the 5 MB upload limit." },
      { status: 400 }
    );
  }

  const ext = path.extname(file.name).replace(/[^a-zA-Z0-9.]/g, "") || ".bin";
  const safeBase = `${Date.now()}-${crypto.randomBytes(4).toString("hex")}${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  // Use Supabase Storage when configured
  const adminSupabase = createAdminSupabaseClient();
  let publicUrl = "";

  if (adminSupabase) {
    const bucket = scope === "admin" && category !== "document" ? "public-media" : "private-documents";
    const storagePath = `${category}/${safeBase}`;
    const { error } = await adminSupabase.storage
      .from(bucket)
      .upload(storagePath, buffer, {
        contentType: file.type,
        upsert: false,
      });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    if (bucket === "public-media") {
      publicUrl = adminSupabase.storage.from(bucket).getPublicUrl(storagePath).data.publicUrl;
    } else {
      publicUrl = `storage://${bucket}/${storagePath}`;
    }
  } else {
    try {
      const uploadDir = path.join(process.cwd(), "public", "uploads");
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }
      fs.writeFileSync(path.join(uploadDir, safeBase), buffer);
      publicUrl = `/uploads/${safeBase}`;
    } catch {
      return NextResponse.json(
        {
          error:
            "File storage is read-only in this environment. Configure Supabase Storage to enable persistent uploads.",
        },
        { status: 500 }
      );
    }
  }

  const user = await getSessionUser();
  const asset: MediaAsset = {
    id: createId("med"),
    fileName: safeBase,
    originalName: file.name,
    mimeType: file.type,
    sizeBytes: file.size,
    url: publicUrl,
    category: ["logo", "project", "team", "article", "document", "general"].includes(category)
      ? category
      : "general",
    uploadedBy: user?.email || "public-booking-form",
    createdAt: new Date().toISOString(),
  };

  if (scope === "admin") {
    updateStore((draft) => {
      draft.media.unshift(asset);
      appendActivityLog(draft, {
        actorEmail: user?.email || "staff",
        actorRole: user?.role || "admin",
        action: "MEDIA_UPLOADED",
        entityType: "media",
        entityId: asset.id,
        details: `Uploaded ${asset.originalName} (${asset.category})`,
      });
    });
  }

  return NextResponse.json({
    url: asset.url,
    fileName: asset.originalName,
    asset,
  });
}
