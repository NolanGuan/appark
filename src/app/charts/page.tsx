import type { Metadata } from "next";
import Link from "next/link";
import { AppIcon } from "@/components/ui/app-icon";
import { PublicFooter } from "@/components/marketing/public-footer";
import { PublicHeader } from "@/components/marketing/public-header";
import { formatCompactNumber, formatCurrency, formatPercent } from "@/lib/format";
import { appDataService } from "@/lib/app-data-service";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Top app charts",
  description:
    "Browse top apps by downloads, revenue, rank movement, country, category, and store.",
  path: "/charts",
  keywords: ["top app charts", "app rankings", "rank movers", "app revenue"],
});

export default async function ChartsPage() {
  const apps = await appDataService.listTopCharts();

  return (
    <>
      <PublicHeader />
      <main className="bg-slate-50">
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-semibold text-slate-950">Top app charts</h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
              Public, indexable chart pages are the SEO entry point. Logged-in
              teams can open the same dataset in the workspace for filters,
              saved views, alerts, comparison, and export.
            </p>
          </div>
        </section>
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-slate-50 text-[11px] uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3 font-semibold">Rank</th>
                  <th className="px-4 py-3 font-semibold">App</th>
                  <th className="px-4 py-3 font-semibold">Category</th>
                  <th className="px-4 py-3 font-semibold">Downloads</th>
                  <th className="px-4 py-3 font-semibold">Revenue</th>
                  <th className="px-4 py-3 font-semibold">Growth</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {apps.map((app) => (
                  <tr key={app.id}>
                    <td className="px-4 py-4 font-semibold text-slate-700">{app.rank}</td>
                    <td className="px-4 py-4">
                      <Link href={`/apps/${app.slug}`} className="flex items-center gap-3">
                        <AppIcon icon={app.icon} />
                        <span>
                          <span className="block font-semibold text-slate-950">
                            {app.name}
                          </span>
                          <span className="text-xs text-slate-500">{app.publisherName}</span>
                        </span>
                      </Link>
                    </td>
                    <td className="px-4 py-4 text-slate-600">{app.category}</td>
                    <td className="px-4 py-4 font-medium text-slate-950">
                      {formatCompactNumber(app.downloads)}
                    </td>
                    <td className="px-4 py-4 font-medium text-slate-950">
                      {formatCurrency(app.revenue)}
                    </td>
                    <td className="px-4 py-4 font-semibold text-emerald-700">
                      {formatPercent(app.growth)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
      <PublicFooter />
    </>
  );
}
