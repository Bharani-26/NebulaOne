"use client";

import { differenceInCalendarDays, parseISO } from "date-fns";
import { AlertCircle, CalendarClock } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatShortDate } from "@/utils/date";
import { cn } from "@/lib/utils";
import type { Academic, Event, Goal, Internship, Project } from "@/types";

interface DeadlineItem {
  id: string;
  title: string;
  kind: "Assignment" | "Exam" | "Internship" | "Project" | "Goal";
  dueDate: string;
}

interface UpcomingDeadlinesPanelProps {
  academics: Academic[];
  internships: Internship[];
  projects: Project[];
  goals: Goal[];
  events: Event[];
}

export function UpcomingDeadlinesPanel({
  academics,
  internships,
  projects,
  goals,
  events,
}: UpcomingDeadlinesPanelProps) {
  const items: DeadlineItem[] = [];

  academics.forEach((course) => {
    course.assignments
      .filter((a) => a.status === "pending")
      .forEach((a) =>
        items.push({
          id: `asg_${a.id}`,
          title: `${a.title} (${course.courseCode})`,
          kind: "Assignment",
          dueDate: a.dueDate,
        }),
      );
  });

  events
    .filter((e) => e.category === "exam")
    .forEach((e) =>
      items.push({ id: `ex_${e.id}`, title: e.title, kind: "Exam", dueDate: e.start }),
    );

  internships
    .filter((i) => i.nextStepDate && i.stage !== "rejected" && i.stage !== "offer")
    .forEach((i) =>
      items.push({
        id: `int_${i.id}`,
        title: `${i.company}: ${i.nextStepNote ?? "Next round"}`,
        kind: "Internship",
        dueDate: i.nextStepDate!,
      }),
    );

  projects
    .filter((p) => p.status === "active" && p.targetDate)
    .forEach((p) =>
      items.push({
        id: `prj_${p.id}`,
        title: `${p.name} milestone`,
        kind: "Project",
        dueDate: p.targetDate!,
      }),
    );

  goals
    .filter((g) => g.status !== "completed")
    .slice(0, 1)
    .forEach((g) =>
      items.push({ id: `gol_${g.id}`, title: g.title, kind: "Goal", dueDate: g.targetDate }),
    );

  const sorted = items.sort((a, b) => a.dueDate.localeCompare(b.dueDate)).slice(0, 6);

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-sm">
          <CalendarClock className="h-4 w-4 text-primary" />
          Upcoming Deadlines
        </CardTitle>
        <CardDescription className="text-xs">
          Assignments, exams, internships & project milestones.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-2.5">
        {sorted.map((item) => {
          let daysLeft = 99;
          try {
            daysLeft = differenceInCalendarDays(parseISO(item.dueDate), new Date());
          } catch {
            daysLeft = 99;
          }
          const urgent = daysLeft <= 1;
          const soon = daysLeft > 1 && daysLeft <= 4;

          return (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-border bg-elevated/35 px-3 py-2.5"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span
                  className={cn(
                    "h-2 w-2 shrink-0 rounded-full",
                    urgent ? "bg-danger" : soon ? "bg-warning" : "bg-secondary",
                  )}
                />
                <div className="min-w-0">
                  <p className="truncate text-xs font-medium">{item.title}</p>
                  <p className="text-[10px] text-muted-foreground">{item.kind}</p>
                </div>
              </div>

              <span
                className={cn(
                  "inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[10px]",
                  urgent
                    ? "border-danger/30 bg-danger/10 text-danger"
                    : soon
                      ? "border-warning/30 bg-warning/10 text-warning"
                      : "border-border bg-card text-muted-foreground",
                )}
              >
                {urgent && <AlertCircle className="h-2.5 w-2.5" />}
                {formatShortDate(item.dueDate)}
              </span>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
