"use client";

import dynamic from "next/dynamic";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import listPlugin from "@fullcalendar/list";
import interactionPlugin from "@fullcalendar/interaction";
import { CalendarDays, MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { PageHeader } from "@/components/shared/page-header";
import { useEvents } from "@/hooks/use-nebula-data";
import { formatShortDate } from "@/utils/date";

const FullCalendar = dynamic(() => import("@fullcalendar/react"), {
  ssr: false,
  loading: () => <Skeleton className="h-[540px] w-full rounded-xl" />,
});

export function PlannerView() {
  const { data: events = [] } = useEvents();

  const calendarEvents = events.map((ev) => ({
    id: ev.id,
    title: ev.title,
    start: ev.start,
    end: ev.end,
    allDay: ev.allDay,
    backgroundColor: ev.color ?? "#6366f1",
    borderColor: ev.color ?? "#6366f1",
  }));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Planner"
        description="Unified calendar for lectures, labs, interviews, deadlines, and deep-work blocks."
        badge={<Badge variant="secondary">FullCalendar</Badge>}
      />

      <div className="grid gap-5 lg:grid-cols-4">
        <Card className="lg:col-span-3">
          <CardContent className="p-4 nebula-calendar">
            <FullCalendar
              plugins={[dayGridPlugin, timeGridPlugin, listPlugin, interactionPlugin]}
              initialView="dayGridMonth"
              headerToolbar={{
                left: "prev,next today",
                center: "title",
                right: "dayGridMonth,timeGridWeek,listWeek",
              }}
              events={calendarEvents}
              height={560}
              nowIndicator
              editable={false}
              selectable
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-sm">
              <CalendarDays className="h-4 w-4 text-primary" /> Upcoming Events
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {events.map((ev) => (
              <div key={ev.id} className="space-y-1 rounded-lg border border-border p-3 text-xs">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-semibold leading-snug">{ev.title}</p>
                  <span
                    className="mt-1 h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: ev.color ?? "#6366f1" }}
                  />
                </div>
                <p className="capitalize text-muted-foreground">
                  {ev.category} • {formatShortDate(ev.start)}
                </p>
                {ev.location && (
                  <p className="flex items-center gap-1 text-[11px] text-muted-foreground">
                    <MapPin className="h-3 w-3" /> {ev.location}
                  </p>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
