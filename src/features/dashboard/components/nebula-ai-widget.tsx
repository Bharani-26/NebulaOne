"use client";

import * as React from "react";
import { Loader2, Sparkles } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  nebulaAIService,
  type NebulaAIAction,
  type NebulaAIResponse,
} from "@/services/nebula-ai.service";
import { cn } from "@/lib/utils";
import type { FocusSession, Habit, Task } from "@/types";

const ACTIONS: { id: NebulaAIAction; label: string }[] = [
  { id: "plan_day", label: "Plan my day" },
  { id: "prioritize", label: "Prioritize my tasks" },
  { id: "reschedule", label: "Reschedule unfinished tasks" },
  { id: "summarize_week", label: "Summarize my week" },
  { id: "suggest_next", label: "Suggest what to do next" },
];

interface NebulaAIWidgetProps {
  tasks: Task[];
  habits: Habit[];
  focusSessions: FocusSession[];
  completedHabitsToday: number;
  triggeredAction?: NebulaAIAction | null;
  onActionHandled?: () => void;
}

export function NebulaAIWidget({
  tasks,
  habits,
  focusSessions,
  completedHabitsToday,
  triggeredAction,
  onActionHandled,
}: NebulaAIWidgetProps) {
  const [loading, setLoading] = React.useState(false);
  const [activeAction, setActiveAction] = React.useState<NebulaAIAction | null>(null);
  const [response, setResponse] = React.useState<NebulaAIResponse | null>(null);

  const run = React.useCallback(
    async (action: NebulaAIAction) => {
      setActiveAction(action);
      setLoading(true);
      try {
        const res = await nebulaAIService.runAction(action, {
          tasks,
          habits,
          focusSessions,
          completedHabitsToday,
        });
        setResponse(res);
      } finally {
        setLoading(false);
      }
    },
    [tasks, habits, focusSessions, completedHabitsToday],
  );

  React.useEffect(() => {
    if (!triggeredAction) return;
    let cancelled = false;
    const action = triggeredAction;
    queueMicrotask(() => {
      if (cancelled) return;
      void run(action);
      onActionHandled?.();
    });
    return () => {
      cancelled = true;
    };
  }, [triggeredAction, run, onActionHandled]);

  return (
    <Card className="border-primary/30 bg-gradient-to-b from-primary/8 via-card to-card">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-2">
          <CardTitle className="flex items-center gap-2 text-sm">
            <Sparkles className="h-4 w-4 text-primary" />
            Nebula AI
          </CardTitle>
          <Badge variant="outline" className="font-mono text-[10px]">
            Mock Service
          </Badge>
        </div>
        <CardDescription className="text-xs">
          Ask Nebula AI to organize priorities — ready to swap for Gemini API.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {ACTIONS.map((a) => (
            <button
              key={a.id}
              type="button"
              disabled={loading}
              onClick={() => void run(a.id)}
              className={cn(
                "cursor-pointer rounded-full border px-3 py-1 text-[11px] font-medium transition-colors disabled:opacity-60",
                activeAction === a.id
                  ? "border-primary/50 bg-primary/15 text-primary"
                  : "border-border bg-elevated/60 text-muted-foreground hover:border-primary/35 hover:text-foreground",
              )}
            >
              {a.label}
            </button>
          ))}
        </div>

        <div className="min-h-[120px] rounded-xl border border-border bg-elevated/50 p-3.5 text-xs">
          {loading ? (
            <div className="flex h-24 items-center justify-center gap-2 text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin text-primary" />
              <span>Nebula AI is thinking...</span>
            </div>
          ) : response ? (
            <div className="space-y-2">
              <p className="font-semibold text-foreground">{response.title}</p>
              <p className="leading-relaxed text-muted-foreground">{response.summary}</p>
              <ul className="space-y-1.5 pt-1 text-foreground/90">
                {response.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="py-5 text-center text-muted-foreground">
              Choose a quick action above to generate a local planning suggestion.
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
