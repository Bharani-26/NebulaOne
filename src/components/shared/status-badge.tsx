import { cn } from "@/lib/utils";
import type { PriorityLevel, TaskCategory, TaskStatus } from "@/types";
import { CATEGORY_META, PRIORITY_META, TASK_STATUS_META } from "@/constants";

export function StatusBadge({ status, className }: { status: TaskStatus; className?: string }) {
  const meta = TASK_STATUS_META[status];
  const tone =
    status === "done"
      ? "border-success/30 bg-success/10 text-success"
      : status === "in_progress"
        ? "border-primary/30 bg-primary/10 text-primary"
        : status === "review"
          ? "border-warning/30 bg-warning/10 text-warning"
          : "border-border bg-elevated text-muted-foreground";

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap",
        tone,
        className,
      )}
    >
      {meta.label}
    </span>
  );
}

export function PriorityIndicator({
  priority,
  showLabel = true,
  className,
}: {
  priority: PriorityLevel;
  showLabel?: boolean;
  className?: string;
}) {
  const meta = PRIORITY_META[priority];
  const dotClass =
    priority === "critical"
      ? "bg-danger"
      : priority === "high"
        ? "bg-warning"
        : priority === "medium"
          ? "bg-secondary"
          : "bg-muted-foreground/60";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-[11px] font-medium whitespace-nowrap text-muted-foreground",
        className,
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", dotClass)} />
      {showLabel && <span>{meta.label}</span>}
    </span>
  );
}

export function CategoryTag({ category, className }: { category: TaskCategory; className?: string }) {
  const meta = CATEGORY_META[category];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border border-border bg-elevated/70 px-2 py-0.5 text-[11px] font-medium text-muted-foreground whitespace-nowrap",
        className,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: meta.hex }} />
      {meta.label}
    </span>
  );
}
