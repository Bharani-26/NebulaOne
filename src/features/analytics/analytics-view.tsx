"use client";

import { Clock, CheckCircle2, Flame, TrendingUp } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { WeeklyFocusChart, CategoryFocusChart } from "@/components/charts/focus-chart";
import { useFocusSessions, useTasks, useHabits } from "@/hooks/use-nebula-data";
import { formatMinutes } from "@/utils/date";

const DAILY_SERIES = [
  { day: "Mon", minutes: 145 },
  { day: "Tue", minutes: 190 },
  { day: "Wed", minutes: 115 },
  { day: "Thu", minutes: 210 },
  { day: "Fri", minutes: 165 },
  { day: "Sat", minutes: 130 },
  { day: "Sun", minutes: 135 },
];

export function AnalyticsView() {
  const { data: sessions = [] } = useFocusSessions();
  const { data: tasks = [] } = useTasks();
  const { data: habits = [] } = useHabits();

  const totalFocus = sessions.reduce((sum, s) => sum + s.completedMinutes, 0);
  const completedTasks = tasks.filter((t) => t.status === "done").length;
  const avgStreak =
    habits.length > 0
      ? Math.round(habits.reduce((sum, h) => sum + h.currentStreak, 0) / habits.length)
      : 0;

  const byCategoryMap = sessions.reduce<Record<string, number>>((acc, session) => {
    acc[session.category] = (acc[session.category] ?? 0) + session.completedMinutes;
    return acc;
  }, {});

  const categorySeries = Object.entries(byCategoryMap).map(([category, minutes]) => ({
    category: category.charAt(0).toUpperCase() + category.slice(1),
    minutes,
  }));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Analytics"
        description="Measure deep focus, task throughput, and habit consistency over time."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Total Focus Logged"
          value={formatMinutes(totalFocus)}
          hint={`${sessions.length} sessions`}
          icon={<Clock className="h-4 w-4" />}
        />
        <StatCard
          label="Completion Rate"
          value={`${tasks.length > 0 ? Math.round((completedTasks / tasks.length) * 100) : 0}%`}
          hint={`${completedTasks} of ${tasks.length} tasks`}
          icon={<CheckCircle2 className="h-4 w-4" />}
          accentClassName="bg-emerald-500/10 text-emerald-500"
        />
        <StatCard
          label="Avg Habit Streak"
          value={`${avgStreak}d`}
          hint={`${habits.length} active habits`}
          icon={<Flame className="h-4 w-4" />}
          accentClassName="bg-amber-500/10 text-amber-500"
        />
        <StatCard
          label="Focus Quality"
          value="92%"
          hint="Low distraction ratio"
          icon={<TrendingUp className="h-4 w-4" />}
          accentClassName="bg-cyan-500/10 text-cyan-500"
        />
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Weekly Focus Trend</CardTitle>
            <CardDescription>Daily deep-work minutes across the last 7 days.</CardDescription>
          </CardHeader>
          <CardContent>
            <WeeklyFocusChart data={DAILY_SERIES} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Focus by Category</CardTitle>
            <CardDescription>Where your deep work time is allocated.</CardDescription>
          </CardHeader>
          <CardContent>
            <CategoryFocusChart data={categorySeries} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
