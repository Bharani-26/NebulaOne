import { readStorage, writeStorage } from "@/lib/storage";
import { generateId } from "@/lib/utils";
import type { CrudRepository } from "./interfaces";

/**
 * Creates a hydration-safe, localStorage-backed mock repository.
 * Drop-in replaceable by a SupabaseRepository implementing CrudRepository<T>.
 */
export function createLocalCrudRepository<T extends { id: string }>(
  storageKey: string,
  seed: T[],
  idPrefix: string,
): CrudRepository<T> {
  const load = (): T[] => {
    const stored = readStorage<T[] | null>(storageKey, null);
    if (stored === null) {
      writeStorage(storageKey, seed);
      return seed;
    }
    return stored;
  };

  const save = (items: T[]) => {
    writeStorage(storageKey, items);
  };

  return {
    async getAll() {
      return load();
    },

    async getById(id: string) {
      return load().find((item) => item.id === id) ?? null;
    },

    async create(input) {
      const items = load();
      const timestamp = new Date().toISOString();
      const next = {
        ...input,
        id: input.id ?? generateId(idPrefix),
        createdAt: timestamp,
        updatedAt: timestamp,
      } as unknown as T;
      save([next, ...items]);
      return next;
    },

    async update(id: string, patch: Partial<T>) {
      const items = load();
      const index = items.findIndex((item) => item.id === id);
      if (index === -1) {
        throw new Error(`Record "${id}" not found in ${storageKey}`);
      }
      const existing = items[index]!;
      const updated = {
        ...existing,
        ...patch,
        id: existing.id,
        updatedAt: new Date().toISOString(),
      } as T;
      const next = [...items];
      next[index] = updated;
      save(next);
      return updated;
    },

    async remove(id: string) {
      const items = load().filter((item) => item.id !== id);
      save(items);
    },
  };
}
