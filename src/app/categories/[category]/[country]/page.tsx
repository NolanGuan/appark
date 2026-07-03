import type { Metadata } from "next";
import Link from "next/link";
import { AppIcon } from "@/components/ui/app-icon";
import { PublicFooter } from "@/components/marketing/public-footer";
import { PublicHeader } from "@/components/marketing/public-header";
import { appDataService } from "@/lib/app-data-service";
import { formatCompactNumber, formatCurrency, formatPercent } from "@/lib/format";
import { buildMetadata } from "@/lib/seo";
import type { AppCategory } from "@/lib/types";

type Props = {
  params: Promise<{ category: string; country: string }>;
};

const categoryMap: Record<string, AppCategory | "All Categories"> = {
  games: "Games",
  "photo-video": "Photo & Video",
  finance: "Finance",
  productivity: "Productivity",
  global: "All Categories",
};

const countryMap: Record<string, string> = {
  japan: "Japan",
  global: "Global",
  "united-states": "United States",
  germany: "Germany",
  brazil: "Brazil",
};

export function generateStaticParams() {
  return [
    { category: "games", country: "japan" },
    { category: "photo-video", country: "global" },
    { category: "finance", country: "global" },
    { category: "productivity", country: "united-states" },
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, country } = await params;
  const categoryLabel = categoryMap[category] ?? "All Categories";
  const countryLabel = countryMap[country] ?? "Global";

  return buildMetadata({
    title: `${categoryLabel} apps in ${countryLabel}`,
    description: `Browse ${categoryLabel} app rankings in ${countryLabel} with downloads, revenue, growth, and rank movement.`,
    path: `/categories/${category}/${country}`,
  });
}

export default async function CategoryCountryPage({ params }: Props) {
  const { category, country } = await params;
  const categoryLabel = categoryMap[category] ?? "All Categories";
  const countryLabel = countryMap[country] ?? "Global";
  const apps = await appDataService.listTopCharts({
    category: categoryLabel,
    country: countryLabel,
  });

  return (
    <>
      <PublicHeader />
      <main className="bg-slate-50">
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-semibold text-slate-950">
              {categoryLabel} apps in {countryLabel}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
              Category-country landing pages are built for SEO discovery and
              give growth teams a clean path into the workspace.
            </p>
          </div>
        </section>
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {apps.map((app) => (
              <Link
                key={app.id}
                href={`/apps/${app.slug}`}
                className="rounded-lg border border-slate-200 bg-white p-5 hover:border-teal-200 hover:bg-teal-50/30"
              >
                <div className="flex items-center gap-3">
                  <AppIcon icon={app.icon} />
                  <div>
                    <p className="font-semibold text-slate-950">{app.name}</p>
                    <p className="text-xs text-slate-500">{app.publisherName}</p>
                  </div>
                </div>
                <dl className="mt-5 grid grid-cols-3 gap-3 text-sm">
                  <div>
                    <dt className="text-xs text-slate-500">Downloads</dt>
                    <dd className="mt-1 font-semibold text-slate-950">
                      {formatCompactNumber(app.downloads)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Revenue</dt>
                    <dd className="mt-1 font-semibold text-slate-950">
                      {formatCurrency(app.revenue)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Growth</dt>
                    <dd className="mt-1 font-semibold text-emerald-700">
                      {formatPercent(app.growth)}
                    </dd>
                  </div>
                </dl>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <PublicFooter />
    </>
  );
}
