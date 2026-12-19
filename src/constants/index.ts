import { type PriorityLevel, type TaskCategory, type TaskStatus, type InternshipStage } from "@/types";

export const PRIORITY_META: Record<
  PriorityLevel,
  { label: string; color: string; bg: string; dot: string }
> = {
  low: {
    label: "Low",
    color: "text-slate-600 dark:text-slate-300",
    bg: "bg-slate-500/10 border-slate-500/20",
    dot: "bg-slate-400",
  },
  medium: {
    label: "Medium",
    color: "text-sky-700 dark:text-sky-300",
    bg: "bg-sky-500/10 border-sky-500/20",
    dot: "bg-sky-500",
  },
  high: {
    label: "High",
    color: "text-amber-700 dark:text-amber-300",
    bg: "bg-amber-500/10 border-amber-500/20",
    dot: "bg-amber-500",
  },
  critical: {
    label: "Critical",
    color: "text-rose-700 dark:text-rose-300",
    bg: "bg-rose-500/10 border-rose-500/20",
    dot: "bg-rose-500",
  },
};

export const TASK_STATUS_META: Record<TaskStatus, { label: string; color: string }> = {
  todo: { label: "To Do", color: "text-slate-600 dark:text-slate-300" },
  in_progress: { label: "In Progress", color: "text-indigo-600 dark:text-indigo-400" },
  review: { label: "Review", color: "text-amber-600 dark:text-amber-400" },
  done: { label: "Done", color: "text-emerald-600 dark:text-emerald-400" },
  archived: { label: "Archived", color: "text-muted-foreground" },
};

export const CATEGORY_META: Record<
  TaskCategory,
  { label: string; color: string; hex: string }
> = {
  academic: { label: "Academic", color: "text-indigo-600 dark:text-indigo-400", hex: "#6366f1" },
  internship: { label: "Internship", color: "text-violet-600 dark:text-violet-400", hex: "#8b5cf6" },
  project: { label: "Project", color: "text-cyan-600 dark:text-cyan-400", hex: "#06b6d4" },
  learning: { label: "Learning", color: "text-emerald-600 dark:text-emerald-400", hex: "#10b981" },
  personal: { label: "Personal", color: "text-amber-600 dark:text-amber-400", hex: "#f59e0b" },
  health: { label: "Health", color: "text-rose-600 dark:text-rose-400", hex: "#f43f5e" },
  career: { label: "Career", color: "text-blue-600 dark:text-blue-400", hex: "#3b82f6" },
};

export const INTERNSHIP_STAGE_META: Record<
  InternshipStage,
  { label: string; color: string; bg: string }
> = {
  saved: {
    label: "Saved",
    color: "text-slate-600 dark:text-slate-300",
    bg: "bg-slate-500/10 border-slate-500/20",
  },
  applied: {
    label: "Applied",
    color: "text-blue-600 dark:text-blue-300",
    bg: "bg-blue-500/10 border-blue-500/20",
  },
  assessment: {
    label: "Assessment",
    color: "text-amber-600 dark:text-amber-300",
    bg: "bg-amber-500/10 border-amber-500/20",
  },
  interview: {
    label: "Interview",
    color: "text-violet-600 dark:text-violet-300",
    bg: "bg-violet-500/10 border-violet-500/20",
  },
  offer: {
    label: "Offer",
    color: "text-emerald-600 dark:text-emerald-300",
    bg: "bg-emerald-500/10 border-emerald-500/20",
  },
  rejected: {
    label: "Rejected",
    color: "text-rose-600 dark:text-rose-300",
    bg: "bg-rose-500/10 border-rose-500/20",
  },
};
