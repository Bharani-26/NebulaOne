"use client";

import Link from "next/link";
import { Bell, CheckCheck, Sparkles, Clock, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useNotifications, useMarkNotificationRead } from "@/hooks/use-nebula-data";
import { formatRelativeTime } from "@/utils/date";

function notifIcon(type: string) {
  if (type === "ai_insight") return <Sparkles className="h-3.5 w-3.5 text-primary" />;
  if (type === "deadline") return <Clock className="h-3.5 w-3.5 text-danger" />;
  if (type === "streak") return <Flame className="h-3.5 w-3.5 text-warning" />;
  return <Bell className="h-3.5 w-3.5 text-muted-foreground" />;
}

export function NotificationDropdown() {
  const { data: notifications = [] } = useNotifications();
  const markRead = useMarkNotificationRead();
  const unread = notifications.filter((n) => !n.read);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon-sm" className="relative" aria-label="Notifications">
          <Bell className="h-4 w-4" />
          {unread.length > 0 && (
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-danger" />
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80">
        <div className="flex items-center justify-between px-3 py-1.5">
          <DropdownMenuLabel className="p-0">Notifications</DropdownMenuLabel>
          {unread.length > 0 && (
            <button
              type="button"
              onClick={() => unread.forEach((n) => markRead.mutate({ id: n.id, read: true }))}
              className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-medium text-primary hover:underline"
            >
              <CheckCheck className="h-3 w-3" /> Mark all
            </button>
          )}
        </div>
        <DropdownMenuSeparator />
        {notifications.length === 0 ? (
          <p className="py-6 text-center text-xs text-muted-foreground">All caught up.</p>
        ) : (
          notifications.slice(0, 4).map((ntf) => (
            <DropdownMenuItem
              key={ntf.id}
              onClick={() => {
                if (!ntf.read) markRead.mutate({ id: ntf.id, read: true });
              }}
              className="flex-col items-start gap-1 py-2.5"
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 font-semibold">
                  {notifIcon(ntf.type)}
                  {ntf.title}
                </span>
                {!ntf.read && <span className="h-1.5 w-1.5 rounded-full bg-primary" />}
              </div>
              <p className="line-clamp-2 text-[11px] font-normal text-muted-foreground">
                {ntf.message}
              </p>
              <span className="text-[10px] font-normal text-muted-foreground">
                {formatRelativeTime(ntf.createdAt)}
              </span>
            </DropdownMenuItem>
          ))
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild className="justify-center text-primary">
          <Link href="/notifications">View all notifications</Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
