import { NextResponse } from "next/server";
import { appDataService } from "@/lib/app-data-service";
import type { AppCategory, Store } from "@/lib/types";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const store = (url.searchParams.get("store") ?? "all") as Store | "all";
  const country = url.searchParams.get("country") ?? "Global";
  const category = (url.searchParams.get("category") ??
    "All Categories") as AppCategory | "All Categories";
  const apps = await appDataService.listTopCharts({ store, country, category });

  return NextResponse.json({ apps });
}
