// Downloadable course modules: the catalog and one JSON file per course, served from the app's public GitHub repo
// (written by scripts/export-modules.mjs). Installed modules are kept on the device by course-store.ts.
import type { Category, Course } from './types';

export const MODULES_URL = 'https://raw.githubusercontent.com/ash-hell/codequest/master/modules';

export type CatalogEntry = {
  id: string; title: string; tagline: string; icon: string; color: string; order: number;
  category: Category; language?: string; lessons: number; size: number; version: string;
};

async function getJson(path: string): Promise<unknown> {
  const res = await fetch(`${MODULES_URL}/${path}`, { cache: 'no-store' });
  if (!res.ok) throw new Error(`Download failed (HTTP ${res.status}). Check your connection and try again.`);
  return res.json();
}

export async function fetchCatalog() {
  const list = await getJson('index.json');
  if (!Array.isArray(list)) throw new Error('The course catalog is unreadable.');
  return list as CatalogEntry[];
}

export async function downloadModule(id: string): Promise<Course> {
  const c = (await getJson(`${encodeURIComponent(id)}.json`)) as Course;
  // a module comes from the network: check its shape before saving it
  if (!c || c.id !== id || !Array.isArray(c.units) || !c.units.every((u) => Array.isArray(u?.lessons))) {
    throw new Error(`The course “${id}” is damaged. Try again later.`);
  }
  return c;
}
