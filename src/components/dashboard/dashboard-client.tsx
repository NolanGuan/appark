"use client";

import { useMemo, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Bell,
  Bookmark,
  Building2,
  CheckCircle2,
  ChevronDown,
  Columns3,
  Command,
  Download,
  ExternalLink,
  FileSpreadsheet,
  Filter,
  GitCompare,
  HelpCircle,
  Home,
  LineChart,
  Plus,
  RefreshCcw,
  Search,
  Settings,
  SlidersHorizontal,
  TableProperties,
  TrendingUp,
  X,
} from "lucide-react";
import { AppIcon } from "@/components/ui/app-icon";
import { MetricCard } from "@/components/ui/metric-card";
import {
  formatCompactNumber,
  formatCurrency,
  formatPercent,
  formatSigned,
} from "@/lib/format";
import type {
  AppCategory,
  AppSummary,
  DashboardSnapshot,
  Store,
  TimeRange,
} from "@/lib/types";

type DashboardClientProps = {
  snapshot: DashboardSnapshot;
};

const navItems = [
  { label: "Overview", icon: Home },
  { label: "Top Charts", icon: BarChart3 },
  { label: "Rising Apps", icon: TrendingUp },
  { label: "Publishers", icon: Building2 },
  { label: "Advanced Search", icon: Search },
  { label: "Comparison", icon: GitCompare },
  { label: "Monitoring", icon: Bookmark },
  { label: "Alerts", icon: Bell, count: 12 },
  { label: "Exports", icon: Download },
];

const categories: Array<AppCategory | "All Categories"> = [
  "All Categories",
  "Business",
  "Education",
  "Entertainment",
  "Finance",
  "Games",
  "Health & Fitness",
  "Photo & Video",
  "Productivity",
  "Social",
  "Utilities",
];

const countries = [
  "Global",
  "United States",
  "United Kingdom",
  "Japan",
  "Germany",
  "Brazil",
  "India",
  "Canada",
];

function selectClassName() {
  return "h-10 rounded-md border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 outline-none hover:border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-100";
}

function TrendChart({
  snapshot,
  metric,
}: {
  snapshot: DashboardSnapshot;
  metric: "downloads" | "revenue" | "rankMovers";
}) {
  const values = snapshot.series.map((point) => point[metric]);
  const max = Math.max(...values);
  const min = Math.min(...values);
  const points = values
    .map((value, index) => {
      const x = (index / (values.length - 1)) * 100;
      const y = 92 - ((value - min) / Math.max(max - min, 1)) * 76;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-950">
            Downloads, revenue, and rank movement trend
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Apr 14 - May 14, 2026 · normalized for workspace comparison
          </p>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <span className="inline-flex items-center gap-2 text-slate-600">
            <span className="size-2 rounded-full bg-blue-600" />
            Downloads
          </span>
          <span className="inline-flex items-center gap-2 text-slate-600">
            <span className="size-2 rounded-full bg-teal-600" />
            Revenue
          </span>
        </div>
      </div>

      <div className="mt-5 h-[260px]">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="h-full w-full overflow-visible"
          role="img"
          aria-label="Market trend chart"
        >
          {[16, 35, 54, 73, 92].map((y) => (
            <line
              key={y}
              x1="0"
              x2="100"
              y1={y}
              y2={y}
              vectorEffect="non-scaling-stroke"
              className="stroke-slate-200"
            />
          ))}
          <polyline
            points={snapshot.series
              .map((point, index) => {
                const x = (index / (snapshot.series.length - 1)) * 100;
                const y =
                  92 -
                  ((point.revenue - 0.92) / Math.max(2.12 - 0.92, 1)) * 76;
                return `${x},${y}`;
              })
              .join(" ")}
            fill="none"
            vectorEffect="non-scaling-stroke"
            className="stroke-teal-600"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points={points}
            fill="none"
            vectorEffect="non-scaling-stroke"
            className="stroke-blue-600"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="mt-3 grid grid-cols-4 gap-2 text-[11px] text-slate-500 sm:grid-cols-8">
        {snapshot.series
          .filter((_, index) => index % 2 === 0)
          .map((point) => (
            <span key={point.date}>{point.date}</span>
          ))}
      </div>
    </div>
  );
}

function FilterBar({
  store,
  setStore,
  country,
  setCountry,
  category,
  setCategory,
  timeRange,
  setTimeRange,
  saveView,
}: {
  store: Store | "all";
  setStore: (value: Store | "all") => void;
  country: string;
  setCountry: (value: string) => void;
  category: AppCategory | "All Categories";
  setCategory: (value: AppCategory | "All Categories") => void;
  timeRange: TimeRange;
  setTimeRange: (value: TimeRange) => void;
  saveView: () => void;
}) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-3">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
          <Filter size={16} />
          Filters
        </div>
        <select
          className={selectClassName()}
          value={store}
          onChange={(event) => setStore(event.target.value as Store | "all")}
          aria-label="Store"
        >
          <option value="all">All stores</option>
          <option value="ios">iOS App Store</option>
          <option value="google-play">Google Play</option>
        </select>
        <select
          className={selectClassName()}
          value={country}
          onChange={(event) => setCountry(event.target.value)}
          aria-label="Country"
        >
          {countries.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        <select
          className={selectClassName()}
          value={category}
          onChange={(event) =>
            setCategory(event.target.value as AppCategory | "All Categories")
          }
          aria-label="Category"
        >
          {categories.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        <div className="ml-auto flex rounded-md border border-slate-200 bg-slate-50 p-1">
          {(["7D", "30D", "90D", "1Y"] as TimeRange[]).map((range) => (
            <button
              key={range}
              type="button"
              onClick={() => setTimeRange(range)}
              className={
                timeRange === range
                  ? "h-8 rounded bg-white px-3 text-xs font-semibold text-teal-700 shadow-sm"
                  : "h-8 rounded px-3 text-xs font-semibold text-slate-600 hover:text-slate-950"
              }
            >
              {range}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={saveView}
          className="inline-flex h-10 items-center gap-2 rounded-md border border-slate-200 px-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          <Bookmark size={16} />
          Save view
        </button>
      </div>
    </div>
  );
}

function WorkspaceSidebar({ active, setActive }: { active: string; setActive: (value: string) => void }) {
  return (
    <aside className="hidden w-[246px] shrink-0 border-r border-slate-200 bg-white lg:block">
      <div className="flex h-16 items-center gap-3 border-b border-slate-200 px-5">
        <span className="inline-flex size-9 items-center justify-center rounded-lg bg-teal-600 text-white">
          <BarChart3 size={19} strokeWidth={2.2} />
        </span>
        <div className="min-w-0">
          <p className="text-[11px] font-medium text-slate-500">Workspace</p>
          <p className="truncate text-sm font-semibold text-slate-950">Global Watch</p>
        </div>
        <ChevronDown className="ml-auto text-slate-500" size={16} />
      </div>

      <nav className="space-y-1 px-3 py-5">
        {navItems.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => setActive(item.label)}
            className={
              active === item.label
                ? "flex h-11 w-full items-center gap-3 rounded-md bg-teal-50 px-3 text-left text-sm font-semibold text-teal-800"
                : "flex h-11 w-full items-center gap-3 rounded-md px-3 text-left text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-950"
            }
          >
            <item.icon size={18} />
            <span>{item.label}</span>
            {item.count ? (
              <span className="ml-auto rounded-full bg-rose-50 px-2 py-0.5 text-[11px] font-semibold text-rose-700">
                {item.count}
              </span>
            ) : null}
          </button>
        ))}
      </nav>

      <div className="absolute bottom-0 hidden w-[245px] border-t border-slate-200 bg-white p-5 lg:block">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-slate-500">Usage this month</span>
          <span className="font-semibold text-slate-950">2.4M / 10M</span>
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100">
          <div className="h-full w-[24%] rounded-full bg-teal-600" />
        </div>
        <div className="mt-5 flex items-center gap-3">
          <span className="inline-flex size-9 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white">
            AM
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-950">
              Alex Mercer
            </p>
            <p className="truncate text-xs text-slate-500">alex@northapps.co</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

function WorkspaceTopbar({
  query,
  setQuery,
  exportReady,
}: {
  query: string;
  setQuery: (value: string) => void;
  exportReady: string | null;
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="flex h-16 items-center gap-4 px-4 sm:px-6">
        <label className="relative flex w-full max-w-xl items-center">
          <Search className="absolute left-3 text-slate-400" size={18} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search for apps, publishers, or SDKs..."
            className="h-10 w-full rounded-md border border-slate-200 bg-white pl-10 pr-16 text-sm text-slate-950 outline-none placeholder:text-slate-400 focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
          />
          <span className="absolute right-2 hidden items-center gap-1 rounded border border-slate-200 px-1.5 py-0.5 text-[11px] font-semibold text-slate-500 sm:inline-flex">
            <Command size={12} /> K
          </span>
        </label>
        {exportReady ? (
          <span className="hidden items-center gap-2 rounded-md bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 md:inline-flex">
            <CheckCircle2 size={15} />
            {exportReady}
          </span>
        ) : null}
        <div className="ml-auto flex items-center gap-2 text-slate-600">
          <button className="inline-flex size-9 items-center justify-center rounded-md hover:bg-slate-50" aria-label="Help">
            <HelpCircle size={18} />
          </button>
          <button className="inline-flex size-9 items-center justify-center rounded-md hover:bg-slate-50" aria-label="Settings">
            <Settings size={18} />
          </button>
          <button className="inline-flex size-9 items-center justify-center rounded-md hover:bg-slate-50" aria-label="Download">
            <Download size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}

function AppTable({
  apps,
  selectedIds,
  toggleCompare,
  hideRevenue,
  toggleRevenueColumn,
}: {
  apps: AppSummary[];
  selectedIds: string[];
  toggleCompare: (id: string) => void;
  hideRevenue: boolean;
  toggleRevenueColumn: () => void;
}) {
  if (apps.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 bg-white p-10 text-center">
        <Search className="mx-auto text-slate-400" size={28} />
        <h3 className="mt-4 text-base font-semibold text-slate-950">
          No apps match this view
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
          Try a broader market, category, or search query. Saved views and alerts
          will keep their last valid configuration.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3">
        <div>
          <h2 className="text-base font-semibold text-slate-950">Top app movement</h2>
          <p className="mt-1 text-xs text-slate-500">
            Sortable table surface with comparison and monitoring actions.
          </p>
        </div>
        <button
          type="button"
          onClick={toggleRevenueColumn}
          className="inline-flex h-9 items-center gap-2 rounded-md border border-slate-200 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <Columns3 size={15} />
          {hideRevenue ? "Show revenue" : "Hide revenue"}
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[860px] text-left text-sm">
          <thead className="bg-slate-50 text-[11px] uppercase text-slate-500">
            <tr>
              <th className="w-11 px-4 py-3 font-semibold">
                <span className="block size-4 rounded border border-slate-300" />
              </th>
              <th className="px-3 py-3 font-semibold">#</th>
              <th className="px-3 py-3 font-semibold">App</th>
              <th className="px-3 py-3 font-semibold">Category</th>
              <th className="px-3 py-3 font-semibold">Country / Region</th>
              <th className="px-3 py-3 font-semibold">Downloads</th>
              {!hideRevenue ? (
                <th className="px-3 py-3 font-semibold">Revenue</th>
              ) : null}
              <th className="px-3 py-3 font-semibold">Rank change</th>
              <th className="px-3 py-3 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {apps.map((app) => {
              const selected = selectedIds.includes(app.id);

              return (
                <tr key={app.id} className={selected ? "bg-teal-50/45" : "bg-white"}>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => toggleCompare(app.id)}
                      aria-label={`Toggle ${app.name} comparison`}
                      className={
                        selected
                          ? "flex size-4 items-center justify-center rounded border border-teal-600 bg-teal-600 text-white"
                          : "size-4 rounded border border-slate-300 hover:border-teal-600"
                      }
                    >
                      {selected ? <CheckCircle2 size={12} /> : null}
                    </button>
                  </td>
                  <td className="px-3 py-3 font-medium text-slate-700">{app.rank}</td>
                  <td className="px-3 py-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <AppIcon icon={app.icon} />
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-slate-950">{app.name}</p>
                        <p className="truncate text-xs text-slate-500">{app.publisherName}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3">
                    <span className="rounded border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-600">
                      {app.category}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-slate-600">{app.country}</td>
                  <td className="px-3 py-3">
                    <p className="font-semibold text-slate-950">
                      {formatCompactNumber(app.downloads)}
                    </p>
                    <p className="text-xs font-medium text-emerald-700">
                      {formatPercent(app.growth)}
                    </p>
                  </td>
                  {!hideRevenue ? (
                    <td className="px-3 py-3">
                      <p className="font-semibold text-slate-950">
                        {formatCurrency(app.revenue)}
                      </p>
                      <p
                        className={
                          app.revenueGrowth >= 0
                            ? "text-xs font-medium text-emerald-700"
                            : "text-xs font-medium text-rose-700"
                        }
                      >
                        {formatPercent(app.revenueGrowth)}
                      </p>
                    </td>
                  ) : null}
                  <td className="px-3 py-3">
                    <span
                      className={
                        app.rankChange >= 0
                          ? "inline-flex items-center gap-1 text-sm font-semibold text-emerald-700"
                          : "inline-flex items-center gap-1 text-sm font-semibold text-rose-700"
                      }
                    >
                      {app.rankChange >= 0 ? (
                        <ArrowUpRight size={15} />
                      ) : (
                        <ArrowDownRight size={15} />
                      )}
                      {formatSigned(app.rankChange)}
                    </span>
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-1 text-slate-500">
                      <a
                        href={`/apps/${app.slug}`}
                        className="inline-flex size-8 items-center justify-center rounded-md hover:bg-slate-50 hover:text-slate-950"
                        aria-label={`${app.name} profile`}
                      >
                        <ExternalLink size={16} />
                      </a>
                      <button
                        type="button"
                        className="inline-flex size-8 items-center justify-center rounded-md hover:bg-slate-50 hover:text-slate-950"
                        aria-label={`Monitor ${app.name}`}
                      >
                        <Bookmark size={16} fill={app.monitored ? "currentColor" : "none"} />
                      </button>
                      <button
                        type="button"
                        className="inline-flex size-8 items-center justify-center rounded-md hover:bg-slate-50 hover:text-slate-950"
                        aria-label={`Add ${app.name} to alert`}
                      >
                        <Bell size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function CompetitorWatch({
  apps,
  toggleCompare,
}: {
  apps: AppSummary[];
  toggleCompare: (id: string) => void;
}) {
  return (
    <aside className="rounded-lg border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-slate-950">Competitor Watch</h2>
        <button className="text-xs font-semibold text-teal-700" type="button">
          See all
        </button>
      </div>
      <div className="mt-5 space-y-4">
        {apps.slice(0, 6).map((app) => (
          <div key={app.id} className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4 last:border-b-0 last:pb-0">
            <div className="flex min-w-0 items-center gap-3">
              <AppIcon icon={app.icon} />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-950">{app.name}</p>
                <p className="text-xs text-slate-500">{app.category}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span
                className={
                  app.rankChange >= 0
                    ? "text-sm font-semibold text-emerald-700"
                    : "text-sm font-semibold text-rose-700"
                }
              >
                {formatSigned(app.rankChange)}
              </span>
              <button
                type="button"
                onClick={() => toggleCompare(app.id)}
                className="inline-flex size-8 items-center justify-center rounded-md border border-slate-200 hover:bg-slate-50"
                aria-label={`Compare ${app.name}`}
              >
                <Plus size={15} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}

function ComparisonDrawer({
  apps,
  removeApp,
  openComparison,
}: {
  apps: AppSummary[];
  removeApp: (id: string) => void;
  openComparison: () => void;
}) {
  return (
    <div className="sticky bottom-0 z-20 border-t border-slate-200 bg-white px-4 py-3 shadow-[0_-10px_30px_rgba(15,23,42,0.08)] sm:px-6">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-3 lg:flex-row lg:items-center">
        <div className="flex items-center gap-3 text-sm font-semibold text-slate-950">
          <GitCompare size={18} />
          Comparing {apps.length} apps
          {apps.length ? (
            <button type="button" className="text-xs font-semibold text-teal-700">
              Clear all
            </button>
          ) : null}
        </div>
        <div className="flex min-w-0 flex-1 gap-3 overflow-x-auto">
          {apps.length ? (
            apps.map((app) => (
              <div
                key={app.id}
                className="flex min-w-[220px] items-center gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2"
              >
                <AppIcon icon={app.icon} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-slate-950">{app.name}</p>
                  <p className="truncate text-xs text-slate-500">{app.publisherName}</p>
                </div>
                <button
                  type="button"
                  onClick={() => removeApp(app.id)}
                  aria-label={`Remove ${app.name}`}
                  className="text-slate-400 hover:text-slate-950"
                >
                  <X size={16} />
                </button>
              </div>
            ))
          ) : (
            <div className="rounded-lg border border-dashed border-slate-300 px-4 py-3 text-sm text-slate-500">
              Select apps from the table to build a comparison.
            </div>
          )}
        </div>
        <button
          type="button"
          onClick={openComparison}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-teal-700 px-5 text-sm font-semibold text-white hover:bg-teal-800 disabled:cursor-not-allowed disabled:bg-slate-300"
          disabled={apps.length < 2}
        >
          Open Comparison
          <ExternalLink size={16} />
        </button>
      </div>
    </div>
  );
}

function ContextPanel({
  active,
  snapshot,
}: {
  active: string;
  snapshot: DashboardSnapshot;
}) {
  if (active === "Advanced Search") {
    return (
      <div className="rounded-lg border border-slate-200 bg-white p-5">
        <div className="flex items-center gap-3">
          <SlidersHorizontal className="text-teal-700" size={20} />
          <h2 className="text-base font-semibold text-slate-950">Advanced Search</h2>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {["SDK contains RevenueCat", "Growth > 5%", "Pre-order launches", "Subscription apps"].map(
            (item) => (
              <button
                key={item}
                type="button"
                className="rounded-md border border-slate-200 px-3 py-2 text-left text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                {item}
              </button>
            ),
          )}
        </div>
      </div>
    );
  }

  if (active === "Monitoring") {
    return (
      <div className="rounded-lg border border-slate-200 bg-white p-5">
        <h2 className="text-base font-semibold text-slate-950">Monitoring Watchlist</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {snapshot.watchlist.map((item) => (
            <div key={item.id} className="rounded-lg border border-slate-200 p-4">
              <div className="flex items-start gap-3">
                <AppIcon icon={item.app.icon} />
                <div>
                  <p className="font-semibold text-slate-950">{item.app.name}</p>
                  <p className="mt-1 text-sm text-slate-600">{item.lastSignal}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (active === "Alerts") {
    return (
      <div className="rounded-lg border border-slate-200 bg-white p-5">
        <h2 className="text-base font-semibold text-slate-950">Alert Rules</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {snapshot.alerts.map((alert) => (
            <div key={alert.id} className="rounded-lg border border-slate-200 p-4">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-slate-950">{alert.name}</p>
                <span
                  className={
                    alert.enabled
                      ? "rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700"
                      : "rounded-full bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-500"
                  }
                >
                  {alert.enabled ? "On" : "Off"}
                </span>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">{alert.condition}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return null;
}

export function DashboardClient({ snapshot }: DashboardClientProps) {
  const [active, setActive] = useState("Overview");
  const [query, setQuery] = useState("");
  const [store, setStore] = useState<Store | "all">("all");
  const [country, setCountry] = useState("Global");
  const [category, setCategory] = useState<AppCategory | "All Categories">(
    "All Categories",
  );
  const [timeRange, setTimeRange] = useState<TimeRange>("30D");
  const [metric, setMetric] = useState<"downloads" | "revenue" | "rankMovers">(
    "downloads",
  );
  const [selectedIds, setSelectedIds] = useState<string[]>(
    snapshot.comparison.apps.map((app) => app.id),
  );
  const [hideRevenue, setHideRevenue] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const visibleApps = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return snapshot.apps
      .filter((app) => (store === "all" ? true : app.store === store))
      .filter((app) => (country === "Global" ? true : app.country === country))
      .filter((app) =>
        category === "All Categories" ? true : app.category === category,
      )
      .filter((app) =>
        normalized
          ? [app.name, app.publisherName, app.category, app.country]
              .join(" ")
              .toLowerCase()
              .includes(normalized)
          : true,
      );
  }, [category, country, query, snapshot.apps, store]);

  const selectedApps = snapshot.apps.filter((app) => selectedIds.includes(app.id));

  function toggleCompare(id: string) {
    setSelectedIds((current) => {
      if (current.includes(id)) {
        return current.filter((item) => item !== id);
      }

      return [...current, id].slice(-4);
    });
  }

  function saveView() {
    setToast("Saved view ready for weekly review");
  }

  function exportRows() {
    setToast("XLSX export is ready");
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <div className="flex min-h-screen">
        <WorkspaceSidebar active={active} setActive={setActive} />
        <div className="flex min-w-0 flex-1 flex-col">
          <WorkspaceTopbar query={query} setQuery={setQuery} exportReady={toast} />

          <main className="flex-1 px-4 py-6 sm:px-6">
            <div className="mx-auto max-w-[1120px]">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h1 className="text-3xl font-semibold tracking-normal text-slate-950">
                    Market Overview
                  </h1>
                  <p className="mt-2 text-sm text-slate-500">
                    Data as of Jul 2, 2026, 10:00 AM UTC · mock adapter mode
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    className="inline-flex h-10 items-center gap-2 rounded-md border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <RefreshCcw size={16} />
                    Refresh
                  </button>
                  <button
                    type="button"
                    onClick={exportRows}
                    className="inline-flex h-10 items-center gap-2 rounded-md border border-teal-200 bg-teal-50 px-3 text-sm font-semibold text-teal-800 hover:bg-teal-100"
                  >
                    <FileSpreadsheet size={16} />
                    Export
                  </button>
                </div>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                <MetricCard
                  label="Downloads"
                  value={formatCompactNumber(snapshot.kpis.downloads)}
                  delta="+6.8%"
                  caption={`vs previous ${timeRange.toLowerCase()} view`}
                  icon={Download}
                />
                <MetricCard
                  label="Revenue"
                  value={formatCurrency(snapshot.kpis.revenue)}
                  delta="+9.3%"
                  caption="subscription and IAP estimates"
                  icon={LineChart}
                />
                <MetricCard
                  label="Rank Movers"
                  value={formatCompactNumber(snapshot.kpis.rankMovers)}
                  delta="+12.1%"
                  caption="apps with material chart shifts"
                  icon={TrendingUp}
                />
                <MetricCard
                  label="Monitored Apps"
                  value={formatCompactNumber(snapshot.kpis.monitoredApps)}
                  delta="+4.4%"
                  caption="across saved markets and alerts"
                  icon={Bookmark}
                />
              </div>

              <div className="mt-5">
                <FilterBar
                  store={store}
                  setStore={setStore}
                  country={country}
                  setCountry={setCountry}
                  category={category}
                  setCategory={setCategory}
                  timeRange={timeRange}
                  setTimeRange={setTimeRange}
                  saveView={saveView}
                />
              </div>

              <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1fr)_318px]">
                <div className="min-w-0 space-y-5">
                  <div className="rounded-lg border border-slate-200 bg-white p-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2 text-xs font-semibold uppercase text-slate-500">
                        Chart metric
                      </span>
                      {(["downloads", "revenue", "rankMovers"] as const).map(
                        (item) => (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setMetric(item)}
                            className={
                              metric === item
                                ? "h-8 rounded-md bg-slate-950 px-3 text-xs font-semibold capitalize text-white"
                                : "h-8 rounded-md px-3 text-xs font-semibold capitalize text-slate-600 hover:bg-slate-50"
                            }
                          >
                            {item === "rankMovers" ? "rank movers" : item}
                          </button>
                        ),
                      )}
                    </div>
                  </div>
                  <TrendChart snapshot={snapshot} metric={metric} />
                  <ContextPanel active={active} snapshot={snapshot} />
                  <AppTable
                    apps={visibleApps}
                    selectedIds={selectedIds}
                    toggleCompare={toggleCompare}
                    hideRevenue={hideRevenue}
                    toggleRevenueColumn={() => setHideRevenue((value) => !value)}
                  />
                </div>

                <div className="min-w-0 space-y-5">
                  <CompetitorWatch
                    apps={snapshot.competitors}
                    toggleCompare={toggleCompare}
                  />
                  <div className="rounded-lg border border-slate-200 bg-white p-5">
                    <div className="flex items-center gap-3">
                      <TableProperties className="text-teal-700" size={20} />
                      <h2 className="text-base font-semibold text-slate-950">
                        Saved Views
                      </h2>
                    </div>
                    <div className="mt-4 space-y-3">
                      {snapshot.savedViews.map((view) => (
                        <button
                          key={view.id}
                          type="button"
                          onClick={() => {
                            setStore(view.filters.store);
                            setCountry(view.filters.country);
                            setCategory(view.filters.category);
                            setTimeRange(view.filters.timeRange);
                            setToast(`Loaded ${view.name}`);
                          }}
                          className="w-full rounded-lg border border-slate-200 p-3 text-left hover:bg-slate-50"
                        >
                          <p className="text-sm font-semibold text-slate-950">
                            {view.name}
                          </p>
                          <p className="mt-1 text-xs leading-5 text-slate-500">
                            {view.description}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>

          <ComparisonDrawer
            apps={selectedApps}
            removeApp={toggleCompare}
            openComparison={() => setActive("Comparison")}
          />
        </div>
      </div>
    </div>
  );
}
