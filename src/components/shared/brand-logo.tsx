import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * Minimalist NebulaOne logo: four-point star surrounded by a tilted orbital ring.
 */
export function NebulaMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={cn("h-5 w-5", className)} aria-hidden="true">
      <ellipse
        cx="16"
        cy="16"
        rx="12.5"
        ry="5"
        stroke="currentColor"
        strokeOpacity="0.65"
        strokeWidth="1.6"
        transform="rotate(-24 16 16)"
      />
      <path
        d="M16 5.5 L18.2 13.8 L26.5 16 L18.2 18.2 L16 26.5 L13.8 18.2 L5.5 16 L13.8 13.8 Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function BrandLogo({
  collapsed = false,
  className,
}: {
  collapsed?: boolean;
  className?: string;
}) {
  return (
    <Link href="/dashboard" className={cn("flex items-center gap-2.5", className)}>
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-border bg-elevated text-primary shadow-xs">
        <NebulaMark className="h-5 w-5" />
      </div>
      {!collapsed && (
        <div className="flex flex-col leading-none">
          <span className="text-sm font-semibold tracking-tight">{siteConfig.name}</span>
          <span className="mt-0.5 text-[10px] text-muted-foreground">{siteConfig.tagline}</span>
        </div>
      )}
    </Link>
  );
}
