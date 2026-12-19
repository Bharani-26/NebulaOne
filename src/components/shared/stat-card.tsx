import type { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string | number;
  hint?: string;
  icon: ReactNode;
  trend?: string;
  accentClassName?: string;
}

export function StatCard({
  label,
  value,
  hint,
  icon,
  trend,
  accentClassName = "bg-primary/10 text-primary",
}: StatCardProps) {
  return (
    <Card className="transition-colors hover:border-primary/30">
      <CardContent className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <p className="text-xs font-medium text-muted-foreground">{label}</p>
            <p className="text-2xl font-semibold tracking-tight">{value}</p>
          </div>
          <div className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-lg", accentClassName)}>
            {icon}
          </div>
        </div>
        {(hint || trend) && (
          <div className="mt-3 flex items-center justify-between gap-2 text-xs">
            <span className="truncate text-muted-foreground">{hint}</span>
            {trend && <span className="shrink-0 font-medium text-emerald-600 dark:text-emerald-400">{trend}</span>}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
