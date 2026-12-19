"use client";

import Link from "next/link";
import { Bell, CheckCheck, Sparkles, Flame, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";
import { useNotifications, useMarkNotificationRead } from "@/hooks/use-nebula-data";
import { formatRelativeTime } from "@/utils/date";
import { cn } from "@/lib/utils";

function typeIcon(type: string) {
  switch (type) {
    case "ai_insight":
      return <Sparkles className="h-4 w-4 text-primary" />;
    case "streak":
      return <Flame className="h-4 w-4 text-amber-500" />;
    case "deadline":
      return <Clock className="h-4 w-4 text-rose-500" />;
    default:
      return <Bell className="h-4 w-4 text-muted-foreground" />;
  }
}

export function NotificationsView() {
  const { data: notifications = [] } = useNotifications();
  const markRead = useMarkNotificationRead();

  const unread = notifications.filter((n) => !n.read);

  const markAllRead = () => {
    unread.forEach((n) => markRead.mutate({ id: n.id, read: true }));
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Notifications"
        description="Reminders, assignment deadlines, streaks, and AI insights."
        badge={unread.length > 0 ? <Badge variant="default">{unread.length} unread</Badge> : undefined}
        actions={
          unread.length > 0 ? (
            <Button size="sm" variant="outline" onClick={markAllRead}>
              <CheckCheck className="h-4 w-4" /> Mark all read
            </Button>
          ) : undefined
        }
      />

      <div className="space-y-3">
        {notifications.map((ntf) => (
          <Card
            key={ntf.id}
            className={cn(!ntf.read && "border-primary/30 bg-primary/5")}
          >
            <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-background border border-border">
                  {typeIcon(ntf.type)}
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold">{ntf.title}</p>
                    {!ntf.read && <span className="h-2 w-2 rounded-full bg-primary" />}
                  </div>
                  <p className="text-xs text-muted-foreground">{ntf.message}</p>
                  <p className="text-[11px] text-muted-foreground">
                    {formatRelativeTime(ntf.createdAt)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {ntf.actionHref && (
                  <Button size="sm" variant="outline" asChild>
                    <Link href={ntf.actionHref}>{ntf.actionLabel ?? "Open"}</Link>
                  </Button>
                )}
                {!ntf.read && (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => markRead.mutate({ id: ntf.id, read: true })}
                  >
                    Mark read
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
