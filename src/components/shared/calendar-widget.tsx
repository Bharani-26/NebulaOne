"use client";

import Link from "next/link";
import { addDays, format } from "date-fns";
import { CalendarDays, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useHydrated } from "@/hooks/use-hydrated";
import { cn } from "@/lib/utils";
import type { Event } from "@/types";

export function CalendarWidget({ events }: { events: Event[] }) {
  const hydrated = useHydrated();
  const weekDays = hydrated
    ? Array.from({ length: 7 }, (_, i) => {
        const d = addDays(new Date(), i);
        return {
          key: format(d, "yyyy-MM-dd"),
          dow: format(d, "EEE"),
          day: format(d, "d"),
          isToday: i === 0,
        };
      })
    : [];

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
        <CardTitle className="flex items-center gap-2 text-sm">
          <CalendarDays className="h-4 w-4 text-primary" />
          This Week
        </CardTitle>
        <Button variant="ghost" size="sm" asChild className="h-7 text-xs">
          <Link href="/planner">
            Open <ArrowRight className="h-3 w-3" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-7 gap-1.5">
          {weekDays.map((d) => (
            <div
              key={d.key}
              className={cn(
                "flex flex-col items-center rounded-xl border py-2 text-center",
                d.isToday
                  ? "border-primary/40 bg-primary/15 text-primary"
                  : "border-border bg-elevated/40 text-muted-foreground",
              )}
            >
              <span className="text-[10px] uppercase">{d.dow}</span>
              <span className="mt-0.5 font-mono text-xs font-semibold text-foreground">{d.day}</span>
            </div>
          ))}
        </div>

        <div className="space-y-2">
          {events.slice(0, 3).map((ev) => (
            <div
              key={ev.id}
              className="flex items-center gap-2.5 rounded-xl border border-border bg-elevated/40 px-3 py-2 text-xs"
            >
              <span
                className="h-6 w-1 shrink-0 rounded-full"
                style={{ backgroundColor: ev.color ?? "#A78BFA" }}
              />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{ev.title}</p>
                <p className="truncate text-[11px] text-muted-foreground">
                  {ev.location ?? ev.category}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
