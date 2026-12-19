"use client";

import * as React from "react";
import { CheckSquare, FileText } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useUIStore } from "@/stores/ui-store";
import { useCreateNote, useCreateTask, useUser } from "@/hooks/use-nebula-data";
import { CATEGORY_META, PRIORITY_META } from "@/constants";
import type { PriorityLevel, TaskCategory } from "@/types";

export function QuickAddModal() {
  const open = useUIStore((s) => s.quickAddOpen);
  const setOpen = useUIStore((s) => s.setQuickAddOpen);
  const { data: user } = useUser();
  const createTask = useCreateTask();
  const createNote = useCreateNote();

  const [taskTitle, setTaskTitle] = React.useState("");
  const [category, setCategory] = React.useState<TaskCategory>("project");
  const [priority, setPriority] = React.useState<PriorityLevel>("medium");

  const [noteTitle, setNoteTitle] = React.useState("");
  const [noteContent, setNoteContent] = React.useState("");

  const handleTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim()) return;
    createTask.mutate(
      {
        userId: user?.id ?? "usr_hanish_01",
        title: taskTitle.trim(),
        status: "todo",
        category,
        priority,
        dueDate: new Date().toISOString(),
        estimatedMinutes: 45,
        tags: [],
        subtasks: [],
      },
      {
        onSuccess: () => {
          setTaskTitle("");
          setOpen(false);
        },
      },
    );
  };

  const handleNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle.trim()) return;
    createNote.mutate(
      {
        userId: user?.id ?? "usr_hanish_01",
        title: noteTitle.trim(),
        content: noteContent.trim(),
        excerpt: noteContent.trim().slice(0, 120) || "Quick capture",
        folder: "Inbox",
        tags: [],
        pinned: false,
        starred: false,
      },
      {
        onSuccess: () => {
          setNoteTitle("");
          setNoteContent("");
          setOpen(false);
        },
      },
    );
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-md rounded-2xl">
        <DialogHeader>
          <DialogTitle>Quick Add</DialogTitle>
          <DialogDescription>Capture a task or note without leaving your flow.</DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="task">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="task" className="gap-1.5">
              <CheckSquare className="h-3.5 w-3.5" /> Task
            </TabsTrigger>
            <TabsTrigger value="note" className="gap-1.5">
              <FileText className="h-3.5 w-3.5" /> Note
            </TabsTrigger>
          </TabsList>

          <TabsContent value="task">
            <form onSubmit={handleTask} className="space-y-3">
              <div className="space-y-1.5">
                <Label htmlFor="qa-task-title">Task</Label>
                <Input
                  id="qa-task-title"
                  autoFocus
                  value={taskTitle}
                  onChange={(e) => setTaskTitle(e.target.value)}
                  placeholder="What needs to get done?"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="qa-category">Category</Label>
                  <select
                    id="qa-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as TaskCategory)}
                    className="flex h-9 w-full rounded-lg border border-input bg-background px-3 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {Object.entries(CATEGORY_META).map(([k, v]) => (
                      <option key={k} value={k}>
                        {v.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="qa-priority">Priority</Label>
                  <select
                    id="qa-priority"
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as PriorityLevel)}
                    className="flex h-9 w-full rounded-lg border border-input bg-background px-3 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {Object.entries(PRIORITY_META).map(([k, v]) => (
                      <option key={k} value={k}>
                        {v.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="outline" size="sm" onClick={() => setOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" size="sm">
                  Add Task
                </Button>
              </div>
            </form>
          </TabsContent>

          <TabsContent value="note">
            <form onSubmit={handleNote} className="space-y-3">
              <div className="space-y-1.5">
                <Label htmlFor="qa-note-title">Title</Label>
                <Input
                  id="qa-note-title"
                  value={noteTitle}
                  onChange={(e) => setNoteTitle(e.target.value)}
                  placeholder="Note title..."
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="qa-note-body">Content</Label>
                <Textarea
                  id="qa-note-body"
                  value={noteContent}
                  onChange={(e) => setNoteContent(e.target.value)}
                  placeholder="Jot down your thoughts..."
                  className="min-h-[100px]"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="outline" size="sm" onClick={() => setOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" size="sm">
                  Save Note
                </Button>
              </div>
            </form>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
