"use client";

import { ExternalLink, Star } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { PageHeader } from "@/components/shared/page-header";
import { useProjects, useUpdateProject } from "@/hooks/use-nebula-data";
import { cn } from "@/lib/utils";

const STATUS_BADGE = {
  planning: "secondary" as const,
  active: "default" as const,
  paused: "warning" as const,
  completed: "success" as const,
};

export function ProjectsView() {
  const { data: projects = [] } = useProjects();
  const updateProject = useUpdateProject();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Projects"
        description="Track technical builds, AI/ML experiments, milestones, and repositories."
      />

      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((project) => (
          <Card key={project.id} className="flex flex-col">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Badge variant={STATUS_BADGE[project.status]} className="capitalize">
                      {project.status}
                    </Badge>
                    <Badge variant="outline" className="uppercase">
                      {project.category.replace("_", "/")}
                    </Badge>
                  </div>
                  <CardTitle className="pt-1">{project.name}</CardTitle>
                  <CardDescription>{project.tagline}</CardDescription>
                </div>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Star project"
                  onClick={() =>
                    updateProject.mutate({
                      id: project.id,
                      patch: { starred: !project.starred },
                    })
                  }
                >
                  <Star
                    className={cn(
                      "h-4 w-4",
                      project.starred ? "fill-amber-400 text-amber-400" : "text-muted-foreground",
                    )}
                  />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="flex flex-1 flex-col justify-between space-y-4">
              <p className="text-xs leading-relaxed text-muted-foreground">{project.description}</p>

              <div className="space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-muted px-2 py-0.5 font-mono text-[10px] text-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">
                      Milestones: {project.milestonesCompleted}/{project.milestonesTotal}
                    </span>
                    <span className="font-mono font-semibold">{project.progress}%</span>
                  </div>
                  <Progress value={project.progress} />
                </div>

                {project.repoUrl && (
                  <Button variant="outline" size="sm" asChild className="w-full">
                    <a href={project.repoUrl} target="_blank" rel="noreferrer">
                      <ExternalLink className="h-3.5 w-3.5" /> View Repository
                    </a>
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
