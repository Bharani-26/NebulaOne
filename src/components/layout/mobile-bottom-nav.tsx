"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, CalendarDays, Plus, CheckSquare, MoreHorizontal } from "lucide-react";
import { useUIStore } from "@/stores/ui-store";
import { cn } from "@/lib/utils";

export function MobileBottomNav() {
  const pathname = usePathname();
  const setQuickAddOpen = useUIStore((s) => s.setQuickAddOpen);
  const setMobileMenuOpen = useUIStore((s) => s.setMobileMenuOpen);

  const navLinkClass = (active: boolean) =>
    cn(
      "flex flex-1 flex-col items-center justify-center gap-1 py-2 text-[10px] font-medium transition-colors",
      active ? "text-primary" : "text-muted-foreground hover:text-foreground",
    );

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-40 flex h-16 items-center border-t border-border bg-sidebar/95 px-2 backdrop-blur-md lg:hidden"
    >
      <Link href="/dashboard" className={navLinkClass(pathname === "/dashboard")}>
        <Home className="h-4.5 w-4.5" />
        <span>Home</span>
      </Link>

      <Link href="/planner" className={navLinkClass(pathname.startsWith("/planner"))}>
        <CalendarDays className="h-4.5 w-4.5" />
        <span>Planner</span>
      </Link>

      <button
        type="button"
        onClick={() => setQuickAddOpen(true)}
        aria-label="Quick add"
        className="flex flex-1 cursor-pointer flex-col items-center justify-center"
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-sm transition-transform active:scale-95">
          <Plus className="h-5 w-5" />
        </span>
      </button>

      <Link href="/tasks" className={navLinkClass(pathname.startsWith("/tasks"))}>
        <CheckSquare className="h-4.5 w-4.5" />
        <span>Tasks</span>
      </Link>

      <button
        type="button"
        onClick={() => setMobileMenuOpen(true)}
        className={cn(navLinkClass(false), "cursor-pointer")}
      >
        <MoreHorizontal className="h-4.5 w-4.5" />
        <span>More</span>
      </button>
    </nav>
  );
}
