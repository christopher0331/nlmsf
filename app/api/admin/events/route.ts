import { NextResponse } from "next/server";
import { getPrisma } from "@/lib/prisma";
import { isAuthenticated } from "@/lib/auth";
import {
  persistClinicalTrialPerspectivesSchedule,
  withClinicalTrialPerspectivesSchedule,
} from "@/lib/clinical-trial-perspectives";

export async function GET() {
  const ok = await isAuthenticated();
  if (!ok) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const prisma = await getPrisma();
  const rows = await prisma.event.findMany({ orderBy: { eventAt: "desc" } });
  await persistClinicalTrialPerspectivesSchedule(rows);
  const events = rows.map((event) => withClinicalTrialPerspectivesSchedule(event));
  return NextResponse.json(events);
}
