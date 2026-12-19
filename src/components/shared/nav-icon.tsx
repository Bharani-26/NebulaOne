import {
  LayoutDashboard,
  CalendarDays,
  CheckSquare,
  FileText,
  Flame,
  Target,
  BookOpen,
  GraduationCap,
  Briefcase,
  FolderKanban,
  BarChart3,
  Sparkles,
  Bell,
  Settings,
  User,
  type LucideIcon,
} from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  LayoutDashboard,
  CalendarDays,
  CheckSquare,
  FileText,
  Flame,
  Target,
  BookOpen,
  GraduationCap,
  Briefcase,
  FolderKanban,
  BarChart3,
  Sparkles,
  Bell,
  Settings,
  User,
};

export function NavIcon({ name, className }: { name: string; className?: string }) {
  const Icon = ICON_MAP[name] ?? LayoutDashboard;
  return <Icon className={className} />;
}
