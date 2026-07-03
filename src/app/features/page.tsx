import type { Metadata } from "next";
import { PublicFooter } from "@/components/marketing/public-footer";
import { PublicHeader } from "@/components/marketing/public-header";
import { CapabilityGrid } from "@/components/marketing/section-blocks";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Features",
  description:
    "Explore Appark Data features for charts, advanced search, comparison, monitoring, alerts, saved views, and exports.",
  path: "/features",
});

export default function FeaturesPage() {
  return (
    <>
      <PublicHeader />
      <main>
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-slate-950">
              One web workspace for app data discovery, comparison, and monitoring.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600">
              The feature set is structured around repeatable growth workflows,
              not mobile-style screens: search, filter, compare, save, monitor,
              and export from one desktop surface.
            </p>
          </div>
        </section>
        <CapabilityGrid />
      </main>
      <PublicFooter />
    </>
  );
}
