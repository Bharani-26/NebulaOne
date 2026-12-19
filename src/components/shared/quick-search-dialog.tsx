"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Search, ArrowRight, Plus, Moon, Sun, Sparkles } from "lucide-react";
import { useTheme } from "next-themes";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ALL_NAV_ITEMS } from "@/config/navigation";
import { NavIcon } from "./nav-icon";
import { useUIStore } from "@/stores/ui-store";
import { siteConfig } from "@/config/site";

export function QuickSearchDialog() {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const open = useUIStore((s) => s.commandOpen);
  const setOpen = useUIStore((s) => s.setCommandOpen);
  const setQuickAddOpen = useUIStore((s) => s.setQuickAddOpen);
  const [query, setQuery] = React.useState("");

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(!open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, setOpen]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ALL_NAV_ITEMS;
    return ALL_NAV_ITEMS.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        (item.description ?? "").toLowerCase().includes(q),
    );
  }, [query]);

  const navigate = (href: string) => {
    setOpen(false);
    setQuery("");
    router.push(href);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-lg gap-0 overflow-hidden rounded-2xl p-0">
        <DialogHeader className="sr-only">
          <DialogTitle>Command Palette</DialogTitle>
          <DialogDescription>Run actions or jump to any NebulaOne module.</DialogDescription>
        </DialogHeader>
        <div className="flex items-center border-b border-border px-4 py-3">
          <Search className="mr-2.5 h-4 w-4 shrink-0 text-muted-foreground" />
          <Input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search modules or run a command..."
            className="h-8 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
          />
          <kbd className="rounded-md border border-border bg-elevated px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
            ESC
          </kbd>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {!query.trim() && (
            <div className="mb-2">
              <p className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                Quick Actions
              </p>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  setQuickAddOpen(true);
                }}
                className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium hover:bg-accent"
              >
                <Plus className="h-4 w-4 text-primary" />
                <span>Quick Add Task or Note</span>
              </button>
              <button
                type="button"
                onClick={() => navigate("/assistant")}
                className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium hover:bg-accent"
              >
                <Sparkles className="h-4 w-4 text-primary" />
                <span>Open {siteConfig.aiName}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setTheme(resolvedTheme === "dark" ? "light" : "dark");
                  setOpen(false);
                }}
                className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium hover:bg-accent"
              >
                {resolvedTheme === "dark" ? (
                  <Sun className="h-4 w-4 text-warning" />
                ) : (
                  <Moon className="h-4 w-4 text-secondary" />
                )}
                <span>Toggle {resolvedTheme === "dark" ? "Light" : "Dark"} Theme</span>
              </button>
            </div>
          )}

          <p className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Navigation
          </p>
          {filtered.length === 0 ? (
            <p className="py-6 text-center text-xs text-muted-foreground">No matching modules.</p>
          ) : (
            filtered.map((item) => (
              <button
                key={item.href}
                type="button"
                onClick={() => navigate(item.href)}
                className="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition-colors hover:bg-accent"
              >
                <span className="flex items-center gap-2.5">
                  <NavIcon name={item.icon} className="h-4 w-4 text-muted-foreground" />
                  <span>
                    <span className="block text-xs font-medium leading-tight">{item.title}</span>
                    {item.description && (
                      <span className="block text-[11px] text-muted-foreground">
                        {item.description}
                      </span>
                    )}
                  </span>
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
              </button>
            ))
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
