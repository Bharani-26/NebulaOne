"use client";

import * as React from "react";
import { GreetingBanner } from "./components/greeting-banner";
import { TodaysTasksPanel } from "./components/todays-tasks-panel";
import { PomodoroTimerPanel } from "./components/pomodoro-timer-panel";
import { TodaysSchedulePanel } from "./components/todays-schedule-panel";
import { WeeklyHabitPanel } from "./components/weekly-habit-panel";
import { UpcomingDeadlinesPanel } from "./components/upcoming-deadlines-panel";
import { ProductivityAnalyticsPanel } from "./components/productivity-analytics-panel";
import { NebulaAIWidget } from "./components/nebula-ai-widget";
import {
  useUser,
  useTasks,
  useCreateTask,
  useUpdateTask,
  useDeleteTask,
  useEvents,
  useCreateEvent,
  useUpdateEvent,
  useDeleteEvent,
  useHabits,
  useCreateHabit,
  useUpdateHabit,
  useHabitLogs,
  useToggleHabitLog,
  useFocusSessions,
  useCreateFocusSession,
  useAcademics,
  useInternships,
  useProjects,
  useGoals,
} from "@/hooks/use-nebula-data";
import { useHydrated } from "@/hooks/use-hydrated";
import { getTodayISOKey } from "@/utils/date";
import type { NebulaAIAction } from "@/services/nebula-ai.service";

export function DashboardView() {
  const hydrated = useHydrated();
  const aiSectionRef = React.useRef<HTMLDivElement>(null);
  const [triggeredAIAction, setTriggeredAIAction] = React.useState<NebulaAIAction | null>(null);

  const { data: user } = useUser();
  const userId = user?.id ?? "usr_hanish_01";

  const { data: tasks = [] } = useTasks();
  const createTask = useCreateTask();
  const updateTask = useUpdateTask();
  const deleteTask = useDeleteTask();

  const { data: events = [] } = useEvents();
  const createEvent = useCreateEvent();
  const updateEvent = useUpdateEvent();
  const deleteEvent = useDeleteEvent();

  const { data: habits = [] } = useHabits();
  const createHabit = useCreateHabit();
  const updateHabit = useUpdateHabit();
  const { data: habitLogs = [] } = useHabitLogs();
  const toggleHabitLog = useToggleHabitLog();

  const { data: focusSessions = [] } = useFocusSessions();
  const createFocusSession = useCreateFocusSession();

  const { data: academics = [] } = useAcademics();
  const { data: internships = [] } = useInternships();
  const { data: projects = [] } = useProjects();
  const { data: goals = [] } = useGoals();

  const todayKey = hydrated ? getTodayISOKey() : "";
  const remainingTasks = tasks.filter((t) => t.status !== "done" && t.status !== "archived").length;
  const completedTasks = tasks.filter((t) => t.status === "done").length;
  const completedHabitsToday = hydrated
    ? habits.filter((h) =>
        habitLogs.some((l) => l.habitId === h.id && l.date === todayKey && l.completed),
      ).length
    : 0;

  const handlePlanMyDay = () => {
    setTriggeredAIAction("plan_day");
    aiSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <div className="space-y-6">
      {/* Personalized Panoramic Cosmic Greeting Banner */}
      <GreetingBanner
        firstName={user?.firstName ?? "Hanish"}
        remainingTasks={remainingTasks}
        completedTasks={completedTasks}
        onPlanMyDay={handlePlanMyDay}
      />

      {/* Two-Column Main Dashboard */}
      <div className="grid gap-6 xl:grid-cols-12">
        {/* Primary Column */}
        <div className="min-w-0 space-y-6 xl:col-span-8">
          <TodaysTasksPanel
            tasks={tasks}
            userId={userId}
            onCreate={(input) => createTask.mutate(input)}
            onUpdate={(id, patch) => updateTask.mutate({ id, patch })}
            onDelete={(id) => deleteTask.mutate(id)}
          />

          <TodaysSchedulePanel
            events={events}
            userId={userId}
            onCreate={(input) => createEvent.mutate(input)}
            onUpdate={(id, patch) => updateEvent.mutate({ id, patch })}
            onDelete={(id) => deleteEvent.mutate(id)}
          />

          <WeeklyHabitPanel
            habits={habits}
            logs={habitLogs}
            userId={userId}
            onToggleLog={(habitId, date, targetValue) =>
              toggleHabitLog.mutate({ habitId, date, targetValue })
            }
            onCreateHabit={(input) => createHabit.mutate(input)}
            onUpdateHabit={(id, patch) => updateHabit.mutate({ id, patch })}
          />

          <ProductivityAnalyticsPanel
            tasks={tasks}
            habits={habits}
            habitLogs={habitLogs}
            focusSessions={focusSessions}
          />
        </div>

        {/* Secondary Rail Column */}
        <div className="min-w-0 space-y-6 xl:col-span-4">
          <PomodoroTimerPanel
            tasks={tasks}
            focusSessions={focusSessions}
            userId={userId}
            onLogSession={(session) => createFocusSession.mutate(session)}
          />

          <div ref={aiSectionRef}>
            <NebulaAIWidget
              tasks={tasks}
              habits={habits}
              focusSessions={focusSessions}
              completedHabitsToday={completedHabitsToday}
              triggeredAction={triggeredAIAction}
              onActionHandled={() => setTriggeredAIAction(null)}
            />
          </div>

          <UpcomingDeadlinesPanel
            academics={academics}
            internships={internships}
            projects={projects}
            goals={goals}
            events={events}
          />
        </div>
      </div>
    </div>
  );
}
