/**
 * Hydration-safe localStorage wrapper for NebulaOne.
 * Guards every read/write so Server Components and SSR never throw.
 */

const isBrowser = () => typeof window !== "undefined" && typeof window.localStorage !== "undefined";

export function readStorage<T>(key: string, fallback: T): T {
  if (!isBrowser()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw) as T;
  } catch (error) {
    console.warn(`[NebulaOne storage] Failed to read key "${key}"`, error);
    return fallback;
  }
}

export function writeStorage<T>(key: string, value: T): boolean {
  if (!isBrowser()) return false;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.warn(`[NebulaOne storage] Failed to write key "${key}"`, error);
    return false;
  }
}

export function removeStorage(key: string): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.removeItem(key);
  } catch (error) {
    console.warn(`[NebulaOne storage] Failed to remove key "${key}"`, error);
  }
}

export function clearNebulaStorage(prefix = "nebulaone:v1:"): void {
  if (!isBrowser()) return;
  const keysToRemove: string[] = [];
  for (let i = 0; i < window.localStorage.length; i += 1) {
    const key = window.localStorage.key(i);
    if (key && key.startsWith(prefix)) {
      keysToRemove.push(key);
    }
  }
  keysToRemove.forEach((key) => window.localStorage.removeItem(key));
}
