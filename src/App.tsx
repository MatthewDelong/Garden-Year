import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CloudSun,
  Download,
  ExternalLink,
  Flower2,
  Moon,
  Plus,
  RotateCcw,
  Search,
  Snowflake,
  Sprout,
  StickyNote,
  Sun,
  Trash2,
  Upload,
} from 'lucide-react';
import { GARDEN_MONTHS, TASK_CATEGORIES } from './data/gardenMonths';
import type { GardenStoreState, Season, TaskCategory, ThemeMode } from './types';
import {
  addCustomTask,
  loadGardenStore,
  removeCustomTask,
  resetMonthChecked,
  saveGardenStore,
  setThemeMode,
  toggleTaskChecked,
  updateMonthNote,
  yearMonthKey,
} from './utils/storage';

type StatusFilter = 'all' | 'todo' | 'done';

function SeasonIcon({ season }: { season: Season }) {
  switch (season) {
    case 'Winter':
      return <Snowflake size={14} />;
    case 'Spring':
      return <Sprout size={14} />;
    case 'Summer':
      return <Sun size={14} />;
    case 'Autumn':
      return <CloudSun size={14} />;
  }
}

export function App() {
  const now = new Date();
  const currentMonthIndex = now.getMonth();
  const currentYear = now.getFullYear();

  const [store, setStore] = useState<GardenStoreState>(() => loadGardenStore());
  const [selectedYear, setSelectedYear] = useState<number>(currentYear);
  const [selectedMonth, setSelectedMonth] = useState<number>(currentMonthIndex);
  const [categoryFilter, setCategoryFilter] = useState<TaskCategory | 'All'>('All');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState<TaskCategory>('Fruit & Veg');
  const [saveNotice, setSaveNotice] = useState<string>('Saved locally');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Persist store changes immediately whenever state updates
  useEffect(() => {
    const ok = saveGardenStore(store);
    setSaveNotice(ok ? 'Saved to this browser' : 'Storage unavailable in this browser');
  }, [store]);

  // Apply theme attribute to document root
  useEffect(() => {
    const root = document.documentElement;
    if (store.theme === 'system') {
      root.removeAttribute('data-theme');
    } else {
      root.setAttribute('data-theme', store.theme);
    }
  }, [store.theme]);

  const monthData = GARDEN_MONTHS[selectedMonth];
  const customTasks = store.customTasksByMonth[selectedMonth] ?? [];
  const checkedIds = store.checkedByYearMonth[yearMonthKey(selectedYear, selectedMonth)] ?? [];

  const allMonthTasks = useMemo(() => {
    const builtIn = monthData.tasks.map((t) => ({ ...t, isCustom: false as const }));
    const custom = customTasks.map((t) => ({
      id: t.id,
      title: t.title,
      detail: 'Personal garden job added by you.',
      category: t.category,
      priority: 'Routine' as const,
      isCustom: true as const,
    }));
    return [...builtIn, ...custom];
  }, [monthData.tasks, customTasks]);

  const filteredTasks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allMonthTasks.filter((task) => {
      if (categoryFilter !== 'All' && task.category !== categoryFilter) return false;
      const isDone = checkedIds.includes(task.id);
      if (statusFilter === 'todo' && isDone) return false;
      if (statusFilter === 'done' && !isDone) return false;
      if (q && !task.title.toLowerCase().includes(q) && !task.detail.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [allMonthTasks, categoryFilter, statusFilter, searchQuery, checkedIds]);

  const monthDoneCount = allMonthTasks.filter((t) => checkedIds.includes(t.id)).length;

  const annualStats = useMemo(() => {
    let total = 0;
    let done = 0;
    for (const m of GARDEN_MONTHS) {
      const mCustom = store.customTasksByMonth[m.index] ?? [];
      const mChecked = store.checkedByYearMonth[yearMonthKey(selectedYear, m.index)] ?? [];
      const validIds = new Set([...m.tasks.map((t) => t.id), ...mCustom.map((t) => t.id)]);
      total += validIds.size;
      done += mChecked.filter((id) => validIds.has(id)).length;
    }
    return {
      total,
      done,
      pct: total > 0 ? Math.round((done / total) * 100) : 0,
    };
  }, [store.checkedByYearMonth, store.customTasksByMonth, selectedYear]);

  function handleToggleCheck(taskId: string) {
    setStore((prev) => toggleTaskChecked(prev, selectedYear, selectedMonth, taskId));
  }

  function handleAddCustomTask(e: React.FormEvent) {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    setStore((prev) => addCustomTask(prev, selectedMonth, newTaskTitle, newTaskCategory));
    setNewTaskTitle('');
  }

  function handleCycleTheme() {
    const order: ThemeMode[] = ['system', 'light', 'dark'];
    const next = order[(order.indexOf(store.theme) + 1) % order.length];
    setStore((prev) => setThemeMode(prev, next));
  }

  function handleExportBackup() {
    const blob = new Blob([JSON.stringify(store, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `my-garden-year-backup-${selectedYear}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleImportBackup(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as Partial<GardenStoreState>;
        if (parsed && parsed.version === 1) {
          setStore({
            version: 1,
            checkedByYearMonth: parsed.checkedByYearMonth ?? {},
            customTasksByMonth: parsed.customTasksByMonth ?? {},
            notesByMonth: parsed.notesByMonth ?? {},
            theme: parsed.theme ?? 'system',
          });
        }
      } catch {
        setSaveNotice('Could not read backup file');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon" aria-hidden="true">
            <Flower2 size={20} />
          </div>
          <div>
            <h1>My Garden Year</h1>
            <div className="brand-sub">UK month-by-month planner • RHS-verified guidance</div>
          </div>
        </div>

        <div className="topbar-controls">
          <div className="year-picker" aria-label="Select year">
            <button
              type="button"
              onClick={() => setSelectedYear((y) => y - 1)}
              aria-label="Previous year"
            >
              <ChevronLeft size={16} />
            </button>
            <span>{selectedYear}</span>
            <button
              type="button"
              onClick={() => setSelectedYear((y) => y + 1)}
              aria-label="Next year"
            >
              <ChevronRight size={16} />
            </button>
          </div>

          <button type="button" className="icon-btn" onClick={handleCycleTheme} title="Switch theme">
            <Moon size={15} />
            <span>Theme: {store.theme}</span>
          </button>

          <button type="button" className="icon-btn" onClick={handleExportBackup}>
            <Download size={15} />
            <span>Export</span>
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload size={15} />
            <span>Import</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            hidden
            onChange={handleImportBackup}
          />
        </div>
      </header>

      <section className="annual-bar" aria-label="Annual progress">
        <div>
          <strong>{selectedYear} progress:</strong> {annualStats.done} of {annualStats.total} jobs
          completed ({annualStats.pct}%)
        </div>
        <div className="annual-bar-track" aria-hidden="true">
          <div className="annual-bar-fill" style={{ width: `${annualStats.pct}%` }} />
        </div>
      </section>

      <nav className="month-grid" aria-label="Months of the year">
        {GARDEN_MONTHS.map((m) => {
          const mCustom = store.customTasksByMonth[m.index] ?? [];
          const mTotal = m.tasks.length + mCustom.length;
          const mChecked = store.checkedByYearMonth[yearMonthKey(selectedYear, m.index)] ?? [];
          const validIds = new Set([...m.tasks.map((t) => t.id), ...mCustom.map((t) => t.id)]);
          const mDone = mChecked.filter((id) => validIds.has(id)).length;
          const isCurrentCalendarMonth =
            selectedYear === currentYear && m.index === currentMonthIndex;

          return (
            <button
              key={m.index}
              type="button"
              className="month-btn"
              aria-pressed={m.index === selectedMonth}
              onClick={() => {
                setSelectedMonth(m.index);
                setCategoryFilter('All');
                setSearchQuery('');
              }}
            >
              <span className="month-btn-top">
                <span>{m.shortName}</span>
                {isCurrentCalendarMonth && <span className="now-dot" title="Current month" />}
              </span>
              <span className="month-btn-meta">
                {mDone}/{mTotal} done
              </span>
            </button>
          );
        })}
      </nav>

      <section className="hero-card">
        <div className="hero-top">
          <div>
            <span className="season-pill">
              <SeasonIcon season={monthData.season} />
              {monthData.season} • RHS Verified
            </span>
            <h2 className="hero-title">{monthData.name}</h2>
            <p className="hero-tagline">{monthData.tagline}</p>
          </div>

          <a
            className="rhs-link"
            href={monthData.rhsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>RHS {monthData.name} advice</span>
            <ExternalLink size={15} />
          </a>
        </div>

        <div className="weather-tip">
          <CloudSun size={18} style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            <strong>UK seasonal watchout:</strong> {monthData.weatherTip}
          </div>
        </div>

        <div className="hero-progress">
          <span aria-live="polite">
            <strong>{monthDoneCount}</strong> of <strong>{allMonthTasks.length}</strong> jobs done
            for {monthData.name} {selectedYear}
          </span>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span className="save-badge">
              <CheckCircle2 size={15} />
              {saveNotice}
            </span>
            {monthDoneCount > 0 && (
              <button
                type="button"
                className="icon-btn"
                onClick={() =>
                  setStore((prev) => resetMonthChecked(prev, selectedYear, selectedMonth))
                }
              >
                <RotateCcw size={14} />
                <span>Reset month</span>
              </button>
            )}
          </div>
        </div>
      </section>

      <div className="controls-bar">
        <div className="filter-pills" role="group" aria-label="Filter by category">
          <button
            type="button"
            className="pill-btn"
            aria-pressed={categoryFilter === 'All'}
            onClick={() => setCategoryFilter('All')}
          >
            All
          </button>
          {TASK_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className="pill-btn"
              aria-pressed={categoryFilter === cat}
              onClick={() => setCategoryFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <div className="filter-pills" role="group" aria-label="Filter by completion">
            {(['all', 'todo', 'done'] as StatusFilter[]).map((status) => (
              <button
                key={status}
                type="button"
                className="pill-btn"
                aria-pressed={statusFilter === status}
                onClick={() => setStatusFilter(status)}
              >
                {status === 'all' ? 'All' : status === 'todo' ? 'To do' : 'Done'}
              </button>
            ))}
          </div>

          <div className="search-wrap">
            <Search size={15} />
            <input
              type="search"
              className="search-input"
              placeholder="Filter jobs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Filter jobs"
            />
          </div>
        </div>
      </div>

      <ul className="task-list">
        {filteredTasks.length === 0 ? (
          <li className="empty-state">No jobs match the current filter.</li>
        ) : (
          filteredTasks.map((task) => {
            const isChecked = checkedIds.includes(task.id);
            return (
              <li key={task.id} className={`task-item ${isChecked ? 'is-done' : ''}`}>
                <div className="task-row">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={isChecked}
                    aria-label={task.title}
                    className={`check-btn ${isChecked ? 'checked' : ''}`}
                    onClick={() => handleToggleCheck(task.id)}
                  >
                    {isChecked && <Check size={15} strokeWidth={3} />}
                  </button>

                  <div className="task-body">
                    <div className="task-header">
                      <span
                        className="task-title"
                        onClick={() => handleToggleCheck(task.id)}
                      >
                        {task.title}
                      </span>
                      <span className="cat-badge">{task.category}</span>
                      {task.priority === 'Key' && <span className="key-badge">Key job</span>}
                      {task.isCustom && <span className="cat-badge">My job</span>}
                    </div>
                    <p className="task-detail">{task.detail}</p>
                  </div>

                  {task.isCustom && (
                    <button
                      type="button"
                      className="delete-custom-btn"
                      aria-label={`Delete ${task.title}`}
                      onClick={() =>
                        setStore((prev) => removeCustomTask(prev, selectedMonth, task.id))
                      }
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              </li>
            );
          })
        )}
      </ul>

      <form className="add-task-form" onSubmit={handleAddCustomTask}>
        <input
          type="text"
          placeholder={`Add your own job for ${monthData.name}...`}
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
          aria-label="Add custom garden job"
        />
        <select
          value={newTaskCategory}
          onChange={(e) => setNewTaskCategory(e.target.value as TaskCategory)}
          aria-label="Category for custom job"
        >
          {TASK_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <button type="submit" className="primary-btn" disabled={!newTaskTitle.trim()}>
          <Plus size={16} />
          <span>Add job</span>
        </button>
      </form>

      <section className="notes-card">
        <div className="notes-header">
          <label htmlFor="month-notes">
            <StickyNote size={17} />
            <span>My {monthData.name} garden notes</span>
          </label>
          <span className="brand-sub">Auto-saved across years</span>
        </div>
        <textarea
          id="month-notes"
          placeholder={`Record varieties sown, frost dates, or reminders for ${monthData.name}...`}
          value={store.notesByMonth[selectedMonth] ?? ''}
          onChange={(e) =>
            setStore((prev) => updateMonthNote(prev, selectedMonth, e.target.value))
          }
        />
      </section>
    </div>
  );
}

export default App;
