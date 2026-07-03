import { NextResponse } from "next/server";
import { appDataService } from "@/lib/app-data-service";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const format = url.searchParams.get("format") === "csv" ? "csv" : "xlsx";
  const job = await appDataService.createExport(format);

  return NextResponse.json({ job });
}
