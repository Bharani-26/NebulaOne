"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Plus, Trash2, Search } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/shared/empty-state";
import {
  useTasks,
  useCreateTask,
  useUpdateTask,
  useDeleteTask,
  useUser,
} from "@/hooks/use-nebula-data";
import { CATEGORY_META, PRIORITY_META } from "@/constants";
import { formatMinutes, formatShortDate } from "@/utils/date";
import { cn } from "@/lib/utils";
import type { PriorityLevel, TaskCategory } from "@/types";

const createTaskSchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters"),
  description: z.string().optional(),
  category: z.enum(["academic", "internship", "project", "learning", "personal", "health", "career"]),
  priority: z.enum(["low", "medium", "high", "critical"]),
  estimatedMinutes: z.coerce.number().min(5).max(600).optional(),
});

type CreateTaskValues = z.infer<typeof createTaskSchema>;

export function TasksView() {
  const { data: user } = useUser();
  const { data: tasks = [] } = useTasks();
  const createTask = useCreateTask();
  const updateTask = useUpdateTask();
  const deleteTask = useDeleteTask();

  const [filter, setFilter] = React.useState<"all" | "active" | "done">("all");
  const [search, setSearch] = React.useState("");
  const [dialogOpen, setDialogOpen] = React.useState(false);

  const form = useForm<CreateTaskValues>({
    resolver: zodResolver(createTaskSchema),
    defaultValues: {
      title: "",
      description: "",
      category: "project",
      priority: "medium",
      estimatedMinutes: 45,
    },
  });

  const onSubmit = (values: CreateTaskValues) => {
    createTask.mutate(
      {
        userId: user?.id ?? "usr_hanish_01",
        title: values.title,
        description: values.description,
        status: "todo",
        priority: values.priority as PriorityLevel,
        category: values.category as TaskCategory,
        dueDate: new Date().toISOString(),
        estimatedMinutes: values.estimatedMinutes,
        tags: [],
        subtasks: [],
      },
      {
        onSuccess: () => {
          form.reset();
          setDialogOpen(false);
        },
      },
    );
  };

  const filtered = React.useMemo(() => {
    return tasks.filter((task) => {
      if (filter === "active" && task.status === "done") return false;
      if (filter === "done" && task.status !== "done") return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          task.title.toLowerCase().includes(q) ||
          task.category.toLowerCase().includes(q) ||
          task.tags.some((t) => t.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [tasks, filter, search]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Tasks"
        description="Track action items across academics, internships, projects, and life."
        actions={
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus className="h-4 w-4" /> New Task
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create Task</DialogTitle>
                <DialogDescription>Saved locally in your browser via mock repository.</DialogDescription>
              </DialogHeader>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="title">Title</Label>
                  <Input id="title" placeholder="e.g., Benchmark RAG reranker" {...form.register("title")} />
                  {form.formState.errors.title && (
                    <p className="text-xs text-destructive">{form.formState.errors.title.message}</p>
                  )}
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="description">Notes</Label>
                  <Textarea
                    id="description"
                    placeholder="Optional details..."
                    {...form.register("description")}
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="category">Category</Label>
                    <select
                      id="category"
                      {...form.register("category")}
                      className="flex h-9 w-full rounded-lg border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {Object.entries(CATEGORY_META).map(([key, meta]) => (
                        <option key={key} value={key}>
                          {meta.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="priority">Priority</Label>
                    <select
                      id="priority"
                      {...form.register("priority")}
                      className="flex h-9 w-full rounded-lg border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {Object.entries(PRIORITY_META).map(([key, meta]) => (
                        <option key={key} value={key}>
                          {meta.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="estimatedMinutes">Estimated Minutes</Label>
                  <Input
                    id="estimatedMinutes"
                    type="number"
                    {...form.register("estimatedMinutes")}
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">Create Task</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        }
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Tabs value={filter} onValueChange={(v) => setFilter(v as "all" | "active" | "done")}>
          <TabsList>
            <TabsTrigger value="all">All ({tasks.length})</TabsTrigger>
            <TabsTrigger value="active">
              Active ({tasks.filter((t) => t.status !== "done").length})
            </TabsTrigger>
            <TabsTrigger value="done">
              Done ({tasks.filter((t) => t.status === "done").length})
            </TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter tasks..."
            className="pl-9"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Search className="h-5 w-5" />}
          title="No tasks match your filter"
          description="Try clearing the search query or create a new task to get started."
        />
      ) : (
        <div className="space-y-2.5">
          {filtered.map((task) => {
            const priority = PRIORITY_META[task.priority];
            const category = CATEGORY_META[task.category];
            const isDone = task.status === "done";
            return (
              <Card key={task.id} className="transition-colors hover:border-primary/30">
                <CardContent className="flex items-start gap-3 p-4">
                  <Checkbox
                    className="mt-1"
                    checked={isDone}
                    onCheckedChange={(checked) =>
                      updateTask.mutate({
                        id: task.id,
                        patch: { status: checked ? "done" : "todo" },
                      })
                    }
                  />
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p
                        className={cn(
                          "text-sm font-medium",
                          isDone && "text-muted-foreground line-through",
                        )}
                      >
                        {task.title}
                      </p>
                      <Badge className={cn("border", priority.bg, priority.color)}>
                        {priority.label}
                      </Badge>
                    </div>
                    {task.description && (
                      <p className="text-xs text-muted-foreground">{task.description}</p>
                    )}
                    <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] text-muted-foreground">
                      <span className={category.color}>{category.label}</span>
                      <span>•</span>
                      <span>Due {formatShortDate(task.dueDate)}</span>
                      {task.estimatedMinutes && (
                        <>
                          <span>•</span>
                          <span>{formatMinutes(task.estimatedMinutes)}</span>
                        </>
                      )}
                      {task.tags.map((tag) => (
                        <span key={tag} className="rounded bg-muted px-1.5 py-0.5 text-[10px]">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => deleteTask.mutate(task.id)}
                    aria-label="Delete task"
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
