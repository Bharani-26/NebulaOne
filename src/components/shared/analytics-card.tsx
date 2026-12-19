import type { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface AnalyticsCardProps {
  label: string;
  value: string | number;
  delta?: string;
  deltaTone?: "positive" | "warning" | "danger" | "neutral";
  subtitle?: string;
  icon: ReactNode;
  className?: string;
}

export function AnalyticsCard({
  label,
  value,
  delta,
  deltaTone = "positive",
  subtitle,
  icon,
  className,
}: AnalyticsCardProps) {
  const deltaClass =
    deltaTone === "positive"
      ? "text-success"
      : deltaTone === "warning"
        ? "text-warning"
        : deltaTone === "danger"
          ? "text-danger"
          : "text-muted-foreground";

  return (
    <Card className={cn("hover:border-primary/35", className)}>
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-muted-foreground">{label}</p>
            <p className="font-mono text-2xl font-semibold tracking-tight">{value}</p>
          </div>
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border bg-elevated text-primary">
            {icon}
          </div>
        </div>
        {(subtitle || delta) && (
          <div className="mt-3 flex items-center justify-between gap-2 text-xs">
            <span className="truncate text-muted-foreground">{subtitle}</span>
            {delta && <span className={cn("shrink-0 font-mono font-medium", deltaClass)}>{delta}</span>}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
