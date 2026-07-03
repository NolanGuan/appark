import Link from "next/link";

const groups = [
  {
    title: "Product",
    links: [
      { href: "/features", label: "Features" },
      { href: "/charts", label: "Top charts" },
      { href: "/tools", label: "Tools" },
      { href: "/pricing", label: "Pricing" },
    ],
  },
  {
    title: "Data",
    links: [
      { href: "/apps/aurora-fit", label: "App profile" },
      { href: "/publishers/northstar-labs", label: "Publisher profile" },
      { href: "/categories/games/japan", label: "Category ranking" },
      { href: "/dashboard", label: "Workspace" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/blog", label: "Guides" },
      { href: "/legal", label: "Legal" },
    ],
  },
];

export function PublicFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_2fr] lg:px-8">
        <div>
          <p className="text-base font-semibold text-slate-950">Appark Data</p>
          <p className="mt-3 max-w-md text-sm leading-6 text-slate-600">
            A web-first app data product for chart discovery, competitor
            monitoring, publisher research, and export-ready market views.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {groups.map((group) => (
            <div key={group.title}>
              <p className="text-xs font-semibold uppercase text-slate-500">
                {group.title}
              </p>
              <div className="mt-4 flex flex-col gap-3 text-sm">
                {group.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-slate-600 hover:text-slate-950"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
