import { describe, expect, it } from 'vitest';
import {
  DEFAULT_STORE,
  addCustomTask,
  loadGardenStore,
  removeCustomTask,
  resetMonthChecked,
  saveGardenStore,
  toggleTaskChecked,
  updateMonthNote,
} from './storage';

function createMemoryStorage() {
  const map = new Map<string, string>();
  return {
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => {
      map.set(k, v);
    },
  };
}

describe('garden storage persistence', () => {
  it('stores and restores checked tasks when clicking a check mark', () => {
    const storage = createMemoryStorage();
    let state = { ...DEFAULT_STORE };

    state = toggleTaskChecked(state, 2026, 0, 'jan-prune-apples-pears');
    expect(state.checkedByYearMonth['2026-0']).toEqual(['jan-prune-apples-pears']);

    expect(saveGardenStore(state, storage)).toBe(true);
    const reloaded = loadGardenStore(storage);
    expect(reloaded.checkedByYearMonth['2026-0']).toEqual(['jan-prune-apples-pears']);

    // Unchecking removes the id
    state = toggleTaskChecked(reloaded, 2026, 0, 'jan-prune-apples-pears');
    expect(state.checkedByYearMonth['2026-0']).toEqual([]);
  });

  it('adds and removes custom tasks and cleans up checked state', () => {
    let state = { ...DEFAULT_STORE };
    state = addCustomTask(state, 4, 'Mulch raised beds', 'Lawn & Soil');
    const custom = state.customTasksByMonth[4][0];
    expect(custom.title).toBe('Mulch raised beds');

    state = toggleTaskChecked(state, 2026, 4, custom.id);
    expect(state.checkedByYearMonth['2026-4']).toContain(custom.id);

    state = removeCustomTask(state, 4, custom.id);
    expect(state.customTasksByMonth[4]).toHaveLength(0);
    expect(state.checkedByYearMonth['2026-4']).not.toContain(custom.id);
  });

  it('resets a month and updates monthly notes', () => {
    let state = { ...DEFAULT_STORE };
    state = toggleTaskChecked(state, 2026, 2, 'mar-prune-roses-buddleja');
    state = resetMonthChecked(state, 2026, 2);
    expect(state.checkedByYearMonth['2026-2']).toBeUndefined();

    state = updateMonthNote(state, 2, 'Sowed parsnips on 14 March');
    expect(state.notesByMonth[2]).toBe('Sowed parsnips on 14 March');
  });
});
