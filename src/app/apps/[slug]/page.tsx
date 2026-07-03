import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppIcon } from "@/components/ui/app-icon";
import { JsonLd } from "@/components/ui/json-ld";
import { PublicFooter } from "@/components/marketing/public-footer";
import { PublicHeader } from "@/components/marketing/public-header";
import {
  formatCompactNumber,
  formatCurrency,
  formatPercent,
  formatSigned,
} from "@/lib/format";
import { appDataService } from "@/lib/app-data-service";
import { apps } from "@/lib/mock-data";
import { breadcrumbJsonLd, buildMetadata, siteConfig } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return apps.map((app) => ({ slug: app.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const app = await appDataService.getAppBySlug(slug);

  if (!app) {
    return buildMetadata({
      title: "App profile not found",
      description: "The requested app profile could not be found.",
      path: `/apps/${slug}`,
    });
  }

  return buildMetadata({
    title: `${app.name} app data, downloads, revenue, and rank`,
    description: `${app.name} by ${app.publisherName}: app market intelligence profile with downloads, revenue, category rank, SDK signals, keywords, and competitors.`,
    path: `/apps/${app.slug}`,
    keywords: [app.name, app.publisherName, app.category, "app data", "app analytics"],
  });
}

export default async function AppProfilePage({ params }: Props) {
  const { slug } = await params;
  const app = await appDataService.getAppBySlug(slug);

  if (!app) {
    notFound();
  }

  const similarApps = await Promise.all(
    app.similarAppIds.map((id) => appDataService.getAppById(id)),
  );

  return (
    <>
      <PublicHeader />
      <main className="bg-slate-50">
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
              <div className="flex gap-4">
                <AppIcon icon={app.icon} size="lg" />
                <div>
                  <h1 className="text-4xl font-semibold tracking-normal text-slate-950">
                    {app.name}
                  </h1>
                  <p className="mt-2 text-base text-slate-600">
                    {app.publisherName} · {app.category} · {app.country}
                  </p>
                  <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-600">
                    {app.description}
                  </p>
                </div>
              </div>
              <Link
                href="/dashboard"
                className="inline-flex h-10 items-center justify-center rounded-md bg-slate-950 px-4 text-sm font-semibold text-white hover:bg-slate-800"
              >
                Monitor app
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-5 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_340px] lg:px-8">
          <div className="space-y-5">
            <div className="grid gap-4 md:grid-cols-4">
              {[
                ["Downloads", formatCompactNumber(app.downloads), formatPercent(app.growth)],
                ["Revenue", formatCurrency(app.revenue), formatPercent(app.revenueGrowth)],
                ["Rank", `#${app.rank}`, formatSigned(app.rankChange)],
                ["Rating", app.rating.toFixed(1), `${app.retention}% retention`],
              ].map(([label, value, caption]) => (
                <div key={label} className="rounded-lg border border-slate-200 bg-white p-5">
                  <p className="text-[11px] font-semibold uppercase text-slate-500">
                    {label}
                  </p>
                  <p className="mt-3 text-2xl font-semibold text-slate-950">{value}</p>
                  <p className="mt-2 text-xs font-medium text-slate-500">{caption}</p>
                </div>
              ))}
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-semibold text-slate-950">Market signals</h2>
              <div className="mt-5 grid gap-4 md:grid-cols-3">
                <div>
                  <p className="text-xs font-semibold uppercase text-slate-500">
                    Keywords
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {app.keywords.map((keyword) => (
                      <span
                        key={keyword}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase text-slate-500">
                    SDK signals
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {app.sdkSignals.map((sdk) => (
                      <span
                        key={sdk}
                        className="rounded-md border border-teal-100 bg-teal-50 px-2.5 py-1 text-xs font-medium text-teal-800"
                      >
                        {sdk}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase text-slate-500">
                    Monetization
                  </p>
                  <p className="mt-3 text-sm font-semibold capitalize text-slate-950">
                    {app.monetizationModel}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Launched {app.launchDate}. Available in {app.markets} markets.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <aside className="space-y-5">
            <div className="rounded-lg border border-slate-200 bg-white p-5">
              <h2 className="text-base font-semibold text-slate-950">Similar apps</h2>
              <div className="mt-4 space-y-3">
                {similarApps.filter(Boolean).map((item) => (
                  <Link
                    key={item!.id}
                    href={`/apps/${item!.slug}`}
                    className="flex items-center gap-3 rounded-md p-2 hover:bg-slate-50"
                  >
                    <AppIcon icon={item!.icon} />
                    <span>
                      <span className="block text-sm font-semibold text-slate-950">
                        {item!.name}
                      </span>
                      <span className="text-xs text-slate-500">{item!.category}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-5">
              <h2 className="text-base font-semibold text-slate-950">SEO handoff</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                This public profile uses server-rendered content, canonical
                metadata, breadcrumbs, and internal links into publisher,
                category, and workspace pages.
              </p>
            </div>
          </aside>
        </section>
      </main>
      <PublicFooter />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: app.name,
          applicationCategory: app.category,
          operatingSystem: app.store === "ios" ? "iOS" : "Android",
          author: {
            "@type": "Organization",
            name: app.publisherName,
          },
          url: new URL(`/apps/${app.slug}`, siteConfig.url).toString(),
        }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Apps", path: "/charts" },
          { name: app.name, path: `/apps/${app.slug}` },
        ])}
      />
    </>
  );
}
