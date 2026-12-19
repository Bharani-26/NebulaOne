import { STORAGE_KEYS } from "@/config/site";
import { readStorage, writeStorage } from "@/lib/storage";
import { generateId } from "@/lib/utils";
import { getTodayISOKey } from "@/utils/date";
import {
  MOCK_USER,
  MOCK_PREFERENCES,
  MOCK_TASKS,
  MOCK_EVENTS,
  MOCK_NOTES,
  MOCK_HABITS,
  MOCK_HABIT_LOGS,
  MOCK_GOALS,
  MOCK_ACADEMICS,
  MOCK_INTERNSHIPS,
  MOCK_PROJECTS,
  MOCK_LEARNING,
  MOCK_FOCUS_SESSIONS,
  MOCK_NOTIFICATIONS,
  MOCK_AI_PLAN,
} from "@/mocks/data";
import { createLocalCrudRepository } from "./mock-storage";
import type { NebulaRepositories } from "./interfaces";
import type { User, UserPreferences, HabitLog, AIPlan } from "@/types";

export const mockRepositories: NebulaRepositories = {
  user: {
    async getCurrentUser() {
      return readStorage<User>(STORAGE_KEYS.user, MOCK_USER);
    },
    async updateUser(patch) {
      const current = readStorage<User>(STORAGE_KEYS.user, MOCK_USER);
      const updated: User = { ...current, ...patch, updatedAt: new Date().toISOString() };
      writeStorage(STORAGE_KEYS.user, updated);
      return updated;
    },
    async getPreferences() {
      return readStorage<UserPreferences>(STORAGE_KEYS.preferences, MOCK_PREFERENCES);
    },
    async updatePreferences(patch) {
      const current = readStorage<UserPreferences>(STORAGE_KEYS.preferences, MOCK_PREFERENCES);
      const updated: UserPreferences = {
        ...current,
        ...patch,
        updatedAt: new Date().toISOString(),
      };
      writeStorage(STORAGE_KEYS.preferences, updated);
      return updated;
    },
  },

  tasks: createLocalCrudRepository(STORAGE_KEYS.tasks, MOCK_TASKS, "tsk"),
  events: createLocalCrudRepository(STORAGE_KEYS.events, MOCK_EVENTS, "evt"),
  notes: createLocalCrudRepository(STORAGE_KEYS.notes, MOCK_NOTES, "nte"),
  habits: createLocalCrudRepository(STORAGE_KEYS.habits, MOCK_HABITS, "hab"),

  habitLogs: {
    async getAll() {
      const stored = readStorage<HabitLog[] | null>(STORAGE_KEYS.habitLogs, null);
      if (stored === null) {
        writeStorage(STORAGE_KEYS.habitLogs, MOCK_HABIT_LOGS);
        return MOCK_HABIT_LOGS;
      }
      return stored;
    },
    async toggleForDate(habitId, date, targetValue) {
      const logs = readStorage<HabitLog[] | null>(STORAGE_KEYS.habitLogs, null) ?? MOCK_HABIT_LOGS;
      const idx = logs.findIndex((log) => log.habitId === habitId && log.date === date);
      let next: HabitLog[];
      if (idx >= 0) {
        const existing = logs[idx]!;
        const completed = !existing.completed;
        next = [...logs];
        next[idx] = { ...existing, completed, value: completed ? targetValue : 0 };
      } else {
        next = [
          {
            id: generateId("hlog"),
            habitId,
            userId: MOCK_USER.id,
            date,
            value: targetValue,
            completed: true,
            createdAt: new Date().toISOString(),
          },
          ...logs,
        ];
      }
      writeStorage(STORAGE_KEYS.habitLogs, next);
      return next;
    },
  },

  goals: createLocalCrudRepository(STORAGE_KEYS.goals, MOCK_GOALS, "gol"),
  academics: createLocalCrudRepository(STORAGE_KEYS.academics, MOCK_ACADEMICS, "acad"),
  internships: createLocalCrudRepository(STORAGE_KEYS.internships, MOCK_INTERNSHIPS, "int"),
  projects: createLocalCrudRepository(STORAGE_KEYS.projects, MOCK_PROJECTS, "prj"),
  learning: createLocalCrudRepository(STORAGE_KEYS.learning, MOCK_LEARNING, "lrn"),
  focusSessions: createLocalCrudRepository(STORAGE_KEYS.focusSessions, MOCK_FOCUS_SESSIONS, "foc"),
  notifications: createLocalCrudRepository(STORAGE_KEYS.notifications, MOCK_NOTIFICATIONS, "ntf"),

  aiPlans: {
    async getLatest() {
      return readStorage<AIPlan>(STORAGE_KEYS.aiPlans, MOCK_AI_PLAN);
    },
    async toggleBlockCompletion(planId, blockId) {
      const plan = readStorage<AIPlan>(STORAGE_KEYS.aiPlans, MOCK_AI_PLAN);
      if (plan.id !== planId) return plan;
      const updated: AIPlan = {
        ...plan,
        blocks: plan.blocks.map((block) =>
          block.id === blockId ? { ...block, completed: !block.completed } : block,
        ),
      };
      writeStorage(STORAGE_KEYS.aiPlans, updated);
      return updated;
    },
    async regenerate(focusTheme = "Deep Focus & Momentum") {
      const current = readStorage<AIPlan>(STORAGE_KEYS.aiPlans, MOCK_AI_PLAN);
      const regenerated: AIPlan = {
        ...current,
        id: generateId("aip"),
        date: getTodayISOKey(),
        focusTheme,
        generatedBy: "mock",
        createdAt: new Date().toISOString(),
        summary: `Rebalanced schedule around "${focusTheme}" using mock local heuristics. Connect Gemini API later for live AI planning.`,
      };
      writeStorage(STORAGE_KEYS.aiPlans, regenerated);
      return regenerated;
    },
  },
};
