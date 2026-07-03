import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppIcon } from "@/components/ui/app-icon";
import { JsonLd } from "@/components/ui/json-ld";
import { PublicFooter } from "@/components/marketing/public-footer";
import { PublicHeader } from "@/components/marketing/public-header";
import { appDataService } from "@/lib/app-data-service";
import { formatCompactNumber, formatCurrency, formatPercent } from "@/lib/format";
import { apps, publishers } from "@/lib/mock-data";
import { breadcrumbJsonLd, buildMetadata, siteConfig } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return publishers.map((publisher) => ({ slug: publisher.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const publisher = await appDataService.getPublisherBySlug(slug);

  if (!publisher) {
    return buildMetadata({
      title: "Publisher not found",
      description: "The requested publisher profile could not be found.",
      path: `/publishers/${slug}`,
    });
  }

  return buildMetadata({
    title: `${publisher.name} publisher app data`,
    description: `${publisher.name} publisher profile with downloads, revenue, top apps, categories, growth, and competitor context.`,
    path: `/publishers/${publisher.slug}`,
  });
}

export default async function PublisherPage({ params }: Props) {
  const { slug } = await params;
  const publisher = await appDataService.getPublisherBySlug(slug);

  if (!publisher) {
    notFound();
  }

  const topApps = apps.filter((app) => publisher.topAppIds.includes(app.id));

  return (
    <>
      <PublicHeader />
      <main className="bg-slate-50">
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-semibold text-slate-950">{publisher.name}</h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
              Publisher intelligence for app portfolio size, top categories,
              downloads, revenue, growth, and app-level drilldowns.
            </p>
          </div>
        </section>
        <section className="mx-auto grid max-w-7xl gap-5 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_340px] lg:px-8">
          <div className="space-y-5">
            <div className="grid gap-4 md:grid-cols-4">
              {[
                ["Apps", publisher.apps.toString()],
                ["Downloads", formatCompactNumber(publisher.downloads)],
                ["Revenue", formatCurrency(publisher.revenue)],
                ["Growth", formatPercent(publisher.growth)],
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg border border-slate-200 bg-white p-5">
                  <p className="text-[11px] font-semibold uppercase text-slate-500">
                    {label}
                  </p>
                  <p className="mt-3 text-2xl font-semibold text-slate-950">{value}</p>
                </div>
              ))}
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-semibold text-slate-950">Top apps</h2>
              <div className="mt-5 divide-y divide-slate-100">
                {topApps.map((app) => (
                  <Link
                    key={app.id}
                    href={`/apps/${app.slug}`}
                    className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
                  >
                    <div className="flex items-center gap-3">
                      <AppIcon icon={app.icon} />
                      <span>
                        <span className="block font-semibold text-slate-950">{app.name}</span>
                        <span className="text-xs text-slate-500">{app.category}</span>
                      </span>
                    </div>
                    <span className="text-sm font-semibold text-slate-950">
                      {formatCompactNumber(app.downloads)}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <aside className="rounded-lg border border-slate-200 bg-white p-5">
            <h2 className="text-base font-semibold text-slate-950">Publisher facts</h2>
            <dl className="mt-4 space-y-4 text-sm">
              <div>
                <dt className="font-medium text-slate-500">HQ</dt>
                <dd className="mt-1 font-semibold text-slate-950">{publisher.hq}</dd>
              </div>
              <div>
                <dt className="font-medium text-slate-500">Top categories</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {publisher.topCategories.map((category) => (
                    <span
                      key={category}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-semibold text-slate-700"
                    >
                      {category}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </aside>
        </section>
      </main>
      <PublicFooter />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: publisher.name,
          url: new URL(`/publishers/${publisher.slug}`, siteConfig.url).toString(),
        }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Publishers", path: "/charts" },
          { name: publisher.name, path: `/publishers/${publisher.slug}` },
        ])}
      />
    </>
  );
}
