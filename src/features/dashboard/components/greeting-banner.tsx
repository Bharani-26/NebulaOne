"use client";

import { format } from "date-fns";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useHydrated } from "@/hooks/use-hydrated";
import { getGreeting } from "@/utils/date";

interface GreetingBannerProps {
  firstName: string;
  remainingTasks: number;
  completedTasks: number;
  onPlanMyDay: () => void;
}

function getSummary(remaining: number, completed: number, period: string): string {
  if (remaining === 0) {
    return "Every task for today is complete. Enjoy a calm evening or review tomorrow's goals.";
  }
  if (period.includes("morning")) {
    return `You have ${remaining} task${remaining === 1 ? "" : "s"} lined up today. Start with your highest-impact focus block.`;
  }
  if (period.includes("afternoon")) {
    return `${completed} completed so far and ${remaining} remaining. Protect one deep-work sprint before evening.`;
  }
  if (period.includes("evening")) {
    return `${completed} done today — wrap up the last ${remaining} priority item${remaining === 1 ? "" : "s"} and wind down calmly.`;
  }
  return `${remaining} task${remaining === 1 ? "" : "s"} left on your list. Consider deferring low-priority work to tomorrow.`;
}

export function GreetingBanner({
  firstName,
  remainingTasks,
  completedTasks,
  onPlanMyDay,
}: GreetingBannerProps) {
  const hydrated = useHydrated();
  const greeting = hydrated ? getGreeting() : "Welcome back";
  const dateLabel = hydrated ? format(new Date(), "EEEE, MMMM d, yyyy") : "Today";

  return (
    <section
      aria-label="Personalized daily greeting"
      className="relative overflow-hidden rounded-2xl border border-border bg-[#171329] text-[#F8FAFC] shadow-soft"
    >
      {/* Panoramic cosmic landscape SVG */}
      <svg
        viewBox="0 0 1200 280"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="nebSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#120E24" />
            <stop offset="48%" stopColor="#261C47" />
            <stop offset="78%" stopColor="#583E7E" />
            <stop offset="100%" stopColor="#9C78BD" />
          </linearGradient>
          <linearGradient id="nebLake" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7C5FA0" stopOpacity="0.85" />
            <stop offset="45%" stopColor="#3B2A63" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#151026" />
          </linearGradient>
          <radialGradient id="nebMoonGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E9D5FF" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#E9D5FF" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="nebCabinGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FCD34D" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#FCD34D" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Sky */}
        <rect width="1200" height="205" fill="url(#nebSky)" />

        {/* Stars */}
        <g fill="#F5F3FF" opacity="0.85">
          <circle cx="95" cy="34" r="1.4" />
          <circle cx="180" cy="68" r="1" />
          <circle cx="245" cy="28" r="1.2" />
          <circle cx="340" cy="54" r="1" />
          <circle cx="430" cy="26" r="1.5" />
          <circle cx="520" cy="62" r="1.1" />
          <circle cx="620" cy="30" r="1.3" />
          <circle cx="715" cy="58" r="1" />
          <circle cx="805" cy="24" r="1.4" />
          <circle cx="890" cy="72" r="1.1" />
          <circle cx="980" cy="40" r="1.2" />
          <circle cx="1095" cy="30" r="1.5" />
          <circle cx="1150" cy="88" r="1.1" />
          <circle cx="660" cy="96" r="0.9" />
          <circle cx="760" cy="108" r="1" />
          <circle cx="560" cy="102" r="0.9" />
        </g>

        {/* Crescent Moon & soft halo */}
        <circle cx="995" cy="66" r="56" fill="url(#nebMoonGlow)" />
        <path
          d="M1006 42 A24 24 0 1 0 1006 90 A19 19 0 1 1 1006 42 Z"
          fill="#F3E8FF"
        />

        {/* Distant lavender mountains */}
        <path
          d="M0 190 L140 138 L270 168 L420 120 L580 164 L740 126 L880 162 L1040 118 L1200 166 L1200 205 L0 205 Z"
          fill="#352759"
          opacity="0.72"
        />
        <path
          d="M0 205 L120 166 L290 192 L460 154 L630 186 L820 150 L980 182 L1120 152 L1200 176 L1200 208 L0 208 Z"
          fill="#22193B"
        />

        {/* Reflective lake */}
        <rect x="0" y="205" width="1200" height="75" fill="url(#nebLake)" />
        <g stroke="#E9D5FF" strokeOpacity="0.22" strokeLinecap="round">
          <line x1="955" y1="220" x2="1025" y2="220" strokeWidth="2" />
          <line x1="970" y1="230" x2="1015" y2="230" strokeWidth="1.5" />
          <line x1="980" y1="240" x2="1010" y2="240" strokeWidth="1.2" />
        </g>
        <ellipse cx="878" cy="222" rx="22" ry="4" fill="#FCD34D" opacity="0.22" />

        {/* Pine silhouette left & right */}
        <g fill="#141024">
          {/* Right forest framing cabin */}
          <polygon points="780,206 798,158 816,206" />
          <polygon points="808,206 824,166 840,206" />
          <polygon points="920,206 942,148 964,206" />
          <polygon points="950,206 968,162 986,206" />
          <polygon points="1055,206 1078,144 1102,206" />
          <polygon points="1088,206 1110,158 1132,206" />
          <polygon points="1128,206 1152,140 1176,206" />
          <polygon points="1162,206 1185,160 1208,206" />
          {/* Left edge pines */}
          <polygon points="-10,206 16,148 42,206" />
          <polygon points="28,206 48,164 68,206" />
          <polygon points="56,206 74,174 92,206" />
        </g>

        {/* Glowing cabin by the lake */}
        <circle cx="878" cy="193" r="34" fill="url(#nebCabinGlow)" />
        <g>
          <polygon points="852,191 878,173 904,191" fill="#0F0B1D" />
          <rect x="858" y="191" width="40" height="16" fill="#17112B" />
          <rect x="866" y="195" width="7" height="7" rx="1" fill="#FDE68A" />
          <rect x="881" y="195" width="7" height="7" rx="1" fill="#FCD34D" />
          <rect x="893" y="176" width="4" height="10" fill="#17112B" />
        </g>
      </svg>

      {/* Readability scrim on the left side */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#120E24]/92 via-[#17122E]/72 to-transparent"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col gap-5 p-6 sm:p-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl space-y-2">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#D8B4FE]">
            {dateLabel}
          </p>
          <h1 className="font-serif text-3xl font-normal leading-tight tracking-tight text-[#F8FAFC] sm:text-4xl">
            {greeting}, <span className="italic text-[#D8B4FE]">{firstName}</span>
          </h1>
          <p className="text-sm leading-relaxed text-[#E4E4E7]/90">
            {getSummary(remainingTasks, completedTasks, greeting.toLowerCase())}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1 font-mono text-xs text-[#E9D5FF]">
            <span className="rounded-full border border-white/15 bg-black/25 px-3 py-1 backdrop-blur-xs">
              {remainingTasks} remaining
            </span>
            <span className="rounded-full border border-white/15 bg-black/25 px-3 py-1 backdrop-blur-xs">
              {completedTasks} completed
            </span>
          </div>
        </div>

        <Button
          onClick={onPlanMyDay}
          className="h-10 shrink-0 self-start rounded-xl bg-[#D8B4FE] px-5 font-medium text-[#13111E] hover:bg-[#E9D5FF] md:self-end"
        >
          <Sparkles className="h-4 w-4" />
          Plan my day
        </Button>
      </div>
    </section>
  );
}
