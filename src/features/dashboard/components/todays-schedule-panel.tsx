"use client";

import * as React from "react";
import { addDays, format, isSameDay, parseISO, startOfWeek } from "date-fns";
import { CalendarDays, MapPin, Pencil, Plus, Trash2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useHydrated } from "@/hooks/use-hydrated";
import { cn } from "@/lib/utils";
import type { Event, EventCategory } from "@/types";

const EVENT_COLORS: Record<EventCategory, string> = {
  lecture: "#A78BFA",
  lab: "#93C5FD",
  exam: "#FDA4AF",
  meeting: "#FCD34D",
  interview: "#86EFAC",
  focus: "#D8B4FE",
  personal: "#F9A8D4",
  deadline: "#FDBA74",
};

interface TodaysSchedulePanelProps {
  events: Event[];
  userId: string;
  onCreate: (input: Omit<Event, "id" | "createdAt" | "updatedAt">) => void;
  onUpdate: (id: string, patch: Partial<Event>) => void;
  onDelete: (id: string) => void;
}

export function TodaysSchedulePanel({
  events,
  userId,
  onCreate,
  onUpdate,
  onDelete,
}: TodaysSchedulePanelProps) {
  const hydrated = useHydrated();
  const [selectedOffset, setSelectedOffset] = React.useState(0);
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<Event | null>(null);
  const [title, setTitle] = React.useState("");
  const [category, setCategory] = React.useState<EventCategory>("focus");
  const [startTime, setStartTime] = React.useState("10:00");
  const [endTime, setEndTime] = React.useState("11:00");
  const [location, setLocation] = React.useState("");

  const today = React.useMemo(() => new Date(), []);
  const weekStart = React.useMemo(() => startOfWeek(today, { weekStartsOn: 1 }), [today]);
  const weekDays = hydrated
    ? Array.from({ length: 7 }, (_, i) => {
        const d = addDays(weekStart, i);
        return {
          date: d,
          offset: i,
          dow: format(d, "EEE"),
          day: format(d, "d"),
          isToday: isSameDay(d, today),
        };
      })
    : [];

  const todayIdx = weekDays.findIndex((d) => d.isToday);
  const activeDate =
    hydrated && weekDays[selectedOffset === 0 && todayIdx >= 0 ? todayIdx : selectedOffset]
      ? weekDays[selectedOffset === 0 && todayIdx >= 0 ? todayIdx : selectedOffset]!.date
      : today;

  const dayEvents = events
    .filter((ev) => {
      try {
        return isSameDay(parseISO(ev.start), activeDate);
      } catch {
        return false;
      }
    })
    .sort((a, b) => a.start.localeCompare(b.start));

  const isViewingToday = hydrated && isSameDay(activeDate, today);
  const currentTimeLabel = hydrated ? format(new Date(), "h:mm a") : "";

  const openCreate = () => {
    setEditing(null);
    setTitle("");
    setCategory("focus");
    setStartTime("14:00");
    setEndTime("15:00");
    setLocation("");
    setDialogOpen(true);
  };

  const openEdit = (ev: Event) => {
    setEditing(ev);
    setTitle(ev.title);
    setCategory(ev.category);
    try {
      setStartTime(format(parseISO(ev.start), "HH:mm"));
      setEndTime(format(parseISO(ev.end), "HH:mm"));
    } catch {
      setStartTime("10:00");
      setEndTime("11:00");
    }
    setLocation(ev.location ?? "");
    setDialogOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const [sh = "10", sm = "00"] = startTime.split(":");
    const [eh = "11", em = "00"] = endTime.split(":");
    const start = new Date(activeDate);
    start.setHours(Number(sh), Number(sm), 0, 0);
    const end = new Date(activeDate);
    end.setHours(Number(eh), Number(em), 0, 0);

    if (editing) {
      onUpdate(editing.id, {
        title: title.trim(),
        category,
        start: start.toISOString(),
        end: end.toISOString(),
        location: location.trim() || undefined,
        color: EVENT_COLORS[category],
      });
    } else {
      onCreate({
        userId,
        title: title.trim(),
        category,
        start: start.toISOString(),
        end: end.toISOString(),
        allDay: false,
        location: location.trim() || undefined,
        color: EVENT_COLORS[category],
      });
    }
    setDialogOpen(false);
  };

  return (
    <Card>
      <CardHeader className="space-y-4 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <CardTitle className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4 text-primary" />
              Today&apos;s Schedule
            </CardTitle>
            <CardDescription className="text-xs">
              {hydrated ? format(activeDate, "EEEE, MMM d") : "Schedule"}
            </CardDescription>
          </div>
          <Button size="sm" variant="outline" className="h-8 rounded-xl" onClick={openCreate}>
            <Plus className="h-3.5 w-3.5" /> Add event
          </Button>
        </div>

        {/* Weekly date selector */}
        <div className="grid grid-cols-7 gap-1.5">
          {weekDays.map((d) => {
            const active = isSameDay(d.date, activeDate);
            return (
              <button
                key={d.offset}
                type="button"
                onClick={() => setSelectedOffset(d.offset)}
                className={cn(
                  "flex cursor-pointer flex-col items-center rounded-xl border py-2 transition-colors",
                  active
                    ? "border-primary/50 bg-primary/15 text-primary"
                    : d.isToday
                      ? "border-secondary/40 bg-elevated text-foreground"
                      : "border-border bg-elevated/35 text-muted-foreground hover:text-foreground",
                )}
              >
                <span className="text-[10px] uppercase">{d.dow}</span>
                <span className="mt-0.5 font-mono text-xs font-semibold">{d.day}</span>
              </button>
            );
          })}
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        {isViewingToday && (
          <div className="flex items-center gap-2 text-[11px] font-mono text-primary">
            <span className="h-2 w-2 rounded-full bg-primary" />
            <span className="h-px flex-1 bg-primary/40" />
            <span>Now · {currentTimeLabel}</span>
          </div>
        )}

        {dayEvents.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border py-8 text-center text-xs text-muted-foreground">
            No events scheduled for this day.
          </div>
        ) : (
          <div className="space-y-2.5">
            {dayEvents.map((ev) => {
              let range = "";
              try {
                range = `${format(parseISO(ev.start), "HH:mm")} – ${format(parseISO(ev.end), "HH:mm")}`;
              } catch {
                range = "";
              }
              return (
                <div
                  key={ev.id}
                  className="group flex items-start gap-3 rounded-xl border border-border bg-elevated/35 p-3 transition-colors hover:border-primary/35"
                >
                  <span
                    className="mt-0.5 h-10 w-1 shrink-0 rounded-full"
                    style={{ backgroundColor: ev.color ?? EVENT_COLORS[ev.category] }}
                  />
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="truncate text-sm font-medium">{ev.title}</p>
                      <Badge variant="outline" className="capitalize">
                        {ev.category}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-[11px] text-muted-foreground">
                      <span className="font-mono">{range}</span>
                      {ev.location && (
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3 w-3" /> {ev.location}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-1 opacity-75 transition-opacity group-hover:opacity-100">
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => openEdit(ev)}
                      aria-label={`Edit ${ev.title}`}
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => onDelete(ev.id)}
                      aria-label={`Delete ${ev.title}`}
                      className="hover:text-danger"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md rounded-2xl">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit event" : "Add event"}</DialogTitle>
            <DialogDescription>
              {hydrated ? format(activeDate, "EEEE, MMMM d") : "Selected date"}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="space-y-1.5">
              <Label htmlFor="ev-title">Title</Label>
              <Input
                id="ev-title"
                autoFocus
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Deep Learning Study Block"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="ev-start">Start</Label>
                <Input
                  id="ev-start"
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="ev-end">End</Label>
                <Input
                  id="ev-end"
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="ev-cat">Category</Label>
                <select
                  id="ev-cat"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as EventCategory)}
                  className="flex h-9 w-full rounded-lg border border-input bg-background px-3 text-xs capitalize focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {Object.keys(EVENT_COLORS).map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="ev-loc">Location</Label>
                <Input
                  id="ev-loc"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Room or link"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" size="sm" onClick={() => setDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" size="sm">
                {editing ? "Save changes" : "Add event"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
