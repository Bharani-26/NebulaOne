"use client";

import { Target } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { PageHeader } from "@/components/shared/page-header";
import { useGoals, useUpdateGoal } from "@/hooks/use-nebula-data";
import { formatFullDate } from "@/utils/date";
import { cn } from "@/lib/utils";

const STATUS_BADGE = {
  not_started: { label: "Not Started", variant: "secondary" as const },
  on_track: { label: "On Track", variant: "success" as const },
  at_risk: { label: "At Risk", variant: "warning" as const },
  completed: { label: "Completed", variant: "default" as const },
  paused: { label: "Paused", variant: "outline" as const },
};

export function GoalsView() {
  const { data: goals = [] } = useGoals();
  const updateGoal = useUpdateGoal();

  const toggleMilestone = (goalId: string, milestoneId: string) => {
    const goal = goals.find((g) => g.id === goalId);
    if (!goal) return;
    const milestones = goal.milestones.map((m) =>
      m.id === milestoneId ? { ...m, completed: !m.completed } : m,
    );
    const completedCount = milestones.filter((m) => m.completed).length;
    const progress =
      milestones.length > 0 ? Math.round((completedCount / milestones.length) * 100) : goal.progress;
    updateGoal.mutate({ id: goal.id, patch: { milestones, progress } });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Goals"
        description="Connect long-term ambitions to measurable semester and quarterly milestones."
      />

      <div className="grid gap-5 md:grid-cols-2">
        {goals.map((goal) => {
          const badge = STATUS_BADGE[goal.status];
          return (
            <Card key={goal.id}>
              <CardHeader className="space-y-2 pb-3">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="outline" className="capitalize">
                    {goal.horizon.replace("_", " ")} • {goal.category}
                  </Badge>
                  <Badge variant={badge.variant}>{badge.label}</Badge>
                </div>
                <CardTitle className="flex items-start gap-2">
                  <Target className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{goal.title}</span>
                </CardTitle>
                <CardDescription>{goal.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Target: {formatFullDate(goal.targetDate)}</span>
                    <span className="font-mono font-semibold">{goal.progress}%</span>
                  </div>
                  <Progress value={goal.progress} />
                </div>

                <div className="space-y-2">
                  {goal.milestones.map((ms) => (
                    <label
                      key={ms.id}
                      className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-border/70 px-3 py-2 text-xs hover:bg-accent/50"
                    >
                      <Checkbox
                        checked={ms.completed}
                        onCheckedChange={() => toggleMilestone(goal.id, ms.id)}
                      />
                      <span className={cn(ms.completed && "text-muted-foreground line-through")}>
                        {ms.title}
                      </span>
                    </label>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
