"use client";

import * as React from "react";
import Link from "next/link";
import { format } from "date-fns";
import { ArrowRight, Clock, Pencil, Plus, Trash2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CategoryTag, PriorityIndicator } from "@/components/shared/status-badge";
import { EmptyState } from "@/components/shared/empty-state";
import { CATEGORY_META, PRIORITY_META } from "@/constants";
import { cn } from "@/lib/utils";
import type { PriorityLevel, Task, TaskCategory } from "@/types";

interface TodaysTasksPanelProps {
  tasks: Task[];
  userId: string;
  onCreate: (input: Omit<Task, "id" | "createdAt" | "updatedAt">) => void;
  onUpdate: (id: string, patch: Partial<Task>) => void;
  onDelete: (id: string) => void;
}

export function TodaysTasksPanel({
  tasks,
  userId,
  onCreate,
  onUpdate,
  onDelete,
}: TodaysTasksPanelProps) {
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<Task | null>(null);
  const [title, setTitle] = React.useState("");
  const [priority, setPriority] = React.useState<PriorityLevel>("medium");
  const [category, setCategory] = React.useState<TaskCategory>("academic");
  const [dueTime, setDueTime] = React.useState("18:00");
  const [estimatedMinutes, setEstimatedMinutes] = React.useState("45");

  const completed = tasks.filter((t) => t.status === "done").length;
  const total = tasks.length;
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

  const openCreate = () => {
    setEditing(null);
    setTitle("");
    setPriority("medium");
    setCategory("academic");
    setDueTime("18:00");
    setEstimatedMinutes("45");
    setDialogOpen(true);
  };

  const openEdit = (task: Task) => {
    setEditing(task);
    setTitle(task.title);
    setPriority(task.priority);
    setCategory(task.category);
    try {
      setDueTime(task.dueDate ? format(new Date(task.dueDate), "HH:mm") : "18:00");
    } catch {
      setDueTime("18:00");
    }
    setEstimatedMinutes(String(task.estimatedMinutes ?? 45));
    setDialogOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const [hh = "18", mm = "00"] = dueTime.split(":");
    const due = new Date();
    due.setHours(Number(hh), Number(mm), 0, 0);

    if (editing) {
      onUpdate(editing.id, {
        title: title.trim(),
        priority,
        category,
        dueDate: due.toISOString(),
        estimatedMinutes: Math.max(5, Number(estimatedMinutes) || 45),
      });
    } else {
      onCreate({
        userId,
        title: title.trim(),
        status: "todo",
        priority,
        category,
        dueDate: due.toISOString(),
        estimatedMinutes: Math.max(5, Number(estimatedMinutes) || 45),
        tags: [],
        subtasks: [],
      });
    }
    setDialogOpen(false);
  };

  return (
    <Card>
      <CardHeader className="space-y-3 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <CardTitle>Today&apos;s Tasks</CardTitle>
            <CardDescription className="font-mono text-xs">
              {completed} of {total} completed · {pct}%
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" className="h-8 rounded-xl" onClick={openCreate}>
              <Plus className="h-3.5 w-3.5" /> Add task
            </Button>
            <Button size="sm" variant="ghost" className="h-8" asChild>
              <Link href="/tasks">
                View all <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
        </div>
        <Progress value={pct} />
      </CardHeader>

      <CardContent className="space-y-2.5">
        {tasks.length === 0 ? (
          <EmptyState
            icon={<Plus className="h-5 w-5" />}
            title="No tasks for today"
            description="Add your first task to start organizing your day."
            action={
              <Button size="sm" onClick={openCreate}>
                Add task
              </Button>
            }
          />
        ) : (
          tasks.slice(0, 6).map((task) => {
            const done = task.status === "done";
            let timeLabel = "";
            if (task.dueDate) {
              try {
                timeLabel = format(new Date(task.dueDate), "h:mm a");
              } catch {
                timeLabel = "";
              }
            }

            return (
              <div
                key={task.id}
                className="group flex items-start gap-3 rounded-xl border border-border bg-elevated/35 p-3.5 transition-colors hover:border-primary/35"
              >
                <Checkbox
                  className="mt-0.5"
                  checked={done}
                  aria-label={`Mark ${task.title} complete`}
                  onCheckedChange={(checked) =>
                    onUpdate(task.id, { status: checked ? "done" : "todo" })
                  }
                />
                <div className="min-w-0 flex-1 space-y-1.5">
                  <p
                    className={cn(
                      "text-sm font-medium leading-snug",
                      done && "text-muted-foreground line-through",
                    )}
                  >
                    {task.title}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
                    <PriorityIndicator priority={task.priority} />
                    <CategoryTag category={task.category} />
                    {timeLabel && (
                      <span className="inline-flex items-center gap-1 font-mono">
                        <Clock className="h-3 w-3" /> {timeLabel}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1 opacity-75 transition-opacity group-hover:opacity-100">
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => openEdit(task)}
                    aria-label={`Edit ${task.title}`}
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => onDelete(task.id)}
                    aria-label={`Delete ${task.title}`}
                    className="hover:text-danger"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            );
          })
        )}
      </CardContent>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md rounded-2xl">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit task" : "Add task"}</DialogTitle>
            <DialogDescription>Saved locally in your NebulaOne workspace.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="space-y-1.5">
              <Label htmlFor="dt-title">Title</Label>
              <Input
                id="dt-title"
                autoFocus
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Complete machine learning assignment"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="dt-priority">Priority</Label>
                <select
                  id="dt-priority"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as PriorityLevel)}
                  className="flex h-9 w-full rounded-lg border border-input bg-background px-3 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {Object.entries(PRIORITY_META).map(([k, m]) => (
                    <option key={k} value={k}>
                      {m.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="dt-category">Category</Label>
                <select
                  id="dt-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as TaskCategory)}
                  className="flex h-9 w-full rounded-lg border border-input bg-background px-3 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {Object.entries(CATEGORY_META).map(([k, m]) => (
                    <option key={k} value={k}>
                      {m.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="dt-due">Due time</Label>
                <Input
                  id="dt-due"
                  type="time"
                  value={dueTime}
                  onChange={(e) => setDueTime(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="dt-est">Est. minutes</Label>
                <Input
                  id="dt-est"
                  type="number"
                  min={5}
                  max={600}
                  value={estimatedMinutes}
                  onChange={(e) => setEstimatedMinutes(e.target.value)}
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" size="sm" onClick={() => setDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" size="sm">
                {editing ? "Save changes" : "Create task"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
