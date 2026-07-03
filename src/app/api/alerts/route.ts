import { NextResponse } from "next/server";
import { appDataService } from "@/lib/app-data-service";

export async function GET() {
  const alerts = await appDataService.listAlerts();

  return NextResponse.json({ alerts });
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as { name?: string };

  return NextResponse.json({
    ok: true,
    alert: {
      id: `alert_${Date.now()}`,
      name: body.name ?? "New alert rule",
      enabled: true,
    },
  });
}
