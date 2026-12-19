"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PanelLeftClose, PanelLeftOpen, X } from "lucide-react";
import { WORKSPACE_NAV_GROUPS } from "@/config/navigation";
import { BrandLogo } from "@/components/shared/brand-logo";
import { NavIcon } from "@/components/shared/nav-icon";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useUIStore } from "@/stores/ui-store";
import { useUser } from "@/hooks/use-nebula-data";
import { cn } from "@/lib/utils";

function SidebarNavContent({
  collapsed,
  onNavigate,
}: {
  collapsed: boolean;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const { data: user } = useUser();

  return (
    <div className="flex h-full flex-col bg-sidebar">
      <div
        className={cn(
          "flex h-16 shrink-0 items-center border-b border-border px-4",
          collapsed && "justify-center px-2",
        )}
      >
        <BrandLogo collapsed={collapsed} />
      </div>

      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
        {WORKSPACE_NAV_GROUPS.map((group) => (
          <div key={group.label} className="space-y-1">
            {!collapsed && (
              <p className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                {group.label}
              </p>
            )}
            {group.items.map((item) => {
              const baseHref = item.href.split("#")[0] ?? item.href;
              const active =
                !item.href.includes("#") &&
                (pathname === baseHref || pathname.startsWith(`${baseHref}/`));

              const link = (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onNavigate}
                  className={cn(
                    "group flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] font-medium transition-colors",
                    collapsed && "justify-center px-0",
                    active
                      ? "bg-primary/15 text-primary"
                      : "text-muted-foreground hover:bg-elevated hover:text-foreground",
                  )}
                >
                  <NavIcon
                    name={item.icon}
                    className={cn("h-4 w-4 shrink-0", active && "text-primary")}
                  />
                  {!collapsed && (
                    <>
                      <span className="truncate">{item.title}</span>
                      {item.badge && (
                        <span className="ml-auto rounded-full border border-border bg-elevated px-2 py-0.5 text-[10px] font-medium text-primary">
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                </Link>
              );

              if (collapsed) {
                return (
                  <Tooltip key={item.href}>
                    <TooltipTrigger asChild>{link}</TooltipTrigger>
                    <TooltipContent side="right">{item.title}</TooltipContent>
                  </Tooltip>
                );
              }
              return link;
            })}
          </div>
        ))}
      </nav>

      <div className="border-t border-border p-3">
        <Link
          href="/settings#profile"
          onClick={onNavigate}
          className={cn(
            "flex items-center gap-2.5 rounded-xl p-2 transition-colors hover:bg-elevated",
            collapsed && "justify-center",
          )}
        >
          <Avatar className="h-8 w-8 border border-border">
            {user?.avatarUrl ? <AvatarImage src={user.avatarUrl} alt={user.fullName} /> : null}
            <AvatarFallback className="bg-elevated text-primary">
              {(user?.firstName ?? user?.fullName ?? "H").slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          {!collapsed && (
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold">{user?.fullName ?? "Hanish Reddy"}</p>
              <p className="truncate text-[11px] text-muted-foreground">
                {user?.semester ?? "Semester 6"}
                {user?.major ? ` • ${user.major}` : ""}
              </p>
            </div>
          )}
        </Link>
      </div>
    </div>
  );
}

export function Sidebar() {
  const collapsed = useUIStore((s) => s.sidebarCollapsed);
  const toggleSidebar = useUIStore((s) => s.toggleSidebar);
  const mobileOpen = useUIStore((s) => s.mobileMenuOpen);
  const setMobileOpen = useUIStore((s) => s.setMobileMenuOpen);

  return (
    <>
      <aside
        className={cn(
          "relative hidden h-screen shrink-0 border-r border-border bg-sidebar transition-all duration-200 lg:flex lg:flex-col",
          collapsed ? "w-16" : "w-64",
        )}
      >
        <SidebarNavContent collapsed={collapsed} />
        <Button
          variant="outline"
          size="icon-sm"
          onClick={toggleSidebar}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="absolute -right-3 top-20 z-20 h-6 w-6 rounded-full bg-card shadow-xs"
        >
          {collapsed ? (
            <PanelLeftOpen className="h-3 w-3" />
          ) : (
            <PanelLeftClose className="h-3 w-3" />
          )}
        </Button>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="fixed inset-y-0 left-0 z-10 flex w-72 flex-col border-r border-border bg-sidebar shadow-xl">
            <Button
              variant="ghost"
              size="icon-sm"
              className="absolute right-2 top-4"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
            >
              <X className="h-4 w-4" />
            </Button>
            <SidebarNavContent collapsed={false} onNavigate={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}
    </>
  );
}
