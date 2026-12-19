/**
 * Core domain types for NebulaOne Personal Life OS.
 * Designed to stay provider-agnostic so Supabase PostgreSQL or FastAPI
 * backends can replace mock repositories without touching UI components.
 */

export type UUID = string;
export type ISODateString = string;

export type PriorityLevel = "low" | "medium" | "high" | "critical";

export type TaskStatus = "todo" | "in_progress" | "review" | "done" | "archived";

export type TaskCategory =
  | "academic"
  | "internship"
  | "project"
  | "learning"
  | "personal"
  | "health"
  | "career";

export interface User {
  id: UUID;
  fullName: string;
  firstName: string;
  email: string;
  avatarUrl?: string;
  role: string;
  major: string;
  university: string;
  semester: string;
  graduationYear: number;
  location: string;
  bio: string;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

export interface Task {
  id: UUID;
  userId: UUID;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: PriorityLevel;
  category: TaskCategory;
  dueDate?: ISODateString;
  estimatedMinutes?: number;
  actualMinutes?: number;
  tags: string[];
  subtasks: {
    id: UUID;
    title: string;
    completed: boolean;
  }[];
  relatedEntityId?: UUID;
  relatedEntityType?: "academic" | "internship" | "project" | "goal";
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

export type EventCategory =
  | "lecture"
  | "lab"
  | "exam"
  | "meeting"
  | "interview"
  | "focus"
  | "personal"
  | "deadline";

export interface Event {
  id: UUID;
  userId: UUID;
  title: string;
  description?: string;
  category: EventCategory;
  start: ISODateString;
  end: ISODateString;
  allDay: boolean;
  location?: string;
  color?: string;
  recurring?: boolean;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

export interface Note {
  id: UUID;
  userId: UUID;
  title: string;
  content: string;
  excerpt: string;
  folder: string;
  tags: string[];
  pinned: boolean;
  starred: boolean;
  relatedEntityId?: UUID;
  relatedEntityType?: "academic" | "internship" | "project" | "learning";
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

export type HabitFrequency = "daily" | "weekdays" | "weekends" | "weekly";

export interface Habit {
  id: UUID;
  userId: UUID;
  title: string;
  description?: string;
  category: "health" | "learning" | "productivity" | "mindfulness" | "coding";
  frequency: HabitFrequency;
  targetPerDay: number;
  unit: string;
  color: string;
  icon: string;
  currentStreak: number;
  longestStreak: number;
  archived: boolean;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

export interface HabitLog {
  id: UUID;
  habitId: UUID;
  userId: UUID;
  date: string; // YYYY-MM-DD
  value: number;
  completed: boolean;
  note?: string;
  createdAt: ISODateString;
}

export type GoalStatus = "not_started" | "on_track" | "at_risk" | "completed" | "paused";

export interface GoalMilestone {
  id: UUID;
  title: string;
  targetDate?: ISODateString;
  completed: boolean;
}

export interface Goal {
  id: UUID;
  userId: UUID;
  title: string;
  description: string;
  category: "academic" | "career" | "technical" | "personal" | "health";
  horizon: "quarterly" | "semester" | "yearly" | "long_term";
  progress: number; // 0 - 100
  status: GoalStatus;
  targetDate: ISODateString;
  milestones: GoalMilestone[];
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

export interface AcademicAssignment {
  id: UUID;
  title: string;
  dueDate: ISODateString;
  status: "pending" | "submitted" | "graded";
  weightPercent: number;
  score?: number;
}

export interface Academic {
  id: UUID;
  userId: UUID;
  courseCode: string;
  courseName: string;
  instructor: string;
  credits: number;
  semester: string;
  currentGrade: string;
  gradePoints: number;
  attendancePercent: number;
  schedule: string;
  room: string;
  accentColor: string;
  syllabusProgress: number; // 0 - 100
  assignments: AcademicAssignment[];
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

export type InternshipStage =
  | "saved"
  | "applied"
  | "assessment"
  | "interview"
  | "offer"
  | "rejected";

export interface Internship {
  id: UUID;
  userId: UUID;
  company: string;
  role: string;
  location: string;
  workMode: "remote" | "hybrid" | "onsite";
  stage: InternshipStage;
  appliedDate?: ISODateString;
  nextStepDate?: ISODateString;
  nextStepNote?: string;
  stipend?: string;
  source: string;
  url?: string;
  matchScore?: number; // 0 - 100
  notes?: string;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

export type ProjectStatus = "planning" | "active" | "paused" | "completed";

export interface Project {
  id: UUID;
  userId: UUID;
  name: string;
  tagline: string;
  description: string;
  status: ProjectStatus;
  category: "ai_ml" | "web" | "systems" | "research" | "open_source";
  progress: number; // 0 - 100
  techStack: string[];
  repoUrl?: string;
  liveUrl?: string;
  targetDate?: ISODateString;
  milestonesCompleted: number;
  milestonesTotal: number;
  starred: boolean;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

export type ResourceType = "course" | "paper" | "book" | "video" | "docs" | "practice";

export interface LearningResource {
  id: UUID;
  userId: UUID;
  title: string;
  provider: string;
  type: ResourceType;
  topic: string;
  url?: string;
  progress: number; // 0 - 100
  totalUnits: number;
  completedUnits: number;
  unitLabel: string;
  status: "queued" | "in_progress" | "completed";
  rating?: number;
  estimatedHours: number;
  tags: string[];
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

export interface FocusSession {
  id: UUID;
  userId: UUID;
  title: string;
  category: TaskCategory;
  durationMinutes: number;
  completedMinutes: number;
  startedAt: ISODateString;
  endedAt: ISODateString;
  completed: boolean;
  distractionCount: number;
  moodRating?: 1 | 2 | 3 | 4 | 5;
  notes?: string;
}

export type NotificationType = "reminder" | "deadline" | "ai_insight" | "streak" | "system";

export interface Notification {
  id: UUID;
  userId: UUID;
  title: string;
  message: string;
  type: NotificationType;
  read: boolean;
  actionHref?: string;
  actionLabel?: string;
  createdAt: ISODateString;
}

export interface AIPlanBlock {
  id: UUID;
  startTime: string; // HH:mm
  endTime: string;
  title: string;
  category: TaskCategory;
  priority: PriorityLevel;
  rationale: string;
  completed: boolean;
}

export interface AIPlan {
  id: UUID;
  userId: UUID;
  date: string; // YYYY-MM-DD
  summary: string;
  focusTheme: string;
  energyLevel: "low" | "balanced" | "peak";
  blocks: AIPlanBlock[];
  recommendations: string[];
  generatedBy: "mock" | "gemini";
  createdAt: ISODateString;
}

export type ThemePreference = "light" | "dark" | "system";

export interface UserPreferences {
  userId: UUID;
  theme: ThemePreference;
  compactMode: boolean;
  sidebarCollapsed: boolean;
  weekStartsOn: 0 | 1; // 0 = Sunday, 1 = Monday
  focusDurationMinutes: number;
  breakDurationMinutes: number;
  dailyFocusGoalMinutes: number;
  enableNotifications: boolean;
  enableDailyBriefing: boolean;
  enableStreakReminders: boolean;
  enableSoundEffects: boolean;
  timezone: string;
  aiPersona: "concise" | "coach" | "analytical";
  updatedAt: ISODateString;
}
