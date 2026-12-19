"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, PanelLeft, Plus, Search, Sparkles } from "lucide-react";
import { ALL_NAV_ITEMS } from "@/config/navigation";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { NotificationDropdown } from "@/components/shared/notification-dropdown";
import { ProfileDropdown } from "@/components/shared/profile-dropdown";
import { useUIStore } from "@/stores/ui-store";
import { siteConfig } from "@/config/site";

export function Topbar() {
  const pathname = usePathname();
  const setMobileOpen = useUIStore((s) => s.setMobileMenuOpen);
  const toggleSidebar = useUIStore((s) => s.toggleSidebar);
  const setCommandOpen = useUIStore((s) => s.setCommandOpen);
  const setQuickAddOpen = useUIStore((s) => s.setQuickAddOpen);

  const activeItem = ALL_NAV_ITEMS.find(
    (item) => !item.href.includes("#") && (pathname === item.href || pathname.startsWith(`${item.href}/`)),
  );

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-border bg-background/85 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <Button
          variant="ghost"
          size="icon-sm"
          className="lg:hidden"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
        >
          <Menu className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          className="hidden lg:inline-flex"
          onClick={toggleSidebar}
          aria-label="Toggle sidebar"
          title="Toggle sidebar"
        >
          <PanelLeft className="h-4 w-4" />
        </Button>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold tracking-tight">
            {activeItem?.title ?? siteConfig.name}
          </p>
          <p className="hidden truncate text-[11px] text-muted-foreground sm:block">
            {activeItem?.description ?? siteConfig.tagline}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setCommandOpen(true)}
          className="hidden h-9 w-52 justify-between rounded-xl border-border bg-card text-xs text-muted-foreground md:inline-flex"
        >
          <span className="flex items-center gap-2">
            <Search className="h-3.5 w-3.5" />
            Search or command...
          </span>
          <kbd className="rounded-md border border-border bg-elevated px-1.5 py-0.5 font-mono text-[10px]">
            ⌘K
          </kbd>
        </Button>

        <Button
          variant="ghost"
          size="icon-sm"
          onClick={() => setCommandOpen(true)}
          className="md:hidden"
          aria-label="Search"
        >
          <Search className="h-4 w-4" />
        </Button>

        <Button
          size="sm"
          onClick={() => setQuickAddOpen(true)}
          className="hidden h-9 rounded-xl sm:inline-flex"
        >
          <Plus className="h-3.5 w-3.5" />
          Quick Add
        </Button>

        <Button variant="ghost" size="icon-sm" asChild title={siteConfig.aiName}>
          <Link href="/assistant" aria-label={siteConfig.aiName}>
            <Sparkles className="h-4 w-4 text-primary" />
          </Link>
        </Button>

        <NotificationDropdown />
        <ThemeToggle />
        <div className="ml-1 hidden sm:block">
          <ProfileDropdown />
        </div>
      </div>
    </header>
  );
}
