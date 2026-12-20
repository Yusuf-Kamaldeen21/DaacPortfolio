import { NextResponse } from "next/server";
import { getStore } from "@/lib/data/store";
import { getSessionUser, isStaffRole } from "@/lib/auth";
import { csvEscape } from "@/lib/utils";

export async function GET() {
  const user = await getSessionUser();
  if (!user || !isStaffRole(user.role)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const store = getStore();
  const headers = [
    "Reference Number",
    "Full Name",
    "Organization",
    "Email",
    "Phone",
    "Service",
    "Preferred Date",
    "Preferred Time",
    "Type",
    "Budget",
    "Status",
    "Rescheduled Date",
    "Rescheduled Time",
    "Internal Notes",
    "Created At",
  ];

  const rows = store.consultations.map((c) =>
    [
      c.referenceNumber,
      c.fullName,
      c.organizationName,
      c.email,
      c.phone,
      c.serviceName,
      c.preferredDate,
      c.preferredTime,
      c.consultationType,
      c.estimatedBudget,
      c.status,
      c.rescheduledDate || "",
      c.rescheduledTime || "",
      c.internalNotes,
      c.createdAt,
    ]
      .map(csvEscape)
      .join(",")
  );

  const csv = [headers.map(csvEscape).join(","), ...rows].join("\n");

  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="daac-consultations-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
