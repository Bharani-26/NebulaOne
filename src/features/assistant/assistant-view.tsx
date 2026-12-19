"use client";

import { RefreshCw, Sparkles, Lightbulb } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { PageHeader } from "@/components/shared/page-header";
import { useAIPlan, useToggleAIPlanBlock, useRegenerateAIPlan } from "@/hooks/use-nebula-data";
import { CATEGORY_META } from "@/constants";
import { cn } from "@/lib/utils";

export function AssistantView() {
  const { data: plan } = useAIPlan();
  const toggleBlock = useToggleAIPlanBlock();
  const regenerate = useRegenerateAIPlan();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Nebula AI"
        description="Intelligent daily planning preview. Ready for Gemini API & FastAPI integration."
        badge={<Badge variant="default">Mock Engine</Badge>}
        actions={
          <Button
            size="sm"
            variant="outline"
            disabled={regenerate.isPending}
            onClick={() => regenerate.mutate("Deep Work & Exam Prep")}
          >
            <RefreshCw className={cn("h-3.5 w-3.5", regenerate.isPending && "animate-spin")} />
            Rebalance Plan
          </Button>
        }
      />

      <Card className="border-primary/25 bg-gradient-to-br from-primary/10 via-card to-card">
        <CardHeader>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="default" className="gap-1">
              <Sparkles className="h-3 w-3" /> Theme: {plan?.focusTheme ?? "Ship & Submit"}
            </Badge>
            <Badge variant="outline" className="capitalize">
              Energy: {plan?.energyLevel ?? "peak"}
            </Badge>
          </div>
          <CardTitle className="pt-2">Today&apos;s Strategy</CardTitle>
          <CardDescription className="text-sm leading-relaxed text-foreground/80">
            {plan?.summary}
          </CardDescription>
        </CardHeader>
      </Card>

      <div className="grid gap-5 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Time-Blocked Schedule</CardTitle>
            <CardDescription>Check off blocks as you execute your day.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {(plan?.blocks ?? []).map((block) => {
              const category = CATEGORY_META[block.category];
              return (
                <div
                  key={block.id}
                  className="flex items-start gap-3 rounded-lg border border-border p-3.5"
                >
                  <Checkbox
                    className="mt-1"
                    checked={block.completed}
                    onCheckedChange={() =>
                      plan && toggleBlock.mutate({ planId: plan.id, blockId: block.id })
                    }
                  />
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs text-muted-foreground">
                        {block.startTime} – {block.endTime}
                      </span>
                      <span className={cn("text-xs font-medium", category.color)}>
                        {category.label}
                      </span>
                    </div>
                    <p
                      className={cn(
                        "text-sm font-medium",
                        block.completed && "text-muted-foreground line-through",
                      )}
                    >
                      {block.title}
                    </p>
                    <p className="text-xs text-muted-foreground">{block.rationale}</p>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm">
              <Lightbulb className="h-4 w-4 text-amber-500" /> Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {(plan?.recommendations ?? []).map((rec, i) => (
              <div key={i} className="rounded-lg bg-muted/60 p-3 text-xs leading-relaxed">
                {rec}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
