"use client";

import * as React from "react";
import { Pin, Plus, Star } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { PageHeader } from "@/components/shared/page-header";
import { useNotes, useCreateNote, useUser } from "@/hooks/use-nebula-data";
import { formatRelativeTime } from "@/utils/date";

export function NotesView() {
  const { data: user } = useUser();
  const { data: notes = [] } = useNotes();
  const createNote = useCreateNote();
  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [open, setOpen] = React.useState(false);
  const [title, setTitle] = React.useState("");
  const [folder, setFolder] = React.useState("Academics");
  const [content, setContent] = React.useState("");

  const activeNote = notes.find((n) => n.id === selectedId) ?? notes[0];

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    createNote.mutate(
      {
        userId: user?.id ?? "usr_hanish_01",
        title: title.trim(),
        folder,
        content: content.trim(),
        excerpt: content.trim().slice(0, 120) || "New note",
        tags: [],
        pinned: false,
        starred: false,
      },
      {
        onSuccess: (note) => {
          setSelectedId(note.id);
          setTitle("");
          setContent("");
          setOpen(false);
        },
      },
    );
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Notes"
        description="Structured study notes, architecture docs, and interview cheat sheets."
        actions={
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button size="sm">
                <Plus className="h-4 w-4" /> New Note
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create Note</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleCreate} className="space-y-3">
                <div className="space-y-1">
                  <Label htmlFor="note-title">Title</Label>
                  <Input
                    id="note-title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Paper summary or lecture notes"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="note-folder">Folder</Label>
                  <Input
                    id="note-folder"
                    value={folder}
                    onChange={(e) => setFolder(e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="note-content">Content</Label>
                  <Textarea
                    id="note-content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Write in markdown..."
                    className="min-h-[140px]"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-2">
                  <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">Save Note</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        }
      />

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="space-y-2.5">
          {notes.map((note) => (
            <button
              key={note.id}
              onClick={() => setSelectedId(note.id)}
              className={`w-full cursor-pointer rounded-xl border p-4 text-left transition-colors ${
                activeNote?.id === note.id
                  ? "border-primary/40 bg-primary/5"
                  : "border-border bg-card hover:bg-accent/50"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-semibold leading-snug">{note.title}</p>
                <div className="flex items-center gap-1 text-muted-foreground">
                  {note.pinned && <Pin className="h-3.5 w-3.5 text-primary" />}
                  {note.starred && <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />}
                </div>
              </div>
              <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{note.excerpt}</p>
              <div className="mt-2.5 flex items-center justify-between text-[11px] text-muted-foreground">
                <Badge variant="secondary">{note.folder}</Badge>
                <span>{formatRelativeTime(note.updatedAt)}</span>
              </div>
            </button>
          ))}
        </div>

        <Card className="lg:col-span-2">
          {activeNote ? (
            <>
              <CardHeader>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary">{activeNote.folder}</Badge>
                  {activeNote.tags.map((tag) => (
                    <Badge key={tag} variant="outline">
                      #{tag}
                    </Badge>
                  ))}
                </div>
                <CardTitle className="pt-2 text-lg">{activeNote.title}</CardTitle>
                <CardDescription>Updated {formatRelativeTime(activeNote.updatedAt)}</CardDescription>
              </CardHeader>
              <CardContent>
                <pre className="whitespace-pre-wrap rounded-lg bg-muted/50 p-4 font-sans text-sm leading-relaxed">
                  {activeNote.content}
                </pre>
              </CardContent>
            </>
          ) : (
            <CardContent className="py-12 text-center text-sm text-muted-foreground">
              Select a note to view its contents.
            </CardContent>
          )}
        </Card>
      </div>
    </div>
  );
}
