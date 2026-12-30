export type Season = 'Winter' | 'Spring' | 'Summer' | 'Autumn';

export type TaskCategory =
  | 'Fruit & Veg'
  | 'Flowers & Bulbs'
  | 'Pruning & Trees'
  | 'Lawn & Soil'
  | 'Greenhouse & Tools'
  | 'Wildlife & Pond';

export interface GardenTask {
  id: string;
  title: string;
  detail: string;
  category: TaskCategory;
  priority?: 'Key' | 'Routine';
}

export interface CustomTask {
  id: string;
  title: string;
  category: TaskCategory;
  createdAt: string;
}

export interface MonthData {
  index: number;
  name: string;
  shortName: string;
  season: Season;
  tagline: string;
  weatherTip: string;
  rhsUrl: string;
  tasks: GardenTask[];
}

export type ThemeMode = 'system' | 'light' | 'dark';

export interface GardenStoreState {
  version: 1;
  checkedByYearMonth: Record<string, string[]>;
  customTasksByMonth: Record<number, CustomTask[]>;
  notesByMonth: Record<number, string>;
  theme: ThemeMode;
}
