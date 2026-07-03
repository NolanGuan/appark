import { NextResponse } from "next/server";
import { appDataService } from "@/lib/app-data-service";

export async function GET() {
  const watchlist = await appDataService.listWatchlist();

  return NextResponse.json({ watchlist });
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as { appId?: string };

  return NextResponse.json({
    ok: true,
    watchlistItem: {
      id: `watch_${body.appId ?? "new"}`,
      appId: body.appId ?? null,
      status: "created",
    },
  });
}
