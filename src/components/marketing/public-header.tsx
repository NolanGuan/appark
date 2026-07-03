import Link from "next/link";
import { BarChart3, LogIn } from "lucide-react";

const navItems = [
  { href: "/features", label: "Features" },
  { href: "/charts", label: "Charts" },
  { href: "/tools", label: "Tools" },
  { href: "/pricing", label: "Pricing" },
  { href: "/blog", label: "Guides" },
];

export function PublicHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/92 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="Appark Data home">
          <span className="inline-flex size-9 items-center justify-center rounded-lg bg-slate-950 text-white">
            <BarChart3 size={19} strokeWidth={2.2} />
          </span>
          <span>
            <span className="block text-sm font-semibold leading-none text-slate-950">
              Appark Data
            </span>
            <span className="mt-1 block text-[11px] font-medium leading-none text-slate-500">
              App intelligence
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-slate-950">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/dashboard"
            className="hidden h-9 items-center justify-center gap-2 rounded-md border border-slate-200 px-3 text-sm font-medium text-slate-700 hover:border-slate-300 hover:bg-slate-50 sm:inline-flex"
          >
            <LogIn size={16} />
            Workspace
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex h-9 items-center justify-center rounded-md bg-slate-950 px-4 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Start free
          </Link>
        </div>
      </div>
    </header>
  );
}
