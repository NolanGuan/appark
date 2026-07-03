import type { Metadata } from "next";
import { CapabilityGrid, SeoLinkGrid } from "@/components/marketing/section-blocks";
import { MiniProductSurface } from "@/components/marketing/mini-product-surface";
import { PublicFooter } from "@/components/marketing/public-footer";
import { PublicHeader } from "@/components/marketing/public-header";
import { JsonLd } from "@/components/ui/json-ld";
import { appDataService } from "@/lib/app-data-service";
import { buildMetadata, organizationJsonLd, softwareJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "App market intelligence for indie developers",
  description:
    "Track app charts, downloads, revenue, rank movers, competitors, publishers, alerts, and exports in a web-first market intelligence workspace.",
  path: "/",
  keywords: [
    "app market intelligence",
    "app data",
    "app store analytics",
    "mobile app competitor tracking",
  ],
});

export default async function HomePage() {
  const snapshot = await appDataService.getDashboardSnapshot();

  return (
    <>
      <PublicHeader />
      <main>
        <MiniProductSurface apps={snapshot.apps} series={snapshot.series} />
        <CapabilityGrid />
        <SeoLinkGrid />
      </main>
      <PublicFooter />
      <JsonLd data={organizationJsonLd()} />
      <JsonLd data={softwareJsonLd()} />
    </>
  );
}
