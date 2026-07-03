import type { Metadata } from "next";
import Link from "next/link";
import { Bell, Download, GitCompare, Search } from "lucide-react";
import { PublicFooter } from "@/components/marketing/public-footer";
import { PublicHeader } from "@/components/marketing/public-header";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "App research tools",
  description:
    "Use app intelligence tools for advanced search, comparison, monitoring alerts, and data exports.",
  path: "/tools",
});

const tools = [
  {
    icon: Search,
    title: "Advanced Search",
    body: "Filter apps by category, country, store, SDK signals, monetization model, release status, and growth.",
  },
  {
    icon: GitCompare,
    title: "Comparison Builder",
    body: "Compare selected apps across downloads, revenue, rank movement, rating, retention, and SDK stack.",
  },
  {
    icon: Bell,
    title: "Monitoring Alerts",
    body: "Create rules for rank drops, revenue spikes, rating changes, screenshot updates, and SDK detections.",
  },
  {
    icon: Download,
    title: "Data Export",
    body: "Export charts, tables, app profiles, and saved views as CSV or XLSX for team reviews.",
  },
];

export default function ToolsPage() {
  return (
    <>
      <PublicHeader />
      <main className="bg-slate-50">
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-semibold text-slate-950">Research tools</h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
              Tools are designed as composable workspace modules, not isolated
              mobile screens. Each one can later call the existing app backend
              through the typed service layer.
            </p>
          </div>
        </section>
        <section className="mx-auto grid max-w-7xl gap-4 px-4 py-10 sm:px-6 md:grid-cols-2 lg:px-8">
          {tools.map((tool) => (
            <Link
              key={tool.title}
              href="/dashboard"
              className="rounded-lg border border-slate-200 bg-white p-6 hover:border-teal-200 hover:bg-teal-50/30"
            >
              <tool.icon className="text-teal-700" size={24} />
              <h2 className="mt-5 text-lg font-semibold text-slate-950">
                {tool.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">{tool.body}</p>
            </Link>
          ))}
        </section>
      </main>
      <PublicFooter />
    </>
  );
}
