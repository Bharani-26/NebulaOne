import type { Habit, FocusSession, Task } from "@/types";
import { formatMinutes } from "@/utils/date";

export type NebulaAIAction =
  | "plan_day"
  | "prioritize"
  | "reschedule"
  | "summarize_week"
  | "suggest_next";

export interface NebulaAIContext {
  tasks: Task[];
  habits: Habit[];
  focusSessions: FocusSession[];
  completedHabitsToday: number;
}

export interface NebulaAIResponse {
  action: NebulaAIAction;
  title: string;
  summary: string;
  bullets: string[];
  generatedAt: string;
  provider: "mock" | "gemini";
}

/**
 * Temporary mock AI service.
 * Separated cleanly from UI so a Gemini API / FastAPI backend can replace
 * this implementation without modifying dashboard components.
 */
export const nebulaAIService = {
  async runAction(action: NebulaAIAction, ctx: NebulaAIContext): Promise<NebulaAIResponse> {
    await new Promise((resolve) => setTimeout(resolve, 450));

    const openTasks = ctx.tasks.filter((t) => t.status !== "done" && t.status !== "archived");
    const doneTasks = ctx.tasks.filter((t) => t.status === "done");
    const criticalAndHigh = openTasks.filter(
      (t) => t.priority === "critical" || t.priority === "high",
    );
    const totalFocusMins = ctx.focusSessions.reduce((sum, s) => sum + s.completedMinutes, 0);
    const nowIso = new Date().toISOString();

    switch (action) {
      case "plan_day":
        return {
          action,
          title: "Suggested Day Plan",
          summary: `Front-load ${criticalAndHigh.length} high-priority items during your peak focus window and protect one break between sprints.`,
          bullets: openTasks.slice(0, 4).map((t, idx) => {
            const slots = ["09:30 – 11:00", "11:30 – 13:00", "14:30 – 16:00", "18:30 – 19:30"];
            return `${slots[idx] ?? "Evening"} · ${t.title} (${t.estimatedMinutes ?? 45}m)`;
          }),
          generatedAt: nowIso,
          provider: "mock",
        };

      case "prioritize": {
        const score = (p: Task["priority"]) =>
          p === "critical" ? 4 : p === "high" ? 3 : p === "medium" ? 2 : 1;
        const ranked = [...openTasks].sort((a, b) => score(b.priority) - score(a.priority));
        return {
          action,
          title: "Top Priority Order",
          summary: `Ranked ${ranked.length} open tasks by urgency and impact.`,
          bullets: ranked
            .slice(0, 4)
            .map((t, i) => `${i + 1}. [${t.priority.toUpperCase()}] ${t.title}`),
          generatedAt: nowIso,
          provider: "mock",
        };
      }

      case "reschedule": {
        const deferred = openTasks.filter((t) => t.priority === "low" || t.priority === "medium");
        return {
          action,
          title: "Reschedule Unfinished Tasks",
          summary:
            deferred.length > 0
              ? `Keep today light by shifting ${deferred.length} lower-urgency task(s) to tomorrow morning.`
              : "Every open task today is high priority — no rescheduling recommended.",
          bullets:
            deferred.length > 0
              ? deferred.slice(0, 4).map((t) => `Move "${t.title}" → Tomorrow 10:00 AM`)
              : ["Protect a 25-minute buffer block before dinner for wrap-up."],
          generatedAt: nowIso,
          provider: "mock",
        };
      }

      case "summarize_week": {
        const rate =
          ctx.tasks.length > 0 ? Math.round((doneTasks.length / ctx.tasks.length) * 100) : 0;
        const bestStreak = ctx.habits.reduce((m, h) => Math.max(m, h.currentStreak), 0);
        return {
          action,
          title: "Weekly Momentum Summary",
          summary: `You completed ${doneTasks.length}/${ctx.tasks.length} tasks (${rate}%) and logged ${formatMinutes(totalFocusMins)} of deep focus.`,
          bullets: [
            `Best active habit streak: ${bestStreak} days`,
            `Habits completed today: ${ctx.completedHabitsToday}/${ctx.habits.length}`,
            `Open high-priority items remaining: ${criticalAndHigh.length}`,
          ],
          generatedAt: nowIso,
          provider: "mock",
        };
      }

      case "suggest_next": {
        const nextTask = criticalAndHigh[0] ?? openTasks[0];
        return {
          action,
          title: "Best Next Action",
          summary: nextTask
            ? `Start a 25-minute focus sprint on "${nextTask.title}".`
            : "You're all caught up! Take a short break or review your goals.",
          bullets: nextTask
            ? [
                `Category: ${nextTask.category}`,
                `Estimated time: ${formatMinutes(nextTask.estimatedMinutes ?? 45)}`,
                "Pair it with the Pomodoro timer on the right to build momentum.",
              ]
            : ["Consider capturing tomorrow's top 3 priorities before signing off."],
          generatedAt: nowIso,
          provider: "mock",
        };
      }
    }
  },
};
