import type { Metadata } from "next";
import { PublicFooter } from "@/components/marketing/public-footer";
import { PublicHeader } from "@/components/marketing/public-header";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description:
    "Learn about the Appark Data product strategy: web-first app data workflows, SEO discovery, and backend migration readiness.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PublicHeader />
      <main className="bg-white">
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-slate-950">
            A web-first front end for an app data backend.
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600">
            Appark Data is structured to let the current app backend move behind
            a typed service layer. The front end owns information architecture,
            SEO, interaction patterns, and reusable product UI.
          </p>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              ["High reuse", "Shared components for charts, tables, filters, profiles, alerts, and exports."],
              ["Low coupling", "Routes call a service interface, not direct app-backend implementation details."],
              ["SEO complete", "Public pages ship metadata, canonical URLs, sitemap, robots, and JSON-LD."],
            ].map(([title, body]) => (
              <div key={title} className="rounded-lg border border-slate-200 p-6">
                <h2 className="text-lg font-semibold text-slate-950">{title}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">{body}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <PublicFooter />
    </>
  );
}
