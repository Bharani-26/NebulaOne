"use client";

import { Check, Flame } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Habit, HabitLog } from "@/types";

interface HabitTrackerProps {
  habits: Habit[];
  logs: HabitLog[];
  dateKey: string;
  onToggle: (habit: Habit) => void;
}

export function HabitTracker({ habits, logs, dateKey, onToggle }: HabitTrackerProps) {
  return (
    <div className="space-y-2">
      {habits.map((habit) => {
        const done =
          Boolean(dateKey) &&
          logs.some((l) => l.habitId === habit.id && l.date === dateKey && l.completed);
        return (
          <button
            key={habit.id}
            type="button"
            onClick={() => onToggle(habit)}
            className={cn(
              "flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left text-xs transition-all",
              done
                ? "border-success/30 bg-success/10 text-foreground"
                : "border-border bg-elevated/40 hover:border-primary/35",
            )}
          >
            <span className="flex min-w-0 items-center gap-2.5">
              <span
                className={cn(
                  "flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors",
                  done
                    ? "border-success bg-success text-background"
                    : "border-border bg-card text-transparent",
                )}
              >
                <Check className="h-3 w-3 stroke-[3]" />
              </span>
              <span className={cn("truncate font-medium", done && "text-muted-foreground line-through")}>
                {habit.title}
              </span>
            </span>
            <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] text-muted-foreground">
              <Flame className="h-3.5 w-3.5 text-warning" />
              {habit.currentStreak}d
            </span>
          </button>
        );
      })}
    </div>
  );
}
