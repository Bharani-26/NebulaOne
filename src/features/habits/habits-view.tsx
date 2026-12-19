"use client";

import { format, subDays } from "date-fns";
import { Flame, Check, Trophy } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/shared/page-header";
import { useHabits, useHabitLogs, useToggleHabitLog } from "@/hooks/use-nebula-data";
import { useHydrated } from "@/hooks/use-hydrated";
import { cn } from "@/lib/utils";

export function HabitsView() {
  const hydrated = useHydrated();
  const { data: habits = [] } = useHabits();
  const { data: logs = [] } = useHabitLogs();
  const toggleLog = useToggleHabitLog();

  const days = hydrated
    ? Array.from({ length: 7 }, (_, i) => {
        const d = subDays(new Date(), 6 - i);
        return { key: format(d, "yyyy-MM-dd"), label: format(d, "EEE"), dayNum: format(d, "d") };
      })
    : [];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Habits"
        description="Build daily consistency across coding, DSA, reading, fitness, and reflection."
      />

      <div className="grid gap-4">
        {habits.map((habit) => (
          <Card key={habit.id}>
            <CardHeader className="flex flex-col gap-3 pb-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <div className="flex items-center gap-2.5">
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: habit.color }}
                  />
                  <CardTitle>{habit.title}</CardTitle>
                  <Badge variant="secondary" className="capitalize">
                    {habit.category}
                  </Badge>
                </div>
                <CardDescription>
                  {habit.description} • Target: {habit.targetPerDay} {habit.unit}/{habit.frequency}
                </CardDescription>
              </div>

              <div className="flex items-center gap-4 text-xs">
                <div className="flex items-center gap-1.5 font-medium">
                  <Flame className="h-4 w-4 text-amber-500" />
                  <span>{habit.currentStreak}d streak</span>
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground">
                  <Trophy className="h-3.5 w-3.5" />
                  <span>Best {habit.longestStreak}d</span>
                </div>
              </div>
            </CardHeader>

            <CardContent>
              <div className="grid grid-cols-7 gap-2">
                {days.map((day) => {
                  const completed = logs.some(
                    (l) => l.habitId === habit.id && l.date === day.key && l.completed,
                  );
                  return (
                    <button
                      key={day.key}
                      onClick={() =>
                        toggleLog.mutate({
                          habitId: habit.id,
                          date: day.key,
                          targetValue: habit.targetPerDay,
                        })
                      }
                      className={cn(
                        "flex cursor-pointer flex-col items-center justify-center rounded-lg border py-2.5 text-xs transition-all",
                        completed
                          ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                          : "border-border bg-background hover:bg-accent",
                      )}
                    >
                      <span className="text-[10px] text-muted-foreground">{day.label}</span>
                      <span className="mt-0.5 font-semibold">{day.dayNum}</span>
                      <Check
                        className={cn(
                          "mt-1 h-3.5 w-3.5 transition-opacity",
                          completed ? "opacity-100" : "opacity-15",
                        )}
                      />
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
