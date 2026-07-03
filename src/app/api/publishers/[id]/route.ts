import { NextResponse } from "next/server";
import { appDataService } from "@/lib/app-data-service";

type Context = {
  params: Promise<unknown>;
};

export async function GET(_request: Request, context: Context) {
  const { id } = (await context.params) as { id: string };
  const publisher = await appDataService.getPublisherById(id);

  if (!publisher) {
    return NextResponse.json({ error: "Publisher not found" }, { status: 404 });
  }

  return NextResponse.json({ publisher });
}
