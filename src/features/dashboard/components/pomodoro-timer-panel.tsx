"use client";

import * as React from "react";
import { Pause, Play, RotateCcw, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CircularProgressRing } from "@/components/shared/circular-progress-ring";
import { readStorage, writeStorage } from "@/lib/storage";
import { formatMinutes } from "@/utils/date";
import { cn } from "@/lib/utils";
import type { FocusSession, Task } from "@/types";

type TimerMode = "focus" | "short_break" | "long_break" | "custom";

interface PersistedTimerState {
  mode: TimerMode;
  durationSeconds: number;
  remainingSeconds: number;
  running: boolean;
  endTimestamp: number | null;
  startedAt: string | null;
  taskId: string;
}

const TIMER_KEY = "nebulaone:v1:pomodoro_state";

const DEFAULT_STATE: PersistedTimerState = {
  mode: "focus",
  durationSeconds: 25 * 60,
  remainingSeconds: 25 * 60,
  running: false,
  endTimestamp: null,
  startedAt: null,
  taskId: "",
};

const MODE_OPTIONS: { id: TimerMode; label: string; minutes?: number }[] = [
  { id: "focus", label: "Focus 25m", minutes: 25 },
  { id: "short_break", label: "Short 5m", minutes: 5 },
  { id: "long_break", label: "Long 15m", minutes: 15 },
  { id: "custom", label: "Custom" },
];

interface PomodoroTimerPanelProps {
  tasks: Task[];
  focusSessions: FocusSession[];
  userId: string;
  onLogSession: (session: Omit<FocusSession, "id" | "createdAt" | "updatedAt">) => void;
}

export function PomodoroTimerPanel({
  tasks,
  focusSessions,
  userId,
  onLogSession,
}: PomodoroTimerPanelProps) {
  const [state, setState] = React.useState<PersistedTimerState>(DEFAULT_STATE);
  const [customMinutes, setCustomMinutes] = React.useState("40");
  const [nowMs, setNowMs] = React.useState(() => Date.now());
  const loadedRef = React.useRef(false);

  // Hydrate timer from saved timestamps without cascading synchronous renders
  React.useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      const saved = readStorage<PersistedTimerState | null>(TIMER_KEY, null);
      if (saved) {
        if (saved.running && saved.endTimestamp) {
          const diff = Math.max(0, Math.ceil((saved.endTimestamp - Date.now()) / 1000));
          setState({
            ...saved,
            remainingSeconds: diff,
            running: diff > 0,
            endTimestamp: diff > 0 ? saved.endTimestamp : null,
          });
        } else {
          setState(saved);
        }
      }
      loadedRef.current = true;
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Persist changes
  React.useEffect(() => {
    if (!loadedRef.current) return;
    writeStorage(TIMER_KEY, state);
  }, [state]);

  // Tick from saved endTimestamp
  React.useEffect(() => {
    if (!state.running || !state.endTimestamp) return;
    const interval = window.setInterval(() => {
      const current = Date.now();
      setNowMs(current);
      const remaining = Math.max(0, Math.ceil((state.endTimestamp! - current) / 1000));
      if (remaining <= 0) {
        if (state.mode === "focus" || state.mode === "custom") {
          const linked = tasks.find((t) => t.id === state.taskId);
          const mins = Math.max(1, Math.round(state.durationSeconds / 60));
          onLogSession({
            userId,
            title: linked?.title ?? "Focus Sprint",
            category: linked?.category ?? "project",
            durationMinutes: mins,
            completedMinutes: mins,
            startedAt: state.startedAt ?? new Date(current - state.durationSeconds * 1000).toISOString(),
            endedAt: new Date(current).toISOString(),
            completed: true,
            distractionCount: 0,
          });
        }
        setState((prev) => ({
          ...prev,
          running: false,
          remainingSeconds: 0,
          endTimestamp: null,
        }));
      } else {
        setState((prev) => ({ ...prev, remainingSeconds: remaining }));
      }
    }, 500);
    return () => window.clearInterval(interval);
  }, [state.running, state.endTimestamp, state.mode, state.taskId, state.durationSeconds, state.startedAt, tasks, userId, onLogSession]);

  const effectiveRemaining =
    state.running && state.endTimestamp
      ? Math.max(0, Math.ceil((state.endTimestamp - nowMs) / 1000))
      : state.remainingSeconds;

  const progressPct =
    state.durationSeconds > 0
      ? ((state.durationSeconds - effectiveRemaining) / state.durationSeconds) * 100
      : 0;

  const formattedTime = `${String(Math.floor(effectiveRemaining / 60)).padStart(2, "0")}:${String(
    effectiveRemaining % 60,
  ).padStart(2, "0")}`;

  const selectMode = (mode: TimerMode, minutes?: number) => {
    const mins = mode === "custom" ? Math.max(1, Math.min(180, Number(customMinutes) || 40)) : (minutes ?? 25);
    setState((prev) => ({
      ...prev,
      mode,
      durationSeconds: mins * 60,
      remainingSeconds: mins * 60,
      running: false,
      endTimestamp: null,
      startedAt: null,
    }));
  };

  const applyCustom = () => {
    const mins = Math.max(1, Math.min(180, Number(customMinutes) || 40));
    selectMode("custom", mins);
  };

  const startOrResume = () => {
    const baseRemaining = effectiveRemaining > 0 ? effectiveRemaining : state.durationSeconds;
    const now = Date.now();
    setNowMs(now);
    setState((prev) => ({
      ...prev,
      remainingSeconds: baseRemaining,
      running: true,
      endTimestamp: now + baseRemaining * 1000,
      startedAt: prev.startedAt ?? new Date(now).toISOString(),
    }));
  };

  const pause = () => {
    const remaining =
      state.endTimestamp !== null
        ? Math.max(0, Math.ceil((state.endTimestamp - Date.now()) / 1000))
        : state.remainingSeconds;
    setState((prev) => ({
      ...prev,
      running: false,
      remainingSeconds: remaining,
      endTimestamp: null,
    }));
  };

  const reset = () => {
    setState((prev) => ({
      ...prev,
      running: false,
      remainingSeconds: prev.durationSeconds,
      endTimestamp: null,
      startedAt: null,
    }));
  };

  const hasStarted = effectiveRemaining < state.durationSeconds && effectiveRemaining > 0;
  const totalTodayMinutes = focusSessions.reduce((sum, s) => sum + s.completedMinutes, 0);

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <CardTitle>Focus Timer</CardTitle>
            <CardDescription className="text-xs">Timestamp-synced Pomodoro</CardDescription>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-border bg-elevated px-2.5 py-1 font-mono text-[11px] text-primary">
            <CheckCircle2 className="h-3 w-3" /> {focusSessions.length} sessions
          </span>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Mode pills */}
        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4 lg:grid-cols-2">
          {MODE_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => selectMode(opt.id, opt.minutes)}
              className={cn(
                "cursor-pointer rounded-xl border px-2 py-1.5 text-[11px] font-medium transition-colors",
                state.mode === opt.id
                  ? "border-primary/40 bg-primary/15 text-primary"
                  : "border-border bg-elevated/40 text-muted-foreground hover:text-foreground",
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {state.mode === "custom" && (
          <div className="flex items-center gap-2">
            <Input
              type="number"
              min={1}
              max={180}
              value={customMinutes}
              onChange={(e) => setCustomMinutes(e.target.value)}
              className="h-8 font-mono text-xs"
              aria-label="Custom minutes"
            />
            <Button size="sm" variant="outline" className="h-8" onClick={applyCustom}>
              Set
            </Button>
          </div>
        )}

        {/* Ring */}
        <div className="flex justify-center py-1">
          <CircularProgressRing
            value={progressPct}
            size={144}
            strokeWidth={9}
            label={formattedTime}
            sublabel={state.running ? "Focusing" : effectiveRemaining === 0 ? "Complete" : "Ready"}
          />
        </div>

        {/* Task selector */}
        <select
          aria-label="Associated task"
          value={state.taskId}
          onChange={(e) => setState((prev) => ({ ...prev, taskId: e.target.value }))}
          className="flex h-9 w-full rounded-xl border border-input bg-background px-3 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <option value="">No task selected</option>
          {tasks
            .filter((t) => t.status !== "done")
            .map((t) => (
              <option key={t.id} value={t.id}>
                {t.title}
              </option>
            ))}
        </select>

        {/* Controls */}
        <div className="flex items-center justify-center gap-2">
          {state.running ? (
            <Button size="sm" className="min-w-28 rounded-xl" onClick={pause}>
              <Pause className="h-3.5 w-3.5" /> Pause
            </Button>
          ) : (
            <Button size="sm" className="min-w-28 rounded-xl" onClick={startOrResume}>
              <Play className="h-3.5 w-3.5" /> {hasStarted ? "Resume" : "Start"}
            </Button>
          )}
          <Button size="icon-sm" variant="outline" className="rounded-xl" onClick={reset} aria-label="Reset timer">
            <RotateCcw className="h-3.5 w-3.5" />
          </Button>
        </div>

        {/* Summary footer */}
        <div className="flex items-center justify-between rounded-xl border border-border bg-elevated/40 px-3 py-2 text-xs">
          <span className="text-muted-foreground">Total focus logged</span>
          <span className="font-mono font-semibold text-foreground">
            {formatMinutes(totalTodayMinutes)}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
