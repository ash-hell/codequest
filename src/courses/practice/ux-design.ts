import type { Practice } from './index';

// Small JavaScript exercises that turn the laws into numbers: Fitts, chunking, WCAG contrast.
const LAWS = 'https://lawsofux.com/';
const HIG = 'https://developer.apple.com/design/human-interface-guidelines/';

export default {
  'ux-1-1': {
    source: { title: 'Laws of UX – Fitts’s law', url: LAWS + 'fittss-law/' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `Write \`difficulty(distance, width)\`: Fitts's **index of difficulty**, \`log2(distance / width + 1)\`.

Then \`fasterTarget(a, b)\`: given two targets \`{ name, distance, width }\`, return the **name** of the easier one to hit.`,
        starter: `function difficulty(distance, width) {
  return distance / width;
}

function fasterTarget(a, b) {
  return a.name;
}`,
        tests: `expect(difficulty(30, 10), 2, "difficulty(30, 10): log2(4)")
expect(difficulty(70, 10), 3, "difficulty(70, 10): log2(8)")
expect(fasterTarget({ name: 'small', distance: 100, width: 10 }, { name: 'big', distance: 100, width: 44 }), 'big', "a bigger target is faster")
expect(fasterTarget({ name: 'near', distance: 20, width: 20 }, { name: 'far', distance: 300, width: 20 }), 'near', "a closer target is faster")`,
        concept: { title: 'Math.log2', text: '`Math.log2(x)` answers "2 to the power of what gives x?": `Math.log2(8)` is 3. The smaller the index of difficulty, the faster the target is to hit.', code: 'Math.log2(4);    // 2\nMath.log2(1);    // 0' },
        hint: 'return Math.log2(distance / width + 1); then compare difficulty(a.distance, a.width) with b’s.',
        solution: `function difficulty(distance, width) {
  return Math.log2(distance / width + 1);
}

function fasterTarget(a, b) {
  return difficulty(a.distance, a.width) <= difficulty(b.distance, b.width) ? a.name : b.name;
}`,
        explanation: 'Doubling the width removes about one "bit" of difficulty: big, close buttons win.',
      },
      {
        type: 'code', lang: 'js',
        prompt: `Write \`tooSmall(buttons)\`: from a list of \`{ label, width, height }\` (in points), return the **labels** of the buttons below Apple's minimum of **44 × 44 pt** (either side too small).`,
        starter: `const MIN_TARGET = 44;

function tooSmall(buttons) {
  return [];
}`,
        tests: `const buttons = [
  { label: 'Save', width: 120, height: 44 },
  { label: 'Close', width: 24, height: 24 },
  { label: 'Like', width: 44, height: 30 },
];
expect(tooSmall(buttons), ['Close', 'Like'], "Close and Like are too small")
expect(tooSmall([]), [], "no buttons, nothing to report")`,
        concept: { title: 'filter then map', text: '`filter` keeps the items that pass a test, `map` turns each kept item into what you want to return (here its label).', code: 'const names = people\n  .filter((p) => p.age < 18)\n  .map((p) => p.name);' },
        hint: 'return buttons.filter((b) => b.width < MIN_TARGET || b.height < MIN_TARGET).map((b) => b.label);',
        solution: `const MIN_TARGET = 44;

function tooSmall(buttons) {
  return buttons
    .filter((b) => b.width < MIN_TARGET || b.height < MIN_TARGET)
    .map((b) => b.label);
}`,
        explanation: 'A small icon can keep its look: enlarge the tappable area around it (hitSlop in React Native) instead.',
      },
    ],
  },
  'ux-1-2': {
    source: { title: 'Laws of UX – Chunking', url: LAWS + 'chunking/' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `Apply chunking: write \`chunk(text, size)\` that removes spaces from \`text\`, then splits it into groups of \`size\` characters separated by a space.

\`chunk("0612345678", 2)\` → \`"06 12 34 56 78"\``,
        starter: `function chunk(text, size) {
  return text;
}`,
        tests: `expect(chunk("0612345678", 2), "06 12 34 56 78", "phone number by 2")
expect(chunk("FR7630006000011234567890189", 4), "FR76 3000 6000 0112 3456 7890 189", "IBAN by 4")
expect(chunk("4970 1012 3456 7890", 4), "4970 1012 3456 7890", "spaces already there are not doubled")`,
        concept: { title: 'Slicing a string in steps', text: '`text.replaceAll(" ", "")` removes the spaces. A `for` loop that advances by `size` and takes `text.slice(i, i + size)` collects the groups; `join(" ")` puts them back together.', code: 'const parts = [];\nfor (let i = 0; i < s.length; i += 3) parts.push(s.slice(i, i + 3));\nparts.join("-");' },
        hint: 'const clean = text.replaceAll(" ", ""); loop i from 0 by size, push clean.slice(i, i + size), then join(" ").',
        solution: `function chunk(text, size) {
  const clean = text.replaceAll(' ', '');
  const groups = [];
  for (let i = 0; i < clean.length; i += size) groups.push(clean.slice(i, i + size));
  return groups.join(' ');
}`,
        explanation: 'Show chunked values, but accept what people type with or without spaces: clean the input first.',
      },
    ],
  },
  'ux-1-3': {
    source: { title: 'Laws of UX – Law of Proximity', url: LAWS + 'law-of-proximity/' },
  },
  'ux-1-4': {
    source: { title: 'Laws of UX – Doherty Threshold', url: LAWS + 'doherty-threshold/' },
  },
  'ux-2-1': {
    source: { title: 'Apple HIG – Layout', url: HIG + 'layout' },
  },
  'ux-2-2': {
    source: { title: 'Apple HIG – Accessibility', url: HIG + 'accessibility' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `Write \`luminance(hex)\`: the WCAG **relative luminance** of a color like \`"#FF8000"\`.

1. read the red, green and blue bytes and divide them by 255;
2. linearize each: \`c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4\`;
3. return \`0.2126 * r + 0.7152 * g + 0.0722 * b\`.`,
        starter: `function luminance(hex) {
  return 0;
}`,
        tests: `expectNear(luminance("#FFFFFF"), 1, "white is 1", 0.001)
expectNear(luminance("#000000"), 0, "black is 0", 0.001)
expectNear(luminance("#00FF00"), 0.7152, "pure green", 0.001)
expectNear(luminance("#767676"), 0.1812, "mid gray", 0.001)`,
        concept: { title: 'Reading hex colors', text: '`"#FF8000".slice(1, 3)` is `"FF"`; `parseInt("FF", 16)` turns it into 255. Do the same with `slice(3, 5)` and `slice(5, 7)` for green and blue.', code: 'const hex = "#1E90FF";\nconst red = parseInt(hex.slice(1, 3), 16);   // 30' },
        hint: 'const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map(lin); with lin = (c) => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4',
        solution: `const linear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => linear(parseInt(hex.slice(i, i + 2), 16) / 255));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}`,
        explanation: 'Green weighs the most: the eye is most sensitive to it, which is why yellow text on white is so hard to read.',
      },
      {
        type: 'code', lang: 'js',
        prompt: `\`luminance\` is given. Write \`contrast(a, b)\`: the ratio \`(lighter + 0.05) / (darker + 0.05)\`, whatever the order of \`a\` and \`b\`.

Then \`passesAA(text, background)\`: \`true\` if the contrast is at least **4.5**.`,
        starter: `const linear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => linear(parseInt(hex.slice(i, i + 2), 16) / 255));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a, b) {
  return (luminance(a) + 0.05) / (luminance(b) + 0.05);
}

function passesAA(text, background) {
  return true;
}`,
        tests: `expectNear(contrast("#000000", "#FFFFFF"), 21, "black on white is 21:1", 0.01)
expectNear(contrast("#FFFFFF", "#000000"), 21, "the order does not matter", 0.01)
expect(passesAA("#767676", "#FFFFFF"), true, "#767676 on white passes (4.54:1)")
expect(passesAA("#777777", "#FFFFFF"), false, "#777777 on white fails (4.48:1)")`,
        concept: { title: 'Lighter over darker', text: '`Math.max` and `Math.min` pick the lighter and the darker luminance, so the ratio is always 1 or more.', code: 'const hi = Math.max(x, y);\nconst lo = Math.min(x, y);' },
        hint: 'const [la, lb] = [luminance(a), luminance(b)]; return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05); passesAA returns contrast(text, background) >= 4.5.',
        solution: `const linear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => linear(parseInt(hex.slice(i, i + 2), 16) / 255));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

const AA_BODY_TEXT = 4.5;

function contrast(a, b) {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

function passesAA(text, background) {
  return contrast(text, background) >= AA_BODY_TEXT;
}`,
        explanation: 'This is how CodeQuest picks its own text colors: every body text color is checked against 4.5:1 in both themes.',
      },
    ],
  },
} satisfies Practice;
