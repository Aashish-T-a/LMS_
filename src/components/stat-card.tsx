import { cn } from "@/lib/utils";

type Tone = "violet" | "green" | "orange" | "red" | "blue";

const toneBg: Record<Tone, string> = {
  violet: "bg-violet-100 text-violet-600",
  green: "bg-emerald-100 text-emerald-600",
  orange: "bg-orange-100 text-orange-600",
  red: "bg-red-100 text-red-600",
  blue: "bg-blue-100 text-blue-600",
};

export function StatCard({
  label, value, hint, icon: Icon, tone = "violet", progress, valueClassName,
}: {
  label: string;
  value: React.ReactNode;
  hint?: React.ReactNode;
  icon?: React.ComponentType<{ className?: string }>;
  tone?: Tone;
  progress?: number;
  valueClassName?: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex items-start justify-between">
        <span className="text-sm font-medium text-foreground/80">{label}</span>
        {Icon && (
          <span className={cn("flex h-8 w-8 items-center justify-center rounded-full", toneBg[tone])}>
            <Icon className="h-4 w-4" />
          </span>
        )}
      </div>
      <div className={cn("mt-4 text-3xl font-bold tracking-tight", valueClassName)}>{value}</div>
      {progress !== undefined && (
        <div className="mt-3 h-1.5 w-full rounded-full bg-muted overflow-hidden">
          <div className="h-full rounded-full bg-primary" style={{ width: `${progress}%` }} />
        </div>
      )}
      {hint && <div className="mt-2 text-xs text-muted-foreground">{hint}</div>}
    </div>
  );
}
