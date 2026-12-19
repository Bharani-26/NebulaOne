import { format, formatDistanceToNow, isToday, isTomorrow, isYesterday, parseISO } from "date-fns";

export function formatShortDate(iso?: string): string {
  if (!iso) return "No date";
  try {
    const date = parseISO(iso);
    if (isToday(date)) return "Today";
    if (isTomorrow(date)) return "Tomorrow";
    if (isYesterday(date)) return "Yesterday";
    return format(date, "MMM d");
  } catch {
    return "Invalid date";
  }
}

export function formatFullDate(iso?: string): string {
  if (!iso) return "—";
  try {
    return format(parseISO(iso), "EEE, MMM d, yyyy");
  } catch {
    return "—";
  }
}

export function formatRelativeTime(iso: string): string {
  try {
    return formatDistanceToNow(parseISO(iso), { addSuffix: true });
  } catch {
    return "";
  }
}

export function formatMinutes(minutes: number): string {
  if (minutes < 60) return `${minutes}m`;
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins === 0 ? `${hrs}h` : `${hrs}h ${mins}m`;
}

export function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  if (hour < 21) return "Good evening";
  return "Good night";
}

export function getTodayISOKey(): string {
  return format(new Date(), "yyyy-MM-dd");
}
