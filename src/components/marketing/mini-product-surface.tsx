import Link from "next/link";
import { ArrowUpRight, BarChart3, Search, ShieldCheck } from "lucide-react";
import { AppIcon } from "@/components/ui/app-icon";
import { formatCompactNumber, formatCurrency, formatPercent } from "@/lib/format";
import type { AppSummary, ChartEntry } from "@/lib/types";

type MiniProductSurfaceProps = {
  apps: AppSummary[];
  series: ChartEntry[];
};

export function MiniProductSurface({ apps, series }: MiniProductSurfaceProps) {
  const maxDownloads = Math.max(...series.map((point) => point.downloads));

  return (
    <section className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-center">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-semibold leading-[1.05] tracking-normal text-slate-950 sm:text-5xl">
              App market intelligence built for web workflows.
            </h1>
            <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
              Track top charts, rising apps, publishers, SDK signals, rank
              movers, comparisons, monitoring alerts, and export-ready views
              from one fast desktop workspace.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/dashboard"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-slate-950 px-5 text-sm font-semibold text-white hover:bg-slate-800"
              >
                Open workspace
                <ArrowUpRight size={16} />
              </Link>
              <Link
                href="/charts"
                className="inline-flex h-11 items-center justify-center rounded-md border border-slate-200 px-5 text-sm font-semibold text-slate-700 hover:border-slate-300 hover:bg-slate-50"
              >
                Explore charts
              </Link>
            </div>
            <dl className="mt-9 grid grid-cols-3 gap-4 border-t border-slate-200 pt-6">
              {[
                ["2.34B", "tracked downloads"],
                ["58.7M", "revenue signals"],
                ["18K", "rank movers"],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="text-[11px] font-semibold uppercase text-slate-500">
                    {label}
                  </dt>
                  <dd className="mt-2 text-xl font-semibold text-slate-950">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-2 shadow-[0_18px_55px_rgba(15,23,42,0.10)]">
            <div className="rounded-lg border border-slate-200 bg-white">
              <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-8 items-center justify-center rounded-md bg-teal-600 text-white">
                    <BarChart3 size={17} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold leading-none text-slate-950">
                      Market Overview
                    </p>
                    <p className="mt-1 text-[11px] text-slate-500">
                      Global growth workspace
                    </p>
                  </div>
                </div>
                <div className="hidden h-9 w-64 items-center gap-2 rounded-md border border-slate-200 bg-white px-3 text-xs text-slate-500 sm:flex">
                  <Search size={14} />
                  Search apps, publishers, SDKs
                </div>
              </div>

              <div className="grid gap-4 p-4 xl:grid-cols-[1fr_260px]">
                <div>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {[
                      ["Downloads", "2.34B", "+6.8%"],
                      ["Revenue", "$58.7M", "+9.3%"],
                      ["Rank movers", "18,352", "+12.1%"],
                    ].map(([label, value, delta]) => (
                      <div key={label} className="rounded-lg border border-slate-200 p-3">
                        <p className="text-[10px] font-semibold uppercase text-slate-500">
                          {label}
                        </p>
                        <p className="mt-2 text-lg font-semibold text-slate-950">
                          {value}
                        </p>
                        <p className="mt-1 text-xs font-medium text-emerald-700">
                          {delta}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 rounded-lg border border-slate-200 p-4">
                    <div className="mb-4 flex items-center justify-between">
                      <p className="text-sm font-semibold text-slate-950">
                        Downloads trend
                      </p>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-teal-700">
                        <ShieldCheck size={14} />
                        verified mock
                      </span>
                    </div>
                    <div className="flex h-40 items-end gap-2">
                      {series.map((point) => (
                        <span
                          key={point.date}
                          className="flex-1 rounded-t bg-gradient-to-t from-teal-600 to-blue-500"
                          style={{ height: `${(point.downloads / maxDownloads) * 100}%` }}
                          title={`${point.date}: ${point.downloads}M`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 overflow-hidden rounded-lg border border-slate-200">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50 text-[10px] uppercase text-slate-500">
                        <tr>
                          <th className="px-3 py-2 font-semibold">App</th>
                          <th className="px-3 py-2 font-semibold">Category</th>
                          <th className="px-3 py-2 font-semibold">Downloads</th>
                          <th className="px-3 py-2 font-semibold">Revenue</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {apps.slice(0, 4).map((app) => (
                          <tr key={app.id}>
                            <td className="px-3 py-2">
                              <div className="flex items-center gap-2">
                                <AppIcon icon={app.icon} size="sm" />
                                <span className="font-medium text-slate-950">{app.name}</span>
                              </div>
                            </td>
                            <td className="px-3 py-2 text-slate-600">{app.category}</td>
                            <td className="px-3 py-2 text-slate-900">
                              {formatCompactNumber(app.downloads)}
                            </td>
                            <td className="px-3 py-2 text-slate-900">
                              {formatCurrency(app.revenue)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <aside className="rounded-lg border border-slate-200 p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-slate-950">Competitor Watch</p>
                    <Link href="/dashboard" className="text-xs font-semibold text-teal-700">
                      Open
                    </Link>
                  </div>
                  <div className="mt-4 space-y-3">
                    {apps.slice(0, 5).map((app) => (
                      <div key={app.id} className="flex items-center justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-2">
                          <AppIcon icon={app.icon} size="sm" />
                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-slate-950">
                              {app.name}
                            </p>
                            <p className="text-[11px] text-slate-500">{app.category}</p>
                          </div>
                        </div>
                        <span
                          className={
                            app.rankChange >= 0
                              ? "text-xs font-semibold text-emerald-700"
                              : "text-xs font-semibold text-rose-700"
                          }
                        >
                          {formatPercent(app.growth)}
                        </span>
                      </div>
                    ))}
                  </div>
                </aside>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
