import type { LucideIcon } from "lucide-react";

type MetricCardProps = {
  label: string;
  value: string;
  delta: string;
  caption: string;
  icon: LucideIcon;
};

export function MetricCard({
  label,
  value,
  delta,
  caption,
  icon: Icon,
}: MetricCardProps) {
  const isPositive = !delta.startsWith("-");

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase leading-none text-slate-500">
            {label}
          </p>
          <div className="mt-3 flex items-baseline gap-2">
            <p className="text-2xl font-semibold leading-none text-slate-950">
              {value}
            </p>
            <span
              className={
                isPositive
                  ? "text-xs font-medium text-emerald-700"
                  : "text-xs font-medium text-rose-700"
              }
            >
              {delta}
            </span>
          </div>
        </div>
        <span className="inline-flex size-9 items-center justify-center rounded-md bg-teal-50 text-teal-700 ring-1 ring-teal-100">
          <Icon size={17} strokeWidth={2} />
        </span>
      </div>
      <p className="mt-4 text-xs leading-5 text-slate-500">{caption}</p>
    </div>
  );
}
