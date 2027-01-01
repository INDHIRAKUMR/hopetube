import { NextResponse } from "next/server";
import { db, isDatabaseConfigured } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isDatabaseConfigured())) return NextResponse.json({ status: "not_ready", database: "not_configured" }, { status: 503 });
  try {
    await db.query("SELECT 1");
    return NextResponse.json({ status: "ok", database: "ok" }, { status: 200 });
  } catch {
    return NextResponse.json({ status: "not_ready", database: "unavailable" }, { status: 503 });
  }
}
