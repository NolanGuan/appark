import type { Metadata } from "next";
import { PublicFooter } from "@/components/marketing/public-footer";
import { PublicHeader } from "@/components/marketing/public-header";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Legal",
  description:
    "Legal and data-use notes for the Appark Data app market intelligence product.",
  path: "/legal",
});

export default function LegalPage() {
  return (
    <>
      <PublicHeader />
      <main className="bg-white">
        <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-semibold text-slate-950">Legal</h1>
          <div className="mt-8 space-y-8 text-sm leading-7 text-slate-600">
            <section>
              <h2 className="text-lg font-semibold text-slate-950">Data use</h2>
              <p className="mt-3">
                This implementation uses mock app market data. Production data
                source disclosures, refresh cadence, and estimation methodology
                should be added before launch.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-semibold text-slate-950">Terms</h2>
              <p className="mt-3">
                Terms, privacy policy, acceptable use, export limits, and account
                data handling should be connected to your final legal documents.
              </p>
            </section>
          </div>
        </section>
      </main>
      <PublicFooter />
    </>
  );
}
