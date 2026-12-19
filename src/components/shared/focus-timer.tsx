"use client";

import * as React from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CircularProgressRing } from "@/components/shared/circular-progress-ring";

const PRESETS = [25, 50, 90] as const;

export function FocusTimer() {
  const [minutes, setMinutes] = React.useState<number>(25);
  const [secondsLeft, setSecondsLeft] = React.useState<number>(25 * 60);
  const [running, setRunning] = React.useState(false);

  React.useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const totalSeconds = minutes * 60;
  const elapsedPercent = totalSeconds > 0 ? ((totalSeconds - secondsLeft) / totalSeconds) * 100 : 0;

  const formatted = `${String(Math.floor(secondsLeft / 60)).padStart(2, "0")}:${String(
    secondsLeft % 60,
  ).padStart(2, "0")}`;

  const selectPreset = (m: number) => {
    setRunning(false);
    setMinutes(m);
    setSecondsLeft(m * 60);
  };

  const reset = () => {
    setRunning(false);
    setSecondsLeft(minutes * 60);
  };

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm">Focus Timer</CardTitle>
        <CardDescription className="text-xs">Calm deep-work session countdown.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-4">
        <CircularProgressRing
          value={elapsedPercent}
          size={132}
          strokeWidth={8}
          label={formatted}
          sublabel={running ? "Focusing" : "Ready"}
        />

        <div className="flex items-center gap-1.5">
          {PRESETS.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => selectPreset(p)}
              className={`cursor-pointer rounded-lg border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                minutes === p
                  ? "border-primary/40 bg-primary/15 text-primary"
                  : "border-border bg-elevated/60 text-muted-foreground hover:text-foreground"
              }`}
            >
              {p}m
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button size="sm" onClick={() => setRunning((r) => !r)}>
            {running ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {running ? "Pause" : "Start"}
          </Button>
          <Button size="icon-sm" variant="outline" onClick={reset} aria-label="Reset timer">
            <RotateCcw className="h-3.5 w-3.5" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
