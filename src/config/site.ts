export const siteConfig = {
  name: "NebulaOne",
  tagline: "One space. Your entire life.",
  aiName: "Nebula AI",
  description:
    "An AI-powered Personal Life OS to centralize academics, internships, technical projects, learning goals, habits, productivity, and long-term ambitions.",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  dataProvider: (process.env.NEXT_PUBLIC_DATA_PROVIDER ?? "mock") as "mock" | "supabase",
  version: "0.2.0",
  author: "Hanish",
  links: {
    github: "https://github.com/hanish",
  },
} as const;

export const STORAGE_KEYS = {
  prefix: "nebulaone:v1:",
  tasks: "nebulaone:v1:tasks",
  events: "nebulaone:v1:events",
  notes: "nebulaone:v1:notes",
  habits: "nebulaone:v1:habits",
  habitLogs: "nebulaone:v1:habit_logs",
  goals: "nebulaone:v1:goals",
  academics: "nebulaone:v1:academics",
  internships: "nebulaone:v1:internships",
  projects: "nebulaone:v1:projects",
  learning: "nebulaone:v1:learning",
  focusSessions: "nebulaone:v1:focus_sessions",
  notifications: "nebulaone:v1:notifications",
  aiPlans: "nebulaone:v1:ai_plans",
  preferences: "nebulaone:v1:preferences",
  user: "nebulaone:v1:user",
} as const;
