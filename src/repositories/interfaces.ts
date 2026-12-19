import type {
  User,
  UserPreferences,
  Task,
  Event,
  Note,
  Habit,
  HabitLog,
  Goal,
  Academic,
  Internship,
  Project,
  LearningResource,
  FocusSession,
  Notification,
  AIPlan,
} from "@/types";

export interface CrudRepository<T extends { id: string }> {
  getAll(): Promise<T[]>;
  getById(id: string): Promise<T | null>;
  create(item: Omit<T, "id" | "createdAt" | "updatedAt"> & Partial<Pick<T, "id">>): Promise<T>;
  update(id: string, patch: Partial<T>): Promise<T>;
  remove(id: string): Promise<void>;
}

export interface UserRepository {
  getCurrentUser(): Promise<User>;
  updateUser(patch: Partial<User>): Promise<User>;
  getPreferences(): Promise<UserPreferences>;
  updatePreferences(patch: Partial<UserPreferences>): Promise<UserPreferences>;
}

export interface HabitLogRepository {
  getAll(): Promise<HabitLog[]>;
  toggleForDate(habitId: string, date: string, targetValue: number): Promise<HabitLog[]>;
}

export interface AIPlanRepository {
  getLatest(): Promise<AIPlan>;
  toggleBlockCompletion(planId: string, blockId: string): Promise<AIPlan>;
  regenerate(focusTheme?: string): Promise<AIPlan>;
}

export interface NebulaRepositories {
  user: UserRepository;
  tasks: CrudRepository<Task>;
  events: CrudRepository<Event>;
  notes: CrudRepository<Note>;
  habits: CrudRepository<Habit>;
  habitLogs: HabitLogRepository;
  goals: CrudRepository<Goal>;
  academics: CrudRepository<Academic>;
  internships: CrudRepository<Internship>;
  projects: CrudRepository<Project>;
  learning: CrudRepository<LearningResource>;
  focusSessions: CrudRepository<FocusSession>;
  notifications: CrudRepository<Notification>;
  aiPlans: AIPlanRepository;
}
