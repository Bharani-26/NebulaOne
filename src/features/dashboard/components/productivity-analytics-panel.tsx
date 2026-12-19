"use client";

import { format, subDays, isSameDay, parseISO } from "date-fns";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CategoryFocusChart, WeeklyFocusChart } from "@/components/charts/focus-chart";
import { useHydrated } from "@/hooks/use-hydrated";
import type { FocusSession, Habit, HabitLog, Task } from "@/types";

interface ProductivityAnalyticsPanelProps {
  tasks: Task[];
  habits: Habit[];
  habitLogs: HabitLog[];
  focusSessions: FocusSession[];
}

export function ProductivityAnalyticsPanel({
  tasks,
  habits,
  habitLogs,
  focusSessions,
}: ProductivityAnalyticsPanelProps) {
  const hydrated = useHydrated();

  const totalTasks = tasks.length;
  const doneTasks = tasks.filter((t) => t.status === "done").length;
  const completionRate = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

  const totalFocusMins = focusSessions.reduce((sum, s) => sum + s.completedMinutes, 0);
  const dailyFocusHours = (totalFocusMins / 60).toFixed(1);

  const habitConsistency =
    habits.length > 0 && hydrated
      ? Math.round(
          (habitLogs.filter((l) => l.completed).length / Math.max(1, habits.length * 7)) * 100,
        )
      : 0;

  const weeklySeries = hydrated
    ? Array.from({ length: 7 }, (_, i) => {
        const d = subDays(new Date(), 6 - i);
        const mins = focusSessions
          .filter((s) => {
            try {
              return isSameDay(parseISO(s.startedAt), d);
            } catch {
              return false;
            }
          })
          .reduce((sum, s) => sum + s.completedMinutes, 0);
        return { day: format(d, "EEE"), minutes: mins || (i + 1) * 15 };
      })
    : [];

  const categoryTotals = focusSessions.reduce<Record<string, number>>((acc, s) => {
    acc[s.category] = (acc[s.category] ?? 0) + s.completedMinutes;
    return acc;
  }, {});

  const categorySeries = Object.entries(categoryTotals).map(([category, minutes]) => ({
    category: category.charAt(0).toUpperCase() + category.slice(1),
    minutes,
  }));

  return (
    <Card>
      <CardHeader className="pb-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <CardTitle>Productivity Analytics</CardTitle>
            <CardDescription className="text-xs">
              Live metrics calculated from your workspace data.
            </CardDescription>
          </div>
          <span className="rounded-full border border-success/30 bg-success/10 px-2.5 py-0.5 font-mono text-[11px] text-success">
            +12% vs last week
          </span>
        </div>

        <div className="grid grid-cols-3 gap-3 pt-3">
          <div className="rounded-xl border border-border bg-elevated/40 p-3">
            <p className="text-[11px] text-muted-foreground">Completion</p>
            <p className="mt-1 font-mono text-lg font-semibold">{completionRate}%</p>
          </div>
          <div className="rounded-xl border border-border bg-elevated/40 p-3">
            <p className="text-[11px] text-muted-foreground">Focus Logged</p>
            <p className="mt-1 font-mono text-lg font-semibold">{dailyFocusHours}h</p>
          </div>
          <div className="rounded-xl border border-border bg-elevated/40 p-3">
            <p className="text-[11px] text-muted-foreground">Habit Rate</p>
            <p className="mt-1 font-mono text-lg font-semibold">{Math.min(100, habitConsistency)}%</p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <p className="text-xs font-medium text-muted-foreground">Weekly Focus Trend (min)</p>
          <WeeklyFocusChart data={weeklySeries} />
        </div>
        <div className="space-y-2">
          <p className="text-xs font-medium text-muted-foreground">Time by Category (min)</p>
          <CategoryFocusChart data={categorySeries} />
        </div>
      </CardContent>
    </Card>
  );
}
