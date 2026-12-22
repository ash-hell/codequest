// Exercices de code : construit la page qui exécute le code de l'élève puis les tests.
// La page tourne isolée (WebView sur téléphone, iframe sur PC) : une boucle infinie ne bloque pas l'app.
// JS / JSX / Three.js : dans la page. Python : Pyodide (téléchargé au premier usage). Rust : play.rust-lang.org.
import { transform } from 'sucrase';
import type { CodeStep } from './types';

/** Au-delà, on considère que le code ne s'arrête pas (Python : premier téléchargement de Pyodide + pandas). */
export const TIMEOUT_MS: Record<CodeStep['lang'], number> = {
  js: 8_000, jsx: 8_000, three: 30_000, python: 180_000, rust: 60_000,
};
const THREE_URL = 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';
const PYODIDE_URL = 'https://cdn.jsdelivr.net/pyodide/v0.27.2/full/';
const RUST_URL = 'https://play.rust-lang.org/execute';

/** Le clavier du téléphone met des guillemets typographiques et des espaces insécables : on les remet droits. */
export const normalizeCode = (s: string) =>
  s.replace(/[“”«»]/g, '"').replace(/[‘’]/g, "'").replace(/[  ]/g, ' ');

// En chaîne (pas en fonctions) : Hermes ne garde pas le source des fonctions, et npm test réutilise ce même code.
export const JS_HARNESS = `
const AsyncFunction = (async () => {}).constructor;
function show(v) { return typeof v === 'string' ? JSON.stringify(v) : v === undefined ? 'undefined' : fmt(v); }
function fmt(v) {
  if (typeof v === 'string') return v;
  if (typeof v === 'function') return '[Function ' + (v.name || 'anonymous') + ']';
  try { return JSON.stringify(v); } catch (e) { return String(v); }
}
// Mini React : createElement et rendu en HTML, assez pour tester des composants simples.
const Fragment = Symbol('Fragment');
function createElement(type, props) {
  const children = Array.prototype.slice.call(arguments, 2).flat(Infinity);
  return { type: type, props: Object.assign({}, props, { children: children }) };
}
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function render(el) {
  if (el == null || el === false || el === true) return '';
  if (Array.isArray(el)) return el.map(render).join('');
  if (typeof el !== 'object') return esc(el);
  const type = el.type, props = el.props;
  if (type === Fragment) return render(props.children);
  if (typeof type === 'function') return render(type(props));
  const attrs = Object.keys(props)
    .filter((k) => k !== 'children' && k !== 'key' && typeof props[k] !== 'function' && props[k] != null && props[k] !== false)
    .map((k) => ' ' + (k === 'className' ? 'class' : k) + '="' + esc(props[k]) + '"').join('');
  return '<' + type + attrs + '>' + render(props.children) + '</' + type + '>';
}
const React = {
  createElement: createElement, Fragment: Fragment,
  useState: (v) => [typeof v === 'function' ? v() : v, () => {}],
  useEffect: () => {},
};

async function runProgram(body, THREE) {
  const lines = [];
  const log = function () { lines.push({ kind: 'log', text: Array.prototype.map.call(arguments, fmt).join(' ') }); };
  const console = { log: log, info: log, warn: log, error: log };
  const check = (ok, msg) => { lines.push({ kind: ok ? 'pass' : 'fail', text: msg }); };
  // like check, but says what was expected and what the code produced
  const expect = (actual, expected, msg) => {
    const same = typeof expected === 'object' && expected !== null ? JSON.stringify(actual) === JSON.stringify(expected) : Object.is(actual, expected);
    lines.push(same ? { kind: 'pass', text: msg } : { kind: 'fail', text: msg + ' — expected ' + show(expected) + ', got ' + show(actual) });
  };
  let value, failed = false;
  try {
    value = await new AsyncFunction('console', 'check', 'expect', 'React', 'render', 'THREE', body)(console, check, expect, React, render, THREE);
  } catch (e) {
    lines.push({ kind: 'error', text: (e && e.name ? e.name + ': ' : '') + (e && e.message ? e.message : String(e)) });
    failed = true;
  }
  return { ok: !failed && lines.some((l) => l.kind === 'pass') && !lines.some((l) => l.kind === 'fail'), lines: lines, value: value };
}

// Python et Rust affichent « ✓ message » / « ✗ message » (fonction check du prélude).
function parseOutput(stdout, error) {
  const lines = stdout.split('\\n').filter((t) => t.trim() !== '').map((t) =>
    t.indexOf('✓ ') === 0 ? { kind: 'pass', text: t.slice(2) }
    : t.indexOf('✗ ') === 0 ? { kind: 'fail', text: t.slice(2) }
    : { kind: 'log', text: t });
  if (error) lines.push({ kind: 'error', text: error });
  return { ok: !error && lines.some((l) => l.kind === 'pass') && !lines.some((l) => l.kind === 'fail'), lines: lines };
}
`;

const PY_PRELUDE = `def check(ok, msg):
    print(("✓ " if ok else "✗ ") + str(msg))

def expect(actual, expected, msg):
    try:
        same = bool(actual == expected)
    except Exception:
        same = False
    print("✓ " + str(msg) if same else "✗ " + str(msg) + " — expected " + repr(expected) + ", got " + repr(actual))
`;
// Placé après le code de l'élève : l'ordre n'importe pas en Rust et les numéros de ligne des erreurs restent justes.
const RUST_PRELUDE = `
#[allow(dead_code)]
fn check(ok: bool, msg: &str) { println!("{} {}", if ok { "✓" } else { "✗" }, msg); }
`;

/** Corps de fonction exécuté pour js / jsx / three. Three.js : renvoie la scène pour l'aperçu. */
export function jsBody(step: CodeStep, code: string) {
  // tests dans un bloc : leurs variables ne gênent pas celles de l'élève
  let src = normalizeCode(code) + '\n;\n{\n' + step.tests + '\n}';
  if (step.lang === 'three') {
    src += '\n;return typeof scene === "undefined" ? undefined : { scene, camera: typeof camera === "undefined" ? undefined : camera };';
  }
  return step.lang === 'jsx' ? transform(src, { transforms: ['jsx'], production: true }).code : src;
}

export const pythonProgram = (step: CodeStep, code: string) => PY_PRELUDE + normalizeCode(code) + '\n' + step.tests;
export const rustProgram = (step: CodeStep, code: string) => normalizeCode(code) + '\n' + step.tests + RUST_PRELUDE;

const embed = (s: string) => JSON.stringify(s).replace(/</g, '\\u003c');

function langScript(step: CodeStep, code: string) {
  if (step.lang === 'python') {
    return `
line('info', 'Loading Python… (the first time can take up to a minute)');
const { loadPyodide } = await import(${embed(PYODIDE_URL + 'pyodide.mjs')});
const py = await loadPyodide({ indexURL: ${embed(PYODIDE_URL)} });
const SRC = ${embed(pythonProgram(step, code))};
const out = [];
py.setStdout({ batched: (t) => out.push(t) });
await py.loadPackagesFromImports(SRC);
let error = null;
try { await py.runPythonAsync(SRC); } catch (e) { error = String(e.message).trim().split('\\n').pop(); }
document.getElementById('out').textContent = '';
const r = parseOutput(out.join('\\n'), error);`;
  }
  if (step.lang === 'rust') {
    return `
line('info', 'Compiling on play.rust-lang.org…');
const res = await fetch(${embed(RUST_URL)}, {
  method: 'POST', headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ channel: 'stable', mode: 'debug', edition: '2021', crateType: 'bin', tests: false, backtrace: false, code: ${embed(rustProgram(step, code))} }),
});
const j = await res.json();
const error = j.success ? null : (j.stderr || '').split('\\n').filter((l) => !/^\\s*(Compiling|Finished|Running) /.test(l)).join('\\n').trim() || j.exitDetail || j.error;
document.getElementById('out').textContent = '';
const r = parseOutput(j.stdout || '', error);`;
  }
  let body: string;
  try {
    body = jsBody(step, code);
  } catch (e) { // erreur de syntaxe JSX : on l'affiche comme une erreur d'exécution
    body = `throw new SyntaxError(${embed(String((e as Error).message))});`;
  }
  return `
const THREE = ${step.lang === 'three'} ? await import(${embed(THREE_URL)}) : undefined;
const r = await runProgram(${embed(body)}, THREE);
if (THREE && r.value && r.value.scene) setTimeout(() => {
  try { // aperçu 3D (ignoré si WebGL indisponible)
    const canvas = document.createElement('canvas');
    document.body.appendChild(canvas);
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    let cam = r.value.camera;
    if (!cam) { cam = new THREE.PerspectiveCamera(75, canvas.clientWidth / canvas.clientHeight, 0.1, 100); cam.position.z = 5; }
    renderer.setAnimationLoop(() => renderer.render(r.value.scene, cam));
  } catch (e) {}
});`;
}

/** Standalone page: runs the code, shows the output and sends {"ok", "lines"} to the app. */
export function sandboxHtml(step: CodeStep, code: string) {
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<style>body{margin:0;padding:10px;background:#1e1e1e;color:#e5e5e5;font:13px/1.5 Menlo,Consolas,monospace;white-space:pre-wrap;word-break:break-word}
.pass{color:#5fd068}.fail,.error{color:#ff6b6b}.info{color:#8e8e93}canvas{display:block;width:100%;height:200px;border-radius:8px;margin-top:8px}</style>
</head><body><div id="out"></div><script>
var shown = []; // sent to the app, which explains the errors
function line(kind, text) {
  if (kind !== 'info') shown.push({ kind: kind, text: text });
  var d = document.createElement('div');
  d.className = kind;
  d.textContent = (kind === 'pass' ? '✓ ' : kind === 'fail' ? '✗ ' : '') + text;
  document.getElementById('out').appendChild(d);
}
function done(ok) {
  line('info', ok ? '— All tests pass.' : '— Not yet: fix your code and run it again.');
  window.ReactNativeWebView.postMessage(JSON.stringify({ ok: ok, lines: shown }));
}
</script><script type="module">
${JS_HARNESS}
try {
${langScript(step, code)}
  r.lines.forEach((l) => line(l.kind, l.text));
  done(r.ok);
} catch (e) {
  line('error', 'Could not run: ' + (e && e.message ? e.message : e) + ' (internet connection?)');
  done(false);
}
</script></body></html>`;
}
