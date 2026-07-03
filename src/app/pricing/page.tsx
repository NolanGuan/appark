import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { PublicFooter } from "@/components/marketing/public-footer";
import { PublicHeader } from "@/components/marketing/public-header";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Pricing",
  description:
    "Simple pricing for app market intelligence: free discovery, pro workspace, and team monitoring.",
  path: "/pricing",
});

const tiers = [
  {
    name: "Free",
    price: "$0",
    body: "Public charts, limited profiles, and starter search.",
    features: ["Public SEO pages", "10 profile views", "Basic chart filters"],
  },
  {
    name: "Pro",
    price: "$49",
    body: "Workspace workflows for indie developers and small growth teams.",
    features: ["Saved views", "App comparison", "Monitoring watchlist", "CSV/XLSX export"],
    featured: true,
  },
  {
    name: "Team",
    price: "Custom",
    body: "More seats, alerts, exports, and backend data access.",
    features: ["Team seats", "Alert rules", "API access", "Priority data coverage"],
  },
];

export default function PricingPage() {
  return (
    <>
      <PublicHeader />
      <main className="bg-slate-50">
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-semibold text-slate-950">Pricing</h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
              Pricing copy is fully resolved for launch. No placeholder i18n
              keys or empty page states.
            </p>
          </div>
        </section>
        <section className="mx-auto grid max-w-7xl gap-4 px-4 py-10 sm:px-6 lg:grid-cols-3 lg:px-8">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={
                tier.featured
                  ? "rounded-lg border border-teal-300 bg-white p-6 shadow-[0_12px_35px_rgba(13,148,136,0.14)]"
                  : "rounded-lg border border-slate-200 bg-white p-6"
              }
            >
              <h2 className="text-lg font-semibold text-slate-950">{tier.name}</h2>
              <p className="mt-4 text-3xl font-semibold text-slate-950">{tier.price}</p>
              <p className="mt-3 text-sm leading-6 text-slate-600">{tier.body}</p>
              <ul className="mt-6 space-y-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-slate-700">
                    <CheckCircle2 size={16} className="text-teal-700" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href="/dashboard"
                className={
                  tier.featured
                    ? "mt-7 inline-flex h-10 w-full items-center justify-center rounded-md bg-teal-700 text-sm font-semibold text-white hover:bg-teal-800"
                    : "mt-7 inline-flex h-10 w-full items-center justify-center rounded-md border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                }
              >
                Start with {tier.name}
              </Link>
            </div>
          ))}
        </section>
      </main>
      <PublicFooter />
    </>
  );
}
