import type { Metadata } from "next";
import { DashboardClient } from "@/components/dashboard/dashboard-client";
import { appDataService } from "@/lib/app-data-service";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Workspace dashboard",
  description:
    "Desktop app intelligence workspace with search, filters, charts, comparison, monitoring, alerts, saved views, and exports.",
  path: "/dashboard",
});

export default async function DashboardPage() {
  const snapshot = await appDataService.getDashboardSnapshot();

  return <DashboardClient snapshot={snapshot} />;
}
