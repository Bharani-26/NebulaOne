"use client";

import * as React from "react";
import { addDays, format, startOfWeek } from "date-fns";
import { Check, Flame, Pencil, Plus } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useHydrated } from "@/hooks/use-hydrated";
import { cn } from "@/lib/utils";
import type { Habit, HabitLog } from "@/types";

interface WeeklyHabitPanelProps {
  habits: Habit[];
  logs: HabitLog[];
  userId: string;
  onToggleLog: (habitId: string, date: string, targetValue: number) => void;
  onCreateHabit: (input: Omit<Habit, "id" | "createdAt" | "updatedAt">) => void;
  onUpdateHabit: (id: string, patch: Partial<Habit>) => void;
}

const COLORS = ["#D8B4FE", "#A78BFA", "#86EFAC", "#FCD34D", "#FDA4AF", "#93C5FD"];

export function WeeklyHabitPanel({
  habits,
  logs,
  userId,
  onToggleLog,
  onCreateHabit,
  onUpdateHabit,
}: WeeklyHabitPanelProps) {
  const hydrated = useHydrated();
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<Habit | null>(null);
  const [title, setTitle] = React.useState("");
  const [category, setCategory] = React.useState<Habit["category"]>("learning");
  const [targetPerDay, setTargetPerDay] = React.useState("1");
  const [unit, setUnit] = React.useState("session");
  const [color, setColor] = React.useState("#D8B4FE");

  const weekDays = hydrated
    ? Array.from({ length: 7 }, (_, i) => {
        const d = addDays(startOfWeek(new Date(), { weekStartsOn: 1 }), i);
        return { key: format(d, "yyyy-MM-dd"), label: format(d, "EEE").slice(0, 2) };
      })
    : [];

  const totalCells = habits.length * 7;
  const completedCells = hydrated
    ? habits.reduce(
        (sum, h) =>
          sum +
          weekDays.filter((d) =>
            logs.some((l) => l.habitId === h.id && l.date === d.key && l.completed),
          ).length,
        0,
      )
    : 0;
  const weeklyPct = totalCells > 0 ? Math.round((completedCells / totalCells) * 100) : 0;

  const openCreate = () => {
    setEditing(null);
    setTitle("");
    setCategory("learning");
    setTargetPerDay("1");
    setUnit("session");
    setColor(COLORS[0]!);
    setDialogOpen(true);
  };

  const openEdit = (habit: Habit) => {
    setEditing(habit);
    setTitle(habit.title);
    setCategory(habit.category);
    setTargetPerDay(String(habit.targetPerDay));
    setUnit(habit.unit);
    setColor(habit.color);
    setDialogOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    if (editing) {
      onUpdateHabit(editing.id, {
        title: title.trim(),
        category,
        targetPerDay: Math.max(1, Number(targetPerDay) || 1),
        unit: unit.trim() || "session",
        color,
      });
    } else {
      onCreateHabit({
        userId,
        title: title.trim(),
        category,
        frequency: "daily",
        targetPerDay: Math.max(1, Number(targetPerDay) || 1),
        unit: unit.trim() || "session",
        color,
        icon: "Check",
        currentStreak: 0,
        longestStreak: 0,
        archived: false,
      });
    }
    setDialogOpen(false);
  };

  return (
    <Card>
      <CardHeader className="pb-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <CardTitle>Weekly Habit Tracker</CardTitle>
            <CardDescription className="font-mono text-xs">
              Monday–Sunday · {weeklyPct}% weekly consistency
            </CardDescription>
          </div>
          <Button size="sm" variant="outline" className="h-8 rounded-xl" onClick={openCreate}>
            <Plus className="h-3.5 w-3.5" /> Add habit
          </Button>
        </div>
      </CardHeader>

      <CardContent className="overflow-x-auto">
        <div className="min-w-[460px] space-y-2">
          {/* Header row */}
          <div className="grid grid-cols-[minmax(130px,1.5fr)_repeat(7,1fr)_56px] items-center gap-1.5 px-2 pb-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            <span>Habit</span>
            {weekDays.map((d) => (
              <span key={d.key} className="text-center">
                {d.label}
              </span>
            ))}
            <span className="text-right">Streak</span>
          </div>

          {habits.map((habit) => (
            <div
              key={habit.id}
              className="group grid grid-cols-[minmax(130px,1.5fr)_repeat(7,1fr)_56px] items-center gap-1.5 rounded-xl border border-border bg-elevated/30 px-2 py-2"
            >
              <div className="flex min-w-0 items-center gap-2">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: habit.color }}
                />
                <span className="truncate text-xs font-medium">{habit.title}</span>
                <button
                  type="button"
                  onClick={() => openEdit(habit)}
                  aria-label={`Edit ${habit.title}`}
                  className="ml-auto hidden cursor-pointer text-muted-foreground hover:text-foreground group-hover:inline-flex"
                >
                  <Pencil className="h-3 w-3" />
                </button>
              </div>

              {weekDays.map((day) => {
                const done = logs.some(
                  (l) => l.habitId === habit.id && l.date === day.key && l.completed,
                );
                return (
                  <button
                    key={day.key}
                    type="button"
                    aria-label={`Toggle ${habit.title} on ${day.key}`}
                    onClick={() => onToggleLog(habit.id, day.key, habit.targetPerDay)}
                    className={cn(
                      "mx-auto flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border transition-colors",
                      done
                        ? "border-success/50 bg-success/20 text-success"
                        : "border-border bg-card text-transparent hover:border-primary/40",
                    )}
                  >
                    <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                  </button>
                );
              })}

              <span className="inline-flex items-center justify-end gap-1 font-mono text-[11px] text-muted-foreground">
                <Flame className="h-3 w-3 text-warning" />
                {habit.currentStreak}d
              </span>
            </div>
          ))}
        </div>
      </CardContent>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-sm rounded-2xl">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit habit" : "Add habit"}</DialogTitle>
            <DialogDescription>Track daily consistency across the week.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="space-y-1.5">
              <Label htmlFor="hb-title">Name</Label>
              <Input
                id="hb-title"
                autoFocus
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Reading"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="hb-target">Target</Label>
                <Input
                  id="hb-target"
                  type="number"
                  min={1}
                  value={targetPerDay}
                  onChange={(e) => setTargetPerDay(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="hb-unit">Unit</Label>
                <Input
                  id="hb-unit"
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                  placeholder="min / glasses"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Accent Color</Label>
              <div className="flex gap-2">
                {COLORS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setColor(c)}
                    className={cn(
                      "h-6 w-6 cursor-pointer rounded-full border-2",
                      color === c ? "border-foreground scale-110" : "border-transparent",
                    )}
                    style={{ backgroundColor: c }}
                    aria-label={`Choose color ${c}`}
                  />
                ))}
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" size="sm" onClick={() => setDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" size="sm">
                {editing ? "Save" : "Create"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
