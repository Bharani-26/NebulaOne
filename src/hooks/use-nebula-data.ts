"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { services } from "@/services";
import type {
  Task,
  Event,
  Note,
  Habit,
  Goal,
  Internship,
  Project,
  LearningResource,
  FocusSession,
  UserPreferences,
  User,
} from "@/types";
import { toast } from "sonner";

export const queryKeys = {
  user: ["user"] as const,
  preferences: ["preferences"] as const,
  tasks: ["tasks"] as const,
  events: ["events"] as const,
  notes: ["notes"] as const,
  habits: ["habits"] as const,
  habitLogs: ["habitLogs"] as const,
  goals: ["goals"] as const,
  academics: ["academics"] as const,
  internships: ["internships"] as const,
  projects: ["projects"] as const,
  learning: ["learning"] as const,
  focusSessions: ["focusSessions"] as const,
  notifications: ["notifications"] as const,
  aiPlan: ["aiPlan"] as const,
};

export function useUser() {
  return useQuery({ queryKey: queryKeys.user, queryFn: () => services.user.getCurrentUser() });
}

export function useUpdateUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (patch: Partial<User>) => services.user.updateUser(patch),
    onSuccess: (data) => {
      qc.setQueryData(queryKeys.user, data);
      toast.success("Profile updated");
    },
  });
}

export function usePreferences() {
  return useQuery({ queryKey: queryKeys.preferences, queryFn: () => services.user.getPreferences() });
}

export function useUpdatePreferences() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (patch: Partial<UserPreferences>) => services.user.updatePreferences(patch),
    onSuccess: (data) => {
      qc.setQueryData(queryKeys.preferences, data);
      toast.success("Preferences saved");
    },
  });
}

export function useTasks() {
  return useQuery({ queryKey: queryKeys.tasks, queryFn: () => services.tasks.getAll() });
}

export function useCreateTask() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: Omit<Task, "id" | "createdAt" | "updatedAt">) => services.tasks.create(input),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.tasks });
      toast.success("Task created");
    },
  });
}

export function useUpdateTask() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, patch }: { id: string; patch: Partial<Task> }) =>
      services.tasks.update(id, patch),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.tasks });
    },
  });
}

export function useDeleteTask() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => services.tasks.remove(id),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.tasks });
      toast.success("Task deleted");
    },
  });
}

export function useEvents() {
  return useQuery({ queryKey: queryKeys.events, queryFn: () => services.events.getAll() });
}

export function useCreateEvent() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: Omit<Event, "id" | "createdAt" | "updatedAt">) =>
      services.events.create(input),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.events });
      toast.success("Event added to schedule");
    },
  });
}

export function useUpdateEvent() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, patch }: { id: string; patch: Partial<Event> }) =>
      services.events.update(id, patch),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.events });
      toast.success("Event updated");
    },
  });
}

export function useDeleteEvent() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => services.events.remove(id),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.events });
      toast.success("Event removed");
    },
  });
}

export function useUpdateHabit() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, patch }: { id: string; patch: Partial<Habit> }) =>
      services.habits.update(id, patch),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.habits });
      toast.success("Habit updated");
    },
  });
}

export function useCreateFocusSession() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: Omit<FocusSession, "id" | "createdAt" | "updatedAt">) =>
      services.focusSessions.create(input),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.focusSessions });
      toast.success("Focus session logged");
    },
  });
}

export function useNotes() {
  return useQuery({ queryKey: queryKeys.notes, queryFn: () => services.notes.getAll() });
}

export function useCreateNote() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: Omit<Note, "id" | "createdAt" | "updatedAt">) => services.notes.create(input),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.notes });
      toast.success("Note saved");
    },
  });
}

export function useHabits() {
  return useQuery({ queryKey: queryKeys.habits, queryFn: () => services.habits.getAll() });
}

export function useCreateHabit() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: Omit<Habit, "id" | "createdAt" | "updatedAt">) =>
      services.habits.create(input),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.habits });
      toast.success("Habit created");
    },
  });
}

export function useHabitLogs() {
  return useQuery({ queryKey: queryKeys.habitLogs, queryFn: () => services.habitLogs.getAll() });
}

export function useToggleHabitLog() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ habitId, date, targetValue }: { habitId: string; date: string; targetValue: number }) =>
      services.habitLogs.toggleForDate(habitId, date, targetValue),
    onSuccess: (data) => {
      qc.setQueryData(queryKeys.habitLogs, data);
    },
  });
}

export function useGoals() {
  return useQuery({ queryKey: queryKeys.goals, queryFn: () => services.goals.getAll() });
}

export function useUpdateGoal() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, patch }: { id: string; patch: Partial<Goal> }) =>
      services.goals.update(id, patch),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.goals });
    },
  });
}

export function useAcademics() {
  return useQuery({ queryKey: queryKeys.academics, queryFn: () => services.academics.getAll() });
}

export function useInternships() {
  return useQuery({ queryKey: queryKeys.internships, queryFn: () => services.internships.getAll() });
}

export function useUpdateInternship() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, patch }: { id: string; patch: Partial<Internship> }) =>
      services.internships.update(id, patch),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.internships });
      toast.success("Application updated");
    },
  });
}

export function useProjects() {
  return useQuery({ queryKey: queryKeys.projects, queryFn: () => services.projects.getAll() });
}

export function useUpdateProject() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, patch }: { id: string; patch: Partial<Project> }) =>
      services.projects.update(id, patch),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.projects });
    },
  });
}

export function useLearningResources() {
  return useQuery({ queryKey: queryKeys.learning, queryFn: () => services.learning.getAll() });
}

export function useUpdateLearningResource() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, patch }: { id: string; patch: Partial<LearningResource> }) =>
      services.learning.update(id, patch),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.learning });
    },
  });
}

export function useFocusSessions() {
  return useQuery({
    queryKey: queryKeys.focusSessions,
    queryFn: () => services.focusSessions.getAll(),
  });
}

export function useNotifications() {
  return useQuery({
    queryKey: queryKeys.notifications,
    queryFn: () => services.notifications.getAll(),
  });
}

export function useMarkNotificationRead() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, read }: { id: string; read: boolean }) =>
      services.notifications.update(id, { read }),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: queryKeys.notifications });
    },
  });
}

export function useAIPlan() {
  return useQuery({ queryKey: queryKeys.aiPlan, queryFn: () => services.aiPlans.getLatest() });
}

export function useToggleAIPlanBlock() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ planId, blockId }: { planId: string; blockId: string }) =>
      services.aiPlans.toggleBlockCompletion(planId, blockId),
    onSuccess: (data) => {
      qc.setQueryData(queryKeys.aiPlan, data);
    },
  });
}

export function useRegenerateAIPlan() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (theme?: string) => services.aiPlans.regenerate(theme),
    onSuccess: (data) => {
      qc.setQueryData(queryKeys.aiPlan, data);
      toast.success("Daily plan refreshed (mock mode)");
    },
  });
}
