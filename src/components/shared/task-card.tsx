"use client";

import { Clock, Trash2 } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { CategoryTag, PriorityIndicator, StatusBadge } from "@/components/shared/status-badge";
import { formatMinutes, formatShortDate } from "@/utils/date";
import { cn } from "@/lib/utils";
import type { Task } from "@/types";

interface TaskCardProps {
  task: Task;
  onToggleDone: (task: Task, checked: boolean) => void;
  onDelete?: (id: string) => void;
  compact?: boolean;
}

export function TaskCard({ task, onToggleDone, onDelete, compact = false }: TaskCardProps) {
  const isDone = task.status === "done";

  return (
    <div
      className={cn(
        "group flex items-start gap-3 rounded-2xl border border-border bg-card transition-all hover:border-primary/35",
        compact ? "p-3.5" : "p-4",
      )}
    >
      <Checkbox
        className="mt-0.5"
        checked={isDone}
        aria-label={`Mark "${task.title}" as ${isDone ? "todo" : "done"}`}
        onCheckedChange={(checked) => onToggleDone(task, Boolean(checked))}
      />
      <div className="min-w-0 flex-1 space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p
            className={cn(
              "text-sm font-medium leading-snug",
              isDone && "text-muted-foreground line-through",
            )}
          >
            {task.title}
          </p>
          <div className="flex items-center gap-2">
            <PriorityIndicator priority={task.priority} />
            {!compact && <StatusBadge status={task.status} />}
          </div>
        </div>

        {!compact && task.description && (
          <p className="text-xs leading-relaxed text-muted-foreground">{task.description}</p>
        )}

        <div className="flex flex-wrap items-center gap-2 pt-0.5 text-[11px] text-muted-foreground">
          <CategoryTag category={task.category} />
          <span>Due {formatShortDate(task.dueDate)}</span>
          {task.estimatedMinutes && (
            <span className="inline-flex items-center gap-1 font-mono">
              <Clock className="h-3 w-3" />
              {formatMinutes(task.estimatedMinutes)}
            </span>
          )}
        </div>
      </div>

      {onDelete && (
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={() => onDelete(task.id)}
          aria-label={`Delete ${task.title}`}
          className="text-muted-foreground opacity-70 transition-opacity hover:text-danger group-hover:opacity-100"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      )}
    </div>
  );
}
