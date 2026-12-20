import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { isDemoMode } from "@/lib/data/store";

export async function GET() {
  const user = await getSessionUser();
  return NextResponse.json({
    user,
    demoMode: isDemoMode(),
  });
}
