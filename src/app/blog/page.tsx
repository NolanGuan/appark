import type { Metadata } from "next";
import Link from "next/link";
import { PublicFooter } from "@/components/marketing/public-footer";
import { PublicHeader } from "@/components/marketing/public-header";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "App growth guides",
  description:
    "Read app growth and app store intelligence guides for competitor research, rank movement, launches, and monitoring.",
  path: "/blog",
});

const guides = [
  {
    title: "How indie app teams should monitor rank movers",
    body: "Turn volatile chart movement into a weekly growth review routine.",
    href: "/charts",
  },
  {
    title: "What to inspect before cloning a competitor funnel",
    body: "Use downloads, revenue, SDK, ratings, and screenshots together before acting.",
    href: "/tools",
  },
  {
    title: "A practical app profile SEO structure",
    body: "Make app pages crawlable while still leading users into the product workspace.",
    href: "/apps/aurora-fit",
  },
];

export default function BlogPage() {
  return (
    <>
      <PublicHeader />
      <main className="bg-white">
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-semibold text-slate-950">App growth guides</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
            An SEO content system for app data products should connect every
            guide to live public pages and a clear workspace action.
          </p>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {guides.map((guide) => (
              <Link
                key={guide.title}
                href={guide.href}
                className="rounded-lg border border-slate-200 p-6 hover:border-teal-200 hover:bg-teal-50/30"
              >
                <h2 className="text-lg font-semibold leading-7 text-slate-950">
                  {guide.title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">{guide.body}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <PublicFooter />
    </>
  );
}
