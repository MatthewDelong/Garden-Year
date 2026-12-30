import type { CustomTask, GardenStoreState, TaskCategory, ThemeMode } from '../types';

const STORAGE_KEY = 'my-garden-year:v1';

export const DEFAULT_STORE: GardenStoreState = {
  version: 1,
  checkedByYearMonth: {},
  customTasksByMonth: {},
  notesByMonth: {},
  theme: 'system',
};

export function yearMonthKey(year: number, monthIndex: number): string {
  return `${year}-${monthIndex}`;
}

export function loadGardenStore(storage: Pick<Storage, 'getItem'> | null = getSafeStorage()): GardenStoreState {
  if (!storage) return { ...DEFAULT_STORE };
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STORE };
    const parsed = JSON.parse(raw) as Partial<GardenStoreState>;
    return {
      version: 1,
      checkedByYearMonth: parsed.checkedByYearMonth ?? {},
      customTasksByMonth: parsed.customTasksByMonth ?? {},
      notesByMonth: parsed.notesByMonth ?? {},
      theme: parsed.theme ?? 'system',
    };
  } catch {
    return { ...DEFAULT_STORE };
  }
}

export function saveGardenStore(
  state: GardenStoreState,
  storage: Pick<Storage, 'setItem'> | null = getSafeStorage(),
): boolean {
  if (!storage) return false;
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function toggleTaskChecked(
  state: GardenStoreState,
  year: number,
  monthIndex: number,
  taskId: string,
): GardenStoreState {
  const key = yearMonthKey(year, monthIndex);
  const current = state.checkedByYearMonth[key] ?? [];
  const exists = current.includes(taskId);
  const next = exists ? current.filter((id) => id !== taskId) : [...current, taskId];
  return {
    ...state,
    checkedByYearMonth: {
      ...state.checkedByYearMonth,
      [key]: next,
    },
  };
}

export function resetMonthChecked(
  state: GardenStoreState,
  year: number,
  monthIndex: number,
): GardenStoreState {
  const key = yearMonthKey(year, monthIndex);
  const nextChecked = { ...state.checkedByYearMonth };
  delete nextChecked[key];
  return {
    ...state,
    checkedByYearMonth: nextChecked,
  };
}

export function addCustomTask(
  state: GardenStoreState,
  monthIndex: number,
  title: string,
  category: TaskCategory,
): GardenStoreState {
  const trimmed = title.trim();
  if (!trimmed) return state;
  const existing = state.customTasksByMonth[monthIndex] ?? [];
  const newTask: CustomTask = {
    id: `custom-${monthIndex}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    title: trimmed,
    category,
    createdAt: new Date().toISOString(),
  };
  return {
    ...state,
    customTasksByMonth: {
      ...state.customTasksByMonth,
      [monthIndex]: [...existing, newTask],
    },
  };
}

export function removeCustomTask(
  state: GardenStoreState,
  monthIndex: number,
  taskId: string,
): GardenStoreState {
  const existing = state.customTasksByMonth[monthIndex] ?? [];
  const filtered = existing.filter((t) => t.id !== taskId);

  const nextCheckedByYearMonth: Record<string, string[]> = {};
  for (const [ymKey, ids] of Object.entries(state.checkedByYearMonth)) {
    nextCheckedByYearMonth[ymKey] = ids.filter((id) => id !== taskId);
  }

  return {
    ...state,
    customTasksByMonth: {
      ...state.customTasksByMonth,
      [monthIndex]: filtered,
    },
    checkedByYearMonth: nextCheckedByYearMonth,
  };
}

export function updateMonthNote(
  state: GardenStoreState,
  monthIndex: number,
  note: string,
): GardenStoreState {
  return {
    ...state,
    notesByMonth: {
      ...state.notesByMonth,
      [monthIndex]: note,
    },
  };
}

export function setThemeMode(state: GardenStoreState, theme: ThemeMode): GardenStoreState {
  return {
    ...state,
    theme,
  };
}

function getSafeStorage(): Storage | null {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return null;
}
