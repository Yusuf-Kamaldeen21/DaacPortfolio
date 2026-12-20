import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import type { ActivityLog, DataStore } from "@/lib/types";
import { INITIAL_DATA_STORE } from "@/lib/data/seed";

const DATA_DIR = path.join(process.cwd(), ".data");
const STORE_PATH = path.join(DATA_DIR, "store.json");

let memoryStore: DataStore | null = null;

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function ensureStoreLoaded(): DataStore {
  if (memoryStore) return memoryStore;
  try {
    if (fs.existsSync(STORE_PATH)) {
      const raw = fs.readFileSync(STORE_PATH, "utf-8");
      const parsed = JSON.parse(raw) as Partial<DataStore>;
      memoryStore = {
        ...clone(INITIAL_DATA_STORE),
        ...parsed,
        settings: {
          ...clone(INITIAL_DATA_STORE.settings),
          ...(parsed.settings ?? {}),
          socialLinks: {
            ...clone(INITIAL_DATA_STORE.settings.socialLinks),
            ...(parsed.settings?.socialLinks ?? {}),
          },
        },
        homepage: {
          ...clone(INITIAL_DATA_STORE.homepage),
          ...(parsed.homepage ?? {}),
        },
        corporate: {
          ...clone(INITIAL_DATA_STORE.corporate),
          ...(parsed.corporate ?? {}),
        },
      };
      return memoryStore;
    }
  } catch {
    // Fall back to fresh seed if disk is unavailable or corrupted
  }
  memoryStore = clone(INITIAL_DATA_STORE);
  persistStore(memoryStore);
  return memoryStore;
}

function persistStore(store: DataStore): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    const tmpPath = `${STORE_PATH}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(store, null, 2), "utf-8");
    fs.renameSync(tmpPath, STORE_PATH);
  } catch {
    // On read-only serverless runtimes (e.g. Vercel without Supabase), keep in memory
  }
}

export function getStore(): DataStore {
  return ensureStoreLoaded();
}

export function updateStore(mutator: (draft: DataStore) => void): DataStore {
  const store = ensureStoreLoaded();
  mutator(store);
  persistStore(store);
  return store;
}

export function createId(prefix = "id"): string {
  return `${prefix}-${crypto.randomBytes(6).toString("hex")}`;
}

export function appendActivityLog(
  store: DataStore,
  entry: Omit<ActivityLog, "id" | "createdAt">
): void {
  store.activityLogs.unshift({
    id: createId("log"),
    createdAt: new Date().toISOString(),
    ...entry,
  });
  if (store.activityLogs.length > 200) {
    store.activityLogs = store.activityLogs.slice(0, 200);
  }
}

export function isDemoMode(): boolean {
  return !(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}
