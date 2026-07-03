import Link from "next/link";
import {
  Bell,
  Download,
  GitCompare,
  LineChart,
  Search,
  TableProperties,
} from "lucide-react";

const capabilities = [
  {
    icon: LineChart,
    title: "Top charts and rank movers",
    body: "Track category, country, store, and time range movement with views built for desktop analysis.",
  },
  {
    icon: Search,
    title: "Advanced app search",
    body: "Find apps by category, publisher, SDK signals, monetization model, release status, and growth range.",
  },
  {
    icon: GitCompare,
    title: "App comparison",
    body: "Compare downloads, revenue, rank, rating, retention, SDKs, and launch history across selected apps.",
  },
  {
    icon: Bell,
    title: "Monitoring alerts",
    body: "Watch competitor rank drops, revenue spikes, screenshot changes, SDK changes, and rating risk.",
  },
  {
    icon: TableProperties,
    title: "Saved views",
    body: "Save reusable filters and table layouts for weekly growth reviews and founder reporting.",
  },
  {
    icon: Download,
    title: "Export-ready data",
    body: "Export CSV or XLSX snapshots from charts, app profiles, publisher pages, and workspace tables.",
  },
];

const links = [
  { href: "/apps/aurora-fit", label: "Aurora Fit app profile" },
  { href: "/publishers/northstar-labs", label: "Northstar Labs publisher profile" },
  { href: "/categories/games/japan", label: "Games in Japan" },
  { href: "/categories/photo-video/global", label: "Photo & Video global" },
  { href: "/charts", label: "Top app charts" },
  { href: "/tools", label: "Research tools" },
];

export function CapabilityGrid() {
  return (
    <section className="border-b border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-normal text-slate-950">
            Built around repeatable market research workflows.
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            The product separates public SEO discovery from the logged-in data
            workspace, while keeping the same typed data model underneath.
          </p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((item) => (
            <div
              key={item.title}
              className="rounded-lg border border-slate-200 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
            >
              <item.icon className="text-teal-700" size={22} />
              <h3 className="mt-4 text-base font-semibold text-slate-950">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SeoLinkGrid() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <h2 className="text-2xl font-semibold text-slate-950">
              SEO pages that lead into the product.
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Public pages are designed for indexable, crawlable demand:
              app profiles, publisher profiles, category-country pages, and
              practical guides.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 hover:border-teal-200 hover:bg-teal-50/40 hover:text-slate-950"
              >
                {link.label}
                <span aria-hidden className="text-teal-700">
                  /
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
