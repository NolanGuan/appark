import type { AppIcon as AppIconType } from "@/lib/types";

const toneClassName: Record<AppIconType["tone"], string> = {
  teal: "from-teal-500 to-cyan-700",
  blue: "from-blue-500 to-indigo-700",
  green: "from-emerald-500 to-lime-700",
  amber: "from-amber-500 to-orange-700",
  rose: "from-rose-500 to-red-700",
  violet: "from-violet-500 to-fuchsia-700",
  slate: "from-slate-500 to-zinc-800",
};

type AppIconProps = {
  icon: AppIconType;
  size?: "sm" | "md" | "lg";
};

const sizeClassName = {
  sm: "size-8 text-[11px]",
  md: "size-10 text-xs",
  lg: "size-14 text-sm",
};

export function AppIcon({ icon, size = "md" }: AppIconProps) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${toneClassName[icon.tone]} ${sizeClassName[size]} font-semibold text-white shadow-sm ring-1 ring-black/10`}
    >
      {icon.label}
    </span>
  );
}
