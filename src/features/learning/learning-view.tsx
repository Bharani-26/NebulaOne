"use client";

import { Plus } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { PageHeader } from "@/components/shared/page-header";
import { useLearningResources, useUpdateLearningResource } from "@/hooks/use-nebula-data";

export function LearningView() {
  const { data: resources = [] } = useLearningResources();
  const updateResource = useUpdateLearningResource();

  const incrementUnit = (id: string) => {
    const res = resources.find((r) => r.id === id);
    if (!res || res.completedUnits >= res.totalUnits) return;
    const completedUnits = res.completedUnits + 1;
    const progress = Math.round((completedUnits / res.totalUnits) * 100);
    updateResource.mutate({
      id,
      patch: {
        completedUnits,
        progress,
        status: completedUnits === res.totalUnits ? "completed" : "in_progress",
      },
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Learning"
        description="Courses, research papers, books, and video playlists in one study queue."
      />

      <div className="grid gap-5 md:grid-cols-2">
        {resources.map((res) => (
          <Card key={res.id}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between gap-2">
                <Badge variant="outline" className="capitalize">
                  {res.type} • {res.topic}
                </Badge>
                <Badge variant={res.status === "completed" ? "success" : "default"} className="capitalize">
                  {res.status.replace("_", " ")}
                </Badge>
              </div>
              <CardTitle className="pt-1">{res.title}</CardTitle>
              <CardDescription>
                {res.provider} • ~{res.estimatedHours}h
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">
                    {res.completedUnits}/{res.totalUnits} {res.unitLabel}
                  </span>
                  <span className="font-mono font-semibold">{res.progress}%</span>
                </div>
                <Progress value={res.progress} />
              </div>

              <div className="flex items-center justify-between gap-2 pt-1">
                <div className="flex flex-wrap gap-1">
                  {res.tags.map((tag) => (
                    <span key={tag} className="rounded bg-muted px-1.5 py-0.5 text-[10px]">
                      #{tag}
                    </span>
                  ))}
                </div>
                {res.status !== "completed" && (
                  <Button size="sm" variant="secondary" onClick={() => incrementUnit(res.id)}>
                    <Plus className="h-3.5 w-3.5" /> Log 1
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
