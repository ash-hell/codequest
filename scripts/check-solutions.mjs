// Vérifie les exercices Python et Rust : la solution passe, le code de départ échoue.
// Python : `python` local avec pandas (ou PYTHON=chemin). Rust : play.rust-lang.org (connexion nécessaire).
// C++: godbolt.org.
// Usage : node scripts/check-solutions.mjs [python|rust|cpp]
import { spawnSync } from 'node:child_process';
import { builtInCourses as courses } from '../src/lib/courses.ts';
import { CPP_ERROR, CPP_URL, cppProgram, cppRequest, JS_HARNESS, pythonProgram, rustProgram } from '../src/lib/runner.ts';

const { parseOutput, cppError } = new Function(JS_HARNESS + ';' + CPP_ERROR + '; return { parseOutput, cppError };')();
const only = process.argv[2];

function runPython(src) {
  const r = spawnSync(process.env.PYTHON ?? 'python', ['-X', 'utf8', '-c', src], { encoding: 'utf8', timeout: 20_000 }); // an infinite loop counts as a failure
  return parseOutput(r.stdout, r.status === 0 ? null : r.stderr.trim().split('\n').pop());
}

async function runRust(code) {
  const res = await fetch('https://play.rust-lang.org/execute', {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ channel: 'stable', mode: 'debug', edition: '2021', crateType: 'bin', tests: false, backtrace: false, code }),
  });
  const j = await res.json();
  return parseOutput(j.stdout ?? '', j.success ? null : j.stderr);
}

async function runCpp(source) {
  const res = await fetch(CPP_URL, {
    method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify(cppRequest(source)),
  });
  const j = await res.json();
  return parseOutput((j.stdout ?? []).map((x) => x.text).join('\n'), cppError(j));
}

let failures = 0;
for (const course of courses) for (const unit of course.units) for (const lesson of unit.lessons) {
  for (const step of lesson.steps) {
    if (step.type !== 'code' || !['python', 'rust', 'cpp'].includes(step.lang) || (only && only !== step.lang)) continue;
    const run = (code) => step.lang === 'python' ? runPython(pythonProgram(step, code))
      : step.lang === 'cpp' ? runCpp(cppProgram(step, code)) : runRust(rustProgram(step, code));
    const ok = await run(step.solution);
    const ko = await run(step.starter);
    const good = ok.ok && !ko.ok;
    if (!good) failures++;
    console.log(`${good ? '✓' : '✗'} ${lesson.id}`, good ? '' : JSON.stringify({ solution: ok.lines, starterPasses: ko.ok }));
  }
}
process.exit(failures ? 1 : 0);
