import { NextResponse } from "next/server";
import { isDemoMode } from "@/lib/data/store";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "daac-data-consult",
    mode: isDemoMode() ? "demo-local" : "supabase-production",
    timestamp: new Date().toISOString(),
  });
}
