import { NextResponse } from "next/server";
import { appDataService } from "@/lib/app-data-service";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const query = url.searchParams.get("q") ?? "";
  const result = await appDataService.search(query);

  return NextResponse.json(result);
}
