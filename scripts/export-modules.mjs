// npm run modules — writes every course of src/lib/courses.ts to modules/<id>.json, plus modules/index.json (the catalog
// the app downloads from GitHub). Run it after changing a course, then commit and push modules/.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { builtInCourses, toModule } from '../src/lib/courses.ts';

const dir = new URL('../modules/', import.meta.url);
mkdirSync(dir, { recursive: true });
for (const f of readdirSync(dir)) rmSync(new URL(f, dir)); // removed courses disappear from the catalog
const index = builtInCourses.map((course) => {
  const { module, entry } = toModule(course);
  writeFileSync(new URL(`${course.id}.json`, dir), JSON.stringify(module));
  return entry;
});
writeFileSync(new URL('index.json', dir), JSON.stringify(index, null, 1));
console.log(`${index.length} modules written to modules/`);
