import { NextResponse } from "next/server";
import { getSessionUser, isAdminRole, isStaffRole } from "@/lib/auth";
import { appendActivityLog, createId, getStore, isDemoMode, updateStore } from "@/lib/data/store";
import type { DataStore } from "@/lib/types";
import { slugify } from "@/lib/utils";

export async function GET() {
  const user = await getSessionUser();
  if (!user || !isStaffRole(user.role)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({
    store: getStore(),
    user,
    demoMode: isDemoMode(),
  });
}

type EntityKey =
  | "services"
  | "industries"
  | "projects"
  | "team"
  | "articles"
  | "resources"
  | "metrics"
  | "testimonials"
  | "partners"
  | "users"
  | "media";

export async function PATCH(request: Request) {
  const user = await getSessionUser();
  if (!user || !isStaffRole(user.role)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json().catch(() => null)) as {
    action?: string;
    section?: "settings" | "homepage" | "corporate";
    entity?: EntityKey;
    id?: string;
    payload?: Record<string, unknown>;
  } | null;

  if (!body?.action) {
    return NextResponse.json({ error: "Missing action" }, { status: 400 });
  }

  // Settings / users require admin role
  if (
    (body.section === "settings" || body.entity === "users") &&
    !isAdminRole(user.role)
  ) {
    return NextResponse.json(
      { error: "Administrator privileges required for this action." },
      { status: 403 }
    );
  }

  let updatedStore: DataStore | null = null;
  let resultItem: unknown = null;

  try {
    updatedStore = updateStore((draft) => {
      if (body.action === "update_section" && body.section && body.payload) {
        if (body.section === "settings") {
          draft.settings = {
            ...draft.settings,
            ...body.payload,
            socialLinks: {
              ...draft.settings.socialLinks,
              ...((body.payload.socialLinks as Record<string, string>) || {}),
            },
          } as DataStore["settings"];
        } else if (body.section === "homepage") {
          draft.homepage = {
            ...draft.homepage,
            ...body.payload,
          } as DataStore["homepage"];
        } else if (body.section === "corporate") {
          draft.corporate = {
            ...draft.corporate,
            ...body.payload,
          } as DataStore["corporate"];
        }
        appendActivityLog(draft, {
          actorEmail: user.email,
          actorRole: user.role,
          action: "SECTION_UPDATED",
          entityType: body.section,
          entityId: body.section,
          details: `Updated ${body.section} configuration`,
        });
        return;
      }

      if (body.entity && body.action === "upsert" && body.payload) {
        const list = draft[body.entity] as unknown as Array<Record<string, unknown>>;
        const now = new Date().toISOString();
        const itemId =
          typeof body.payload.id === "string" && body.payload.id.length > 0
            ? body.payload.id
            : createId(body.entity.slice(0, 3));

        const existingIndex = list.findIndex((row) => row.id === itemId);
        const autoSlug =
          typeof body.payload.slug === "string" && body.payload.slug.trim()
            ? slugify(body.payload.slug)
            : typeof body.payload.title === "string"
              ? slugify(body.payload.title)
              : typeof body.payload.name === "string"
                ? slugify(body.payload.name)
                : undefined;

        if (existingIndex >= 0) {
          list[existingIndex] = {
            ...list[existingIndex],
            ...body.payload,
            ...(autoSlug && "slug" in list[existingIndex] ? { slug: autoSlug } : {}),
            updatedAt: now,
          };
          resultItem = list[existingIndex];
          appendActivityLog(draft, {
            actorEmail: user.email,
            actorRole: user.role,
            action: "ITEM_UPDATED",
            entityType: body.entity,
            entityId: itemId,
            details: `Updated ${body.entity} item (${String(body.payload.title || body.payload.name || body.payload.label || itemId)})`,
          });
        } else {
          const newRecord = {
            ...body.payload,
            id: itemId,
            ...(autoSlug ? { slug: autoSlug } : {}),
            createdAt: now,
            updatedAt: now,
          };
          list.unshift(newRecord);
          resultItem = newRecord;
          appendActivityLog(draft, {
            actorEmail: user.email,
            actorRole: user.role,
            action: "ITEM_CREATED",
            entityType: body.entity,
            entityId: itemId,
            details: `Created ${body.entity} item (${String(body.payload.title || body.payload.name || body.payload.label || itemId)})`,
          });
        }
        return;
      }

      if (body.entity && body.action === "delete" && body.id) {
        const list = draft[body.entity] as unknown as Array<Record<string, unknown>>;
        const idx = list.findIndex((row) => row.id === body.id);
        if (idx >= 0) {
          list.splice(idx, 1);
          appendActivityLog(draft, {
            actorEmail: user.email,
            actorRole: user.role,
            action: "ITEM_DELETED",
            entityType: body.entity,
            entityId: body.id,
            details: `Deleted ${body.entity} item ${body.id}`,
          });
        }
      }
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Update failed" },
      { status: 500 }
    );
  }

  return NextResponse.json({
    ok: true,
    item: resultItem,
    store: updatedStore,
  });
}
