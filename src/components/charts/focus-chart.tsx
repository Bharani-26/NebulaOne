"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

interface WeeklyFocusPoint {
  day: string;
  minutes: number;
}

export function WeeklyFocusChart({ data }: { data: WeeklyFocusPoint[] }) {
  return (
    <div className="h-[230px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
          <defs>
            <linearGradient id="nebulaFocusFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--secondary)" stopOpacity={0.28} />
              <stop offset="95%" stopColor="var(--secondary)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
          <XAxis
            dataKey="day"
            tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "var(--elevated)",
              borderColor: "var(--border)",
              borderRadius: "0.75rem",
              fontSize: "12px",
              color: "var(--foreground)",
            }}
            formatter={(value: number) => [`${value} min`, "Focus"]}
          />
          <Area
            type="monotone"
            dataKey="minutes"
            stroke="var(--primary)"
            strokeWidth={2}
            fill="url(#nebulaFocusFill)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

interface CategoryBreakdownPoint {
  category: string;
  minutes: number;
}

export function CategoryFocusChart({ data }: { data: CategoryBreakdownPoint[] }) {
  return (
    <div className="h-[230px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
          <XAxis
            dataKey="category"
            tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "var(--elevated)",
              borderColor: "var(--border)",
              borderRadius: "0.75rem",
              fontSize: "12px",
              color: "var(--foreground)",
            }}
            formatter={(value: number) => [`${value} min`, "Minutes"]}
          />
          <Bar dataKey="minutes" fill="var(--secondary)" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
