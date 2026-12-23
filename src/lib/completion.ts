// Code completion for the exercise editor, like a small IDE: snippets (for loops, functions…),
// keywords, methods after a ".", and the names already used in the code.
// "$0" in an insert marks where the cursor goes.
import type { CodeStep } from './types';

export type Suggestion = { label: string; insert: string; detail?: string };
type Lang = CodeStep['lang'];
type Snippet = [trigger: string, label: string, insert: string];

const JS_SNIPPETS: Snippet[] = [
  ['for', 'for (let i…)', 'for (let i = 0; i < $0; i++) {\n  \n}'],
  ['for', 'for…of', 'for (const item of $0) {\n  \n}'],
  ['if', 'if', 'if ($0) {\n  \n}'],
  ['else', 'else', 'else {\n  $0\n}'],
  ['while', 'while', 'while ($0) {\n  \n}'],
  ['function', 'function', 'function $0() {\n  \n}'],
  ['async', 'async function', 'async function $0() {\n  \n}'],
  ['try', 'try…catch', 'try {\n  $0\n} catch (e) {\n  \n}'],
  ['return', 'return', 'return $0;'],
  ['const', 'const', 'const $0 = '],
  ['let', 'let', 'let $0 = '],
  ['console', 'console.log', 'console.log($0);'],
  ['log', 'console.log', 'console.log($0);'],
  ['new', 'new Promise', 'new Promise((resolve) => $0)'],
  ['await', 'await', 'await $0'],
  ['arrow', '() => {}', '($0) => {\n  \n}'],
];
const JSX_SNIPPETS: Snippet[] = [
  ['function', 'component', 'function $0() {\n  return (\n    <div></div>\n  );\n}'],
  ['return', 'return (JSX)', 'return (\n  $0\n);'],
  ['useState', 'useState', 'const [$0, setValue] = React.useState();'],
  ['useEffect', 'useEffect', 'React.useEffect(() => {\n  $0\n}, []);'],
  ['className', 'className', 'className="$0"'],
  ['key', 'key', 'key={$0}'],
];
const PY_SNIPPETS: Snippet[] = [
  ['for', 'for … in', 'for item in $0:\n    '],
  ['for', 'for i in range', 'for i in range($0):\n    '],
  ['if', 'if', 'if $0:\n    '],
  ['elif', 'elif', 'elif $0:\n    '],
  ['else', 'else', 'else:\n    $0'],
  ['while', 'while', 'while $0:\n    '],
  ['def', 'def', 'def $0():\n    '],
  ['return', 'return', 'return $0'],
  ['yield', 'yield', 'yield $0'],
  ['try', 'try…except', 'try:\n    $0\nexcept Exception as e:\n    '],
  ['import', 'import pandas', 'import pandas as pd'],
  ['import', 'import numpy', 'import numpy as np'],
  ['print', 'print', 'print($0)'],
  ['len', 'len', 'len($0)'],
  ['range', 'range', 'range($0)'],
  ['lambda', 'lambda', 'lambda x: $0'],
];
const RUST_SNIPPETS: Snippet[] = [
  ['fn', 'fn', 'fn $0() {\n    \n}'],
  ['fn', 'fn -> type', 'fn $0() -> i32 {\n    \n}'],
  ['for', 'for … in', 'for item in $0 {\n    \n}'],
  ['for', 'for i in 0..n', 'for i in 0..$0 {\n    \n}'],
  ['if', 'if', 'if $0 {\n    \n}'],
  ['else', 'else', 'else {\n    $0\n}'],
  ['while', 'while', 'while $0 {\n    \n}'],
  ['loop', 'loop', 'loop {\n    $0\n}'],
  ['match', 'match', 'match $0 {\n    Some(x) => x,\n    None => 0,\n}'],
  ['impl', 'impl', 'impl $0 {\n    \n}'],
  ['struct', 'struct', 'struct $0 {\n    \n}'],
  ['let', 'let', 'let $0 = '],
  ['let', 'let mut', 'let mut $0 = '],
  ['return', 'return', 'return $0;'],
  ['println', 'println!', 'println!("{}", $0);'],
  ['vec', 'vec!', 'vec![$0]'],
  ['String', 'String::from', 'String::from("$0")'],
  ['Some', 'Some', 'Some($0)'],
  ['Ok', 'Ok', 'Ok($0)'],
  ['Err', 'Err', 'Err($0)'],
  ['use', 'use HashMap', 'use std::collections::HashMap;'],
];

const HLSL_SNIPPETS: Snippet[] = [
  ['float4', 'pixel shader', 'float4 main(float2 uv : TEXCOORD) : SV_Target\n{\n    $0\n}'],
  ['float', 'function', 'float $0(float x)\n{\n    return x;\n}'],
  ['for', 'for (int i…)', 'for (int i = 0; i < $0; i++)\n{\n    \n}'],
  ['if', 'if', 'if ($0)\n{\n    \n}'],
  ['return', 'return float4', 'return float4($0, 1);'],
  ['static', 'static const', 'static const float $0 = '],
];

const KEYWORDS: Record<Lang, string[]> = {
  js: ['true', 'false', 'null', 'undefined', 'typeof', 'break', 'continue', 'Number', 'String', 'Object', 'Math', 'JSON', 'Promise', 'Array', 'setTimeout', 'setInterval', 'clearInterval'],
  jsx: [],
  three: ['THREE'],
  python: ['True', 'False', 'None', 'and', 'or', 'not', 'in', 'is', 'pass', 'break', 'continue', 'isinstance', 'list', 'dict', 'str', 'int', 'float', 'sum', 'sorted', 'enumerate', 'zip'],
  hlsl: ['float', 'float2', 'float3', 'float4', 'float2x2', 'return', 'saturate', 'lerp', 'smoothstep', 'step', 'length', 'distance',
    'dot', 'normalize', 'frac', 'floor', 'abs', 'sin', 'cos', 'pow', 'max', 'min', 'clamp', 'mul', 'fmod', 'atan2', 'static', 'const', 'TEXCOORD', 'SV_Target'],
  rust: ['mut', 'pub', 'self', 'Self', 'true', 'false', 'None', 'Vec', 'String', 'HashMap', 'Option', 'Result', 'i32', 'u32', 'u64', 'u8', 'f64', 'usize', 'bool', 'str'],
  cpp: ['const', 'auto', 'return', 'true', 'false', 'nullptr', 'class', 'struct', 'public', 'private', 'protected', 'virtual', 'override',
    'static', 'int', 'float', 'double', 'bool', 'void', 'std::string', 'std::vector', 'std::unique_ptr', 'std::make_unique', 'std::shared_ptr', 'template', 'typename'],
};
const CPP_SNIPPETS: [string, string, string][] = [
  ['for', 'for (int i = 0; i < n; ++i)', 'for (int i = 0; i < $0; ++i) {\n}'],
  ['for', 'for (auto& x : list)', 'for (const auto& $0 : ) {\n}'],
  ['if', 'if (…) { }', 'if ($0) {\n}'],
  ['class', 'class Name { public: … };', 'class $0 {\npublic:\n};'],
  ['struct', 'struct Name { … };', 'struct $0 {\n};'],
  ['return', 'return …;', 'return $0;'],
];
const CPP_MEMBERS = ['size()', 'push_back($0)', 'emplace_back($0)', 'begin()', 'end()', 'empty()', 'clear()', 'get()', 'reset()', 'length()', 'substr($0)', 'find($0)', 'at($0)'];

const JS_MEMBERS = [
  'map((x) => $0)', 'filter((x) => $0)', 'reduce((acc, x) => $0, 0)', 'find((x) => $0)', 'some((x) => $0)', 'every((x) => $0)',
  'forEach((x) => $0)', 'sort((a, b) => $0)', 'includes($0)', 'push($0)', 'join($0)', 'split($0)', 'slice($0)', 'length',
  'toUpperCase()', 'toLowerCase()', 'trim()', 'startsWith($0)', 'endsWith($0)', 'replace($0)', 'replaceAll($0)', 'indexOf($0)',
  'then(($0) => )', 'toFixed($0)',
];
const OBJECT_MEMBERS: Record<string, string[]> = {
  Object: ['keys($0)', 'values($0)', 'entries($0)', 'fromEntries($0)'],
  Math: ['floor($0)', 'round($0)', 'max($0)', 'min($0)', 'abs($0)', 'sqrt($0)', 'random()', 'sin($0)', 'cos($0)', 'PI'],
  JSON: ['stringify($0)', 'parse($0)'],
  Promise: ['all($0)', 'resolve($0)'],
  console: ['log($0)'],
  React: ['useState($0)', 'useEffect(() => {\n  $0\n}, [])'],
  THREE: [
    'Scene()', 'PerspectiveCamera(75, 1, 0.1, 100)', 'Mesh($0)', 'BoxGeometry(1, 1, 1)', 'SphereGeometry(1, 32, 16)',
    'CylinderGeometry(0.5, 0.5, 1)', 'PlaneGeometry(10, 10)', 'MeshStandardMaterial({ color: "$0" })', 'MeshNormalMaterial()',
    'MeshBasicMaterial({ color: "$0" })', 'AmbientLight("white", $0)', 'DirectionalLight("white", $0)', 'PointLight("white", $0)',
    'Group()', 'Object3D()', 'Color("$0")', 'Vector3($0)', 'Clock()', 'MathUtils.degToRad($0)',
  ],
  pd: ['DataFrame({$0})', 'read_csv($0)', 'to_datetime($0)', 'to_numeric($0)', 'concat([$0])', 'Series($0)'],
  np: ['where($0)', 'array([$0])', 'mean($0)', 'arange($0)'],
};
const THREE_MEMBERS = [
  'position', 'rotation', 'scale', 'add($0)', 'set($0)', 'lookAt($0)', 'children', 'background', 'castShadow', 'receiveShadow',
  'intensity', 'geometry', 'material', 'aspect', 'updateProjectionMatrix()', 'getWorldPosition(new THREE.Vector3())',
];
const PY_MEMBERS = [
  'groupby("$0")', 'sort_values("$0")', 'fillna($0)', 'isna()', 'dropna($0)', 'sum()', 'mean()', 'median()', 'count()',
  'head($0)', 'value_counts()', 'astype("$0")', 'query("$0")', 'agg($0)', 'copy()', 'loc[$0]', 'columns', 'shape', 'dtype',
  'memory_usage(deep=True)', 'round($0)', 'tolist()', 'append($0)', 'split($0)', 'join($0)', 'items()', 'keys()', 'values()',
  'lower()', 'upper()', 'strip()', 'startswith($0)',
];
const RUST_MEMBERS = [
  'iter()', 'map(|x| $0)', 'filter(|x| $0)', 'collect()', 'push($0)', 'push_str($0)', 'len()', 'is_empty()', 'get($0)',
  'unwrap()', 'unwrap_or($0)', 'to_string()', 'clone()', 'trim()', 'parse()', 'split_whitespace()', 'to_uppercase()',
  'entry($0)', 'or_insert($0)', 'contains($0)', 'insert($0)', 'abs()', 'map_err(|_| $0)', 'chars()', 'next()', 'is_err()',
];
const HLSL_MEMBERS = ['x', 'y', 'z', 'w', 'xy', 'xyz', 'rgb', 'r', 'g', 'b', 'a'];
const RUST_PATHS: Record<string, string[]> = {
  String: ['new()', 'from("$0")'],
  HashMap: ['new()'],
  Vec: ['new()', 'with_capacity($0)'],
};

const name = (insert: string) => insert.replace(/[({[<"|].*$/s, '');

/** Suggestions for the word being typed at `cursor`; `from` is where that word starts. */
export function suggest(lang: Lang, code: string, cursor: number): { from: number; items: Suggestion[] } {
  const before = code.slice(0, cursor);
  const word = /[A-Za-z_][A-Za-z0-9_]*$/.exec(before)?.[0] ?? '';
  const from = cursor - word.length;
  const lower = word.toLowerCase();
  const starts = (s: string) => s.toLowerCase().startsWith(lower);

  // after "obj." or "Type::": methods and properties
  const access = /([A-Za-z_][A-Za-z0-9_]*)?\s*(\.|::)$/.exec(before.slice(0, from));
  if (access) {
    const owner = access[1] ?? '';
    const list = access[2] === '::' ? RUST_PATHS[owner] ?? []
      : OBJECT_MEMBERS[owner] ?? (lang === 'python' ? PY_MEMBERS : lang === 'rust' ? RUST_MEMBERS : lang === 'cpp' ? CPP_MEMBERS : lang === 'hlsl' ? HLSL_MEMBERS
        : lang === 'three' ? [...THREE_MEMBERS, ...JS_MEMBERS] : JS_MEMBERS);
    const items = list.filter((m) => starts(name(m))).map((m) => ({ label: name(m), insert: m, detail: m.replace('$0', '…') }));
    return { from, items: items.slice(0, 8) };
  }
  if (!word) return { from, items: [] };

  const snippets = lang === 'python' ? PY_SNIPPETS : lang === 'rust' ? RUST_SNIPPETS : lang === 'cpp' ? CPP_SNIPPETS : lang === 'hlsl' ? HLSL_SNIPPETS
    : lang === 'jsx' ? [...JSX_SNIPPETS, ...JS_SNIPPETS] : JS_SNIPPETS;
  const keywords = lang === 'jsx' || lang === 'three' ? [...KEYWORDS.js, ...KEYWORDS[lang]] : KEYWORDS[lang];
  // names already in the code (variables, functions), except the word being typed
  const own = [...new Set(code.match(/[A-Za-z_][A-Za-z0-9_]{2,}/g) ?? [])].filter((w) => w !== word);

  const items: Suggestion[] = [];
  const seen = new Set<string>();
  const add = (s: Suggestion) => {
    if (seen.has(s.label)) return;
    seen.add(s.label);
    items.push(s);
  };
  for (const [trigger, label, insert] of snippets) {
    if (starts(trigger)) add({ label, insert, detail: insert.split('\n')[0].replace('$0', '…') });
  }
  for (const k of [...own, ...keywords]) if (starts(k) && k !== word) add({ label: k, insert: k });
  return { from, items: items.slice(0, 8) };
}

/** Replaces the typed word with the suggestion, keeps the current indentation, places the cursor at $0. */
export function applySuggestion(code: string, from: number, cursor: number, s: Suggestion) {
  const lineStart = code.lastIndexOf('\n', from - 1) + 1;
  const indent = /^[ \t]*/.exec(code.slice(lineStart))![0];
  const text = s.insert.replace(/\n/g, '\n' + indent);
  const at = text.indexOf('$0');
  const clean = text.replace('$0', '');
  const next = code.slice(0, from) + clean + code.slice(cursor);
  return { code: next, cursor: from + (at === -1 ? clean.length : at) };
}

/** Spots classic beginner mistakes that tests only report indirectly, to explain them after a failed run. */
export function commonMistake(lang: Lang, code: string): string | null {
  if (lang !== 'python' && lang !== 'rust' && lang !== 'cpp' && /["'][^"'\n]*\$\{[^}\n]*\}[^"'\n]*["']/.test(code)) {
    return '${...} only works between backticks ( ` ), not quotes. Write `Hello ${name}` with the ` key, first in the bar below.';
  }
  if (lang === 'python' && /^\s*(def|for|if|elif|else|while|try|except|with)\b[^:\n]*$/m.test(code)) {
    return 'In Python, a line starting with def, for, if, else, while… must end with a colon (:), and the next lines are indented.';
  }
  return null;
}
