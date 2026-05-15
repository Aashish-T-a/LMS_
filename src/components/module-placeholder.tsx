import { Construction } from "lucide-react";

export function ModulePlaceholder({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
      </div>
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card p-16 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <Construction className="h-6 w-6" />
        </span>
        <h3 className="mt-4 text-base font-semibold">Coming up next</h3>
        <p className="mt-1 max-w-sm text-sm text-muted-foreground">
          This module is part of the LMS spec and will be built in the next phase.
        </p>
      </div>
    </div>
  );
}
