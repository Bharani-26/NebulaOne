"use client";

import { useTheme } from "next-themes";
import { Monitor, Moon, Sun } from "lucide-react";
import { useHydrated } from "@/hooks/use-hydrated";
import { cn } from "@/lib/utils";

const MODES = [
  { id: "light", label: "Light", icon: Sun },
  { id: "dark", label: "Dark", icon: Moon },
  { id: "system", label: "System", icon: Monitor },
] as const;

export function ThemeSwitcher({
  onSelect,
  className,
}: {
  onSelect?: (mode: "light" | "dark" | "system") => void;
  className?: string;
}) {
  const { theme, setTheme } = useTheme();
  const hydrated = useHydrated();

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 rounded-xl border border-border bg-elevated/60 p-1",
        className,
      )}
      role="group"
      aria-label="Theme switcher"
    >
      {MODES.map(({ id, label, icon: Icon }) => {
        const active = hydrated && theme === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => {
              setTheme(id);
              onSelect?.(id);
            }}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all",
              active
                ? "bg-card text-foreground shadow-xs"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <Icon className="h-3.5 w-3.5" />
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
}
