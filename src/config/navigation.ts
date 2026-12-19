export interface NavItem {
  title: string;
  href: string;
  icon: string;
  badge?: string;
  description?: string;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export const WORKSPACE_NAV_GROUPS: NavGroup[] = [
  {
    label: "Workspace",
    items: [
      {
        title: "Overview",
        href: "/dashboard",
        icon: "LayoutDashboard",
        description: "Command center & daily briefing",
      },
      {
        title: "Planner",
        href: "/planner",
        icon: "CalendarDays",
        description: "Schedule, lectures & time blocks",
      },
      {
        title: "Tasks",
        href: "/tasks",
        icon: "CheckSquare",
        description: "Action items across every area",
      },
      {
        title: "Notes",
        href: "/notes",
        icon: "FileText",
        description: "Knowledge base & study notes",
      },
      {
        title: "Habits",
        href: "/habits",
        icon: "Flame",
        description: "Daily consistency & streaks",
      },
      {
        title: "Goals",
        href: "/goals",
        icon: "Target",
        description: "Long-term ambitions & milestones",
      },
    ],
  },
  {
    label: "Areas",
    items: [
      {
        title: "Academics",
        href: "/academics",
        icon: "GraduationCap",
        description: "Courses, grades & attendance",
      },
      {
        title: "Internships",
        href: "/internships",
        icon: "Briefcase",
        description: "Applications & interview pipeline",
      },
      {
        title: "Projects",
        href: "/projects",
        icon: "FolderKanban",
        description: "Technical builds & repositories",
      },
      {
        title: "Learning",
        href: "/learning",
        icon: "BookOpen",
        description: "Courses, papers & reading list",
      },
    ],
  },
  {
    label: "Intelligence",
    items: [
      {
        title: "Nebula AI",
        href: "/assistant",
        icon: "Sparkles",
        badge: "Beta",
        description: "Smart planning & reflections",
      },
      {
        title: "Analytics",
        href: "/analytics",
        icon: "BarChart3",
        description: "Focus trends & output metrics",
      },
    ],
  },
  {
    label: "System",
    items: [
      {
        title: "Notifications",
        href: "/notifications",
        icon: "Bell",
        description: "Reminders, alerts & insights",
      },
      {
        title: "Settings",
        href: "/settings",
        icon: "Settings",
        description: "Preferences & data management",
      },
      {
        title: "User Profile",
        href: "/settings#profile",
        icon: "User",
        description: "Account & academic details",
      },
    ],
  },
];

export const ALL_NAV_ITEMS: NavItem[] = WORKSPACE_NAV_GROUPS.flatMap((group) => group.items);
