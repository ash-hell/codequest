import type { Practice } from './index';

// Refactoring katas: the behavior is tested, and some tests check the structure the pattern asks for.
const RG = 'https://refactoring.guru/';

export default {
  'cc-1-1': {
    source: { title: 'Refactoring.Guru – Extract Method', url: RG + 'extract-method' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `Remove the magic numbers: declare \`const VAT_RATE = 0.2\` and \`const FREE_SHIPPING_FROM = 50\`, and use them in \`total(price)\`.

Rule: shipping costs **5** below 50, and is free from 50 (before VAT). VAT is added at the end.`,
        starter: `function total(price) {
  if (price < 50) price = price + 5;
  return price * 1.2;
}`,
        tests: `expect(VAT_RATE, 0.2, "VAT_RATE is declared")
expect(FREE_SHIPPING_FROM, 50, "FREE_SHIPPING_FROM is declared")
expect(total(10), 18, "total(10): (10 + 5) × 1.2")
expect(total(50), 60, "total(50): free shipping")`,
        concept: { title: 'Named constants', text: 'A constant in UPPER_CASE names a fixed value of the business rules. It documents the number and changes in one place. `price * (1 + VAT_RATE)` reads as the rule.', code: 'const MAX_LOGIN_ATTEMPTS = 3;\nif (attempts >= MAX_LOGIN_ATTEMPTS) lock(account);' },
        hint: 'const VAT_RATE = 0.2; const FREE_SHIPPING_FROM = 50; … if (price < FREE_SHIPPING_FROM) … return price * (1 + VAT_RATE);',
        solution: `const VAT_RATE = 0.2;
const FREE_SHIPPING_FROM = 50;
const SHIPPING = 5;

function total(price) {
  const shipping = price < FREE_SHIPPING_FROM ? SHIPPING : 0;
  return (price + shipping) * (1 + VAT_RATE);
}`,
        explanation: 'The starter also reassigned its parameter: a separate shipping variable keeps each value meaning one thing.',
      },
      {
        type: 'code', lang: 'js',
        prompt: `\`canRent(user)\` mixes several rules in one condition. Extract two functions with clear names:

- \`isAdult(user)\`: age 18 or more;
- \`hasValidLicense(user, today)\`: has a license that expires **after** \`today\`.

Then \`canRent(user, today)\` returns \`isAdult(user) && hasValidLicense(user, today)\`.`,
        starter: `function canRent(u, t) {
  return u.age >= 18 && u.license != null && u.license.expires > t;
}`,
        tests: `const today = new Date('2026-06-01');
const ok = { age: 30, license: { expires: new Date('2027-01-01') } };
expect(typeof isAdult, 'function', "isAdult exists")
expect(typeof hasValidLicense, 'function', "hasValidLicense exists")
expect(isAdult({ age: 17 }), false, "17 is not adult")
expect(hasValidLicense({ license: null }, today), false, "no license")
expect(hasValidLicense({ license: { expires: new Date('2026-01-01') } }, today), false, "expired license")
expect(canRent(ok, today), true, "an adult with a valid license can rent")`,
        concept: { title: 'Extract function', text: 'Each part of a long condition becomes a function named after the **question** it answers. The main function then reads like the business rule.', code: 'const isWeekend = (date) => [0, 6].includes(date.getDay());\nconst isOpen = (date) => !isWeekend(date) && !isHoliday(date);' },
        hint: 'const isAdult = (user) => user.age >= 18; const hasValidLicense = (user, today) => user.license != null && user.license.expires > today;',
        solution: `const ADULT_AGE = 18;

const isAdult = (user) => user.age >= ADULT_AGE;

const hasValidLicense = (user, today) => user.license != null && user.license.expires > today;

function canRent(user, today) {
  return isAdult(user) && hasValidLicense(user, today);
}`,
        explanation: 'Each rule is now testable on its own, and canRent reads like the sentence you would say out loud.',
      },
    ],
  },
  'cc-1-2': {
    source: { title: 'Refactoring.Guru – Replace Nested Conditional with Guard Clauses', url: RG + 'replace-nested-conditional-with-guard-clauses' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `Rewrite \`shippingLabel(order)\` with **guard clauses**: same results, but no \`else\` and no nesting deeper than one \`if\`.`,
        starter: `function shippingLabel(order) {
  if (order) {
    if (order.paid) {
      if (order.address) {
        return 'Ship to ' + order.address;
      } else {
        return 'Missing address';
      }
    } else {
      return 'Awaiting payment';
    }
  } else {
    return 'No order';
  }
}`,
        tests: `expect(shippingLabel(null), 'No order', "no order")
expect(shippingLabel({ paid: false }), 'Awaiting payment', "unpaid")
expect(shippingLabel({ paid: true }), 'Missing address', "no address")
expect(shippingLabel({ paid: true, address: 'Kyoto' }), 'Ship to Kyoto', "normal case")
const src = shippingLabel.toString();
check(!/\\belse\\b/.test(src), "no else left")`,
        concept: { title: 'Return early', text: 'Test each **invalid** case and `return` at once. Once all guards have passed, the last line is the normal path, with no `else` needed.', code: 'function discount(user) {\n  if (!user) return 0;\n  if (!user.member) return 0;\n  return 10;\n}' },
        hint: "if (!order) return 'No order'; if (!order.paid) return 'Awaiting payment'; if (!order.address) return 'Missing address'; return 'Ship to ' + order.address;",
        solution: `function shippingLabel(order) {
  if (!order) return 'No order';
  if (!order.paid) return 'Awaiting payment';
  if (!order.address) return 'Missing address';
  return \`Ship to \${order.address}\`;
}`,
        explanation: 'Each special case is handled and forgotten: the reader never has to remember which else belongs to which if.',
      },
      {
        type: 'code', lang: 'js',
        prompt: `\`priceForAdult\` and \`priceForChild\` repeat the same rounding and VAT logic. Extract a helper \`withVat(amount)\` (VAT 20 %, rounded to the cent) and use it in both.`,
        starter: `function priceForAdult(base) {
  return Math.round(base * 1.2 * 100) / 100;
}

function priceForChild(base) {
  return Math.round(base * 0.5 * 1.2 * 100) / 100;
}`,
        tests: `expect(typeof withVat, 'function', "withVat exists")
expect(withVat(10), 12, "withVat(10)")
expect(withVat(9.99), 11.99, "rounded to the cent")
expect(priceForAdult(15), 18, "adult")
expect(priceForChild(15), 9, "child")
check(priceForChild.toString().includes('withVat'), "priceForChild uses withVat")`,
        concept: { title: 'One home for one rule', text: 'When the same formula appears twice, move it to a function and call it from both places. If the VAT changes, only `withVat` changes.', code: 'const toCents = (x) => Math.round(x * 100);\nconst a = toCents(price);\nconst b = toCents(price * 2);' },
        hint: 'const withVat = (amount) => Math.round(amount * 1.2 * 100) / 100; then priceForChild returns withVat(base * 0.5).',
        solution: `const VAT_RATE = 0.2;

const withVat = (amount) => Math.round(amount * (1 + VAT_RATE) * 100) / 100;

function priceForAdult(base) {
  return withVat(base);
}

function priceForChild(base) {
  return withVat(base * 0.5);
}`,
        explanation: 'The child discount stays in priceForChild: only the shared rule moved.',
      },
    ],
  },
  'cc-1-3': {
    source: { title: 'Refactoring.Guru – Replace Conditional with Polymorphism', url: RG + 'replace-conditional-with-polymorphism' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `Replace the \`switch\` with a lookup object \`AREA\` that maps each kind to a function. \`area(shape)\` uses it, and adding a \`triangle\` (\`base * height / 2\`) must only add one entry.`,
        starter: `function area(shape) {
  switch (shape.kind) {
    case 'square': return shape.size ** 2;
    case 'rect': return shape.w * shape.h;
  }
}`,
        tests: `expect(typeof AREA, 'object', "AREA exists")
expect(Object.keys(AREA).sort(), ['rect', 'square', 'triangle'], "three kinds")
expect(area({ kind: 'square', size: 3 }), 9, "square")
expect(area({ kind: 'rect', w: 2, h: 5 }), 10, "rect")
expect(area({ kind: 'triangle', base: 4, height: 3 }), 6, "triangle")
check(!area.toString().includes('switch'), "no switch left")`,
        concept: { title: 'A table of behaviors', text: 'An object whose values are functions replaces a `switch` on a type: `TABLE[kind](args)`. New kinds are new entries; existing code stays untouched (open/closed principle).', code: 'const GREET = {\n  fr: (n) => `Bonjour ${n}`,\n  en: (n) => `Hello ${n}`,\n};\nGREET.en("Ada");' },
        hint: "const AREA = { square: (s) => s.size ** 2, rect: (s) => s.w * s.h, triangle: (s) => s.base * s.height / 2 }; const area = (shape) => AREA[shape.kind](shape);",
        solution: `const AREA = {
  square: (s) => s.size ** 2,
  rect: (s) => s.w * s.h,
  triangle: (s) => (s.base * s.height) / 2,
};

const area = (shape) => AREA[shape.kind](shape);`,
        explanation: 'With classes, each shape would have its own area() method: same idea, called polymorphism.',
      },
      {
        type: 'code', lang: 'js',
        prompt: `\`sendWelcome\` creates its own mailer, so it cannot be tested without sending a real email. Apply **dependency inversion**: \`sendWelcome(user, mailer)\` receives the mailer and calls \`mailer.send(to, subject)\`. The subject is \`"Welcome, <name>!"\`.`,
        starter: `function sendWelcome(user) {
  const mailer = new SmtpMailer('smtp.example.com');
  mailer.send(user.email, 'Welcome!');
}`,
        tests: `const sent = [];
const fakeMailer = { send: (to, subject) => sent.push([to, subject]) };
sendWelcome({ name: 'Ada', email: 'ada@example.com' }, fakeMailer);
expect(sent, [['ada@example.com', 'Welcome, Ada!']], "the fake mailer received the email")`,
        concept: { title: 'Inject dependencies', text: 'Instead of building what it needs, a function **receives** it as a parameter. In production you pass the real service, in tests a fake object with the same methods.', code: 'function saveUser(user, db) {\n  db.insert("users", user);\n}\n// test: saveUser(u, { insert: () => {} })' },
        hint: 'function sendWelcome(user, mailer) { mailer.send(user.email, `Welcome, ${user.name}!`); }',
        solution: `function sendWelcome(user, mailer) {
  mailer.send(user.email, \`Welcome, \${user.name}!\`);
}`,
        explanation: 'The function now depends on "something with a send method", an abstraction, not on SMTP: that is the D of SOLID.',
      },
    ],
  },
  'cc-2-1': {
    source: { title: 'Refactoring.Guru – Strategy', url: RG + 'design-patterns/strategy' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `Write three pricing strategies, each a function \`(total) => newTotal\`:

- \`noDiscount\`: unchanged;
- \`tenPercent\`: 10 % off;
- \`blackFriday\`: 30 % off, but never less than 10.

Then \`checkout(items, strategy)\`: sums the \`price\` of the items and applies the strategy.`,
        starter: `function checkout(items, type) {
  const total = items.reduce((sum, i) => sum + i.price, 0);
  if (type === 'ten') return total * 0.9;
  return total;
}`,
        tests: `const cart = [{ price: 20 }, { price: 30 }];
expect(checkout(cart, noDiscount), 50, "noDiscount")
expect(checkout(cart, tenPercent), 45, "tenPercent")
expect(checkout(cart, blackFriday), 35, "blackFriday")
expect(checkout([{ price: 12 }], blackFriday), 10, "blackFriday never below 10")`,
        concept: { title: 'Functions as strategies', text: 'In JavaScript, a strategy can be a plain function. The caller **passes** the behavior; `checkout` just calls it: `strategy(total)`. A new promotion is a new function, `checkout` never changes.', code: 'const double = (x) => x * 2;\nconst apply = (value, fn) => fn(value);\napply(4, double);   // 8' },
        hint: 'const noDiscount = (t) => t; const tenPercent = (t) => t * 0.9; const blackFriday = (t) => Math.max(10, t * 0.7); then return strategy(total).',
        solution: `const noDiscount = (total) => total;
const tenPercent = (total) => total * 0.9;
const blackFriday = (total) => Math.max(10, total * 0.7);

function checkout(items, strategy) {
  const total = items.reduce((sum, item) => sum + item.price, 0);
  return strategy(total);
}`,
        explanation: 'The type string and its if chain disappear: each rule lives in its own small, testable function.',
      },
      {
        type: 'code', lang: 'js',
        prompt: `Sort \`products\` with a strategy: write \`byPrice\` (cheapest first) and \`byName\` (alphabetical) compare functions, and \`sortBy(products, compare)\` that returns a **new** sorted array (the original must not change).`,
        starter: `const products = [
  { name: 'Lamp', price: 30 },
  { name: 'Book', price: 12 },
  { name: 'Chair', price: 45 },
];

function sortBy(products, compare) {
  return products.sort();
}`,
        tests: `expect(sortBy(products, byPrice).map((p) => p.name), ['Book', 'Lamp', 'Chair'], "byPrice")
expect(sortBy(products, byName).map((p) => p.name), ['Book', 'Chair', 'Lamp'], "byName")
expect(products[0].name, 'Lamp', "the original array is unchanged")`,
        concept: { title: 'Compare functions', text: '`sort(compare)` calls `compare(a, b)`: negative puts `a` first, positive puts `b` first. `a.price - b.price` sorts numbers; `a.name.localeCompare(b.name)` sorts text. `[...arr]` copies before sorting, because `sort` changes the array in place.', code: 'const byAge = (a, b) => a.age - b.age;\nconst sorted = [...people].sort(byAge);' },
        hint: 'const byPrice = (a, b) => a.price - b.price; const byName = (a, b) => a.name.localeCompare(b.name); return [...products].sort(compare);',
        solution: `const products = [
  { name: 'Lamp', price: 30 },
  { name: 'Book', price: 12 },
  { name: 'Chair', price: 45 },
];

const byPrice = (a, b) => a.price - b.price;
const byName = (a, b) => a.name.localeCompare(b.name);

function sortBy(products, compare) {
  return [...products].sort(compare);
}`,
        explanation: 'Array.prototype.toSorted(compare) also returns a sorted copy, in recent JavaScript engines.',
      },
    ],
  },
  'cc-2-2': {
    source: { title: 'Refactoring.Guru – Observer', url: RG + 'design-patterns/observer' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `Write a class \`Emitter\` with:

- \`on(event, listener)\`: subscribes, and **returns a function** that unsubscribes;
- \`emit(event, data)\`: calls every listener of that event with \`data\`.`,
        starter: `class Emitter {
  on(event, listener) {}
  emit(event, data) {}
}`,
        tests: `const e = new Emitter();
const got = [];
const off = e.on('save', (d) => got.push('a:' + d));
e.on('save', (d) => got.push('b:' + d));
e.on('load', () => got.push('load'));
e.emit('save', 1);
off();
e.emit('save', 2);
expect(got, ['a:1', 'b:1', 'b:2'], "listeners are called, and the unsubscribed one stops")
expect(typeof off, 'function', "on returns an unsubscribe function")`,
        concept: { title: 'A map of listener lists', text: 'Keep `this.listeners = {}` with one array per event name. `on` pushes, `emit` loops over the array. The returned function filters the listener out.', code: 'this.listeners[event] ??= [];\nthis.listeners[event].push(listener);\nreturn () => {\n  this.listeners[event] = this.listeners[event].filter((l) => l !== listener);\n};' },
        hint: 'constructor() { this.listeners = {}; } on: push, then return () => filter it out. emit: (this.listeners[event] ?? []).forEach((l) => l(data)).',
        solution: `class Emitter {
  constructor() {
    this.listeners = {};
  }

  on(event, listener) {
    (this.listeners[event] ??= []).push(listener);
    return () => {
      this.listeners[event] = this.listeners[event].filter((l) => l !== listener);
    };
  }

  emit(event, data) {
    (this.listeners[event] ?? []).forEach((listener) => listener(data));
  }
}`,
        explanation: 'Returning the unsubscribe function is the pattern used by React stores and many libraries: the caller cannot forget which function to remove.',
      },
      {
        type: 'code', lang: 'js',
        prompt: `Use the observer pattern for a stock: \`createStock(qty)\` returns \`{ remove(n), subscribe(fn) }\`. Each \`remove\` lowers the quantity and notifies the subscribers with the **new quantity**. When it reaches 0 or less, \`remove\` throws an \`Error\` instead.`,
        starter: `function createStock(qty) {
  return {
    remove(n) { qty -= n; },
    subscribe(fn) {},
  };
}`,
        tests: `const stock = createStock(5);
const seen = [];
stock.subscribe((q) => seen.push(q));
stock.remove(2);
stock.remove(1);
expect(seen, [3, 2], "subscribers get each new quantity")
let threw = false;
try { stock.remove(2); } catch (e) { threw = true; }
check(threw, "removing the last items throws")`,
        concept: { title: 'Closures as a subject', text: 'A function can keep private state in its variables (a **closure**). Store the subscribers in an array next to `qty`, and call them after each change.', code: 'function counter() {\n  let n = 0;\n  const subs = [];\n  return {\n    inc() { n++; subs.forEach((f) => f(n)); },\n    subscribe(f) { subs.push(f); },\n  };\n}' },
        hint: 'const subscribers = []; in remove: if (qty - n <= 0) throw new Error("Out of stock"); qty -= n; subscribers.forEach((fn) => fn(qty));',
        solution: `function createStock(qty) {
  const subscribers = [];
  return {
    remove(n) {
      if (qty - n <= 0) throw new Error('Not enough stock');
      qty -= n;
      subscribers.forEach((fn) => fn(qty));
    },
    subscribe(fn) {
      subscribers.push(fn);
    },
  };
}`,
        explanation: 'The stock does not know who listens (a UI, a logger, an alert): new reactions are added without touching it.',
      },
    ],
  },
  'cc-2-3': {
    source: { title: 'Refactoring.Guru – Factory Method', url: RG + 'design-patterns/factory-method' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `Write \`createShape(kind, size)\`, a factory that returns:

- \`"square"\`: \`{ kind, area: () => size * size }\`;
- \`"circle"\`: \`{ kind, area: () => Math.PI * size * size }\`;
- any other kind: throws an \`Error\` whose message contains the kind.`,
        starter: `function createShape(kind, size) {
  return { kind };
}`,
        tests: `expect(createShape('square', 3).area(), 9, "square")
check(Math.abs(createShape('circle', 1).area() - Math.PI) < 1e-9, "circle of radius 1")
expect(createShape('circle', 2).kind, 'circle', "kind is kept")
let message = '';
try { createShape('hexagon', 1); } catch (e) { message = e.message; }
check(message.includes('hexagon'), "unknown kinds throw a clear error")`,
        concept: { title: 'One place to build', text: 'The factory chooses what to build from its arguments. Callers never call constructors directly, and a clear error catches typos early.', code: 'function createLogger(level) {\n  if (level === "debug") return { log: console.log };\n  if (level === "silent") return { log: () => {} };\n  throw new Error(`Unknown level: ${level}`);\n}' },
        hint: "if (kind === 'square') return { kind, area: () => size * size }; … throw new Error(`Unknown shape: ${kind}`);",
        solution: `function createShape(kind, size) {
  if (kind === 'square') return { kind, area: () => size * size };
  if (kind === 'circle') return { kind, area: () => Math.PI * size * size };
  throw new Error(\`Unknown shape: \${kind}\`);
}`,
        explanation: 'The lookup-table trick from the SOLID lesson works here too: { square: (s) => …, circle: (s) => … }[kind].',
      },
      {
        type: 'code', lang: 'js',
        prompt: `Write \`getSettings()\`, a **singleton**: the first call creates \`{ theme: 'light', volume: 5 }\`, every later call returns **the same object**, so a change made through one reference is seen by all.`,
        starter: `function getSettings() {
  return { theme: 'light', volume: 5 };
}`,
        tests: `const a = getSettings();
const b = getSettings();
check(a === b, "the same object every time")
a.volume = 9;
expect(getSettings().volume, 9, "changes are shared")
expect(b.theme, 'light', "default theme")`,
        concept: { title: 'Lazy single instance', text: 'Keep the instance in a variable **outside** the function. Create it only when it is still `null`, then always return it.', code: 'let cache = null;\nfunction getCache() {\n  cache ??= new Map();\n  return cache;\n}' },
        hint: "let settings = null; function getSettings() { if (!settings) settings = { theme: 'light', volume: 5 }; return settings; }",
        solution: `let settings = null;

function getSettings() {
  settings ??= { theme: 'light', volume: 5 };
  return settings;
}`,
        explanation: 'The starter built a new object each call: a change made on one copy was lost. ??= assigns only when the variable is null or undefined.',
      },
    ],
  },
  'cc-2-4': {
    source: { title: 'Refactoring.Guru – Decorator', url: RG + 'design-patterns/decorator' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `Write the decorator \`memoize(fn)\`: it returns a function that gives the same results as \`fn\`, but calls \`fn\` only **once per argument** and remembers the result.`,
        starter: `function memoize(fn) {
  return fn;
}`,
        tests: `let calls = 0;
const slowSquare = (n) => { calls++; return n * n; };
const fast = memoize(slowSquare);
expect(fast(4), 16, "same result")
expect(fast(4), 16, "same result again")
expect(fast(5), 25, "another argument")
expect(calls, 2, "fn ran once per argument")`,
        concept: { title: 'Wrapping a function', text: 'A decorator returns a **new function** with the same signature. Here it keeps a `Map` from argument to result: if the argument is known, return the saved result; otherwise call `fn` and save it.', code: 'function withCount(fn) {\n  let count = 0;\n  return (x) => {\n    count++;\n    return fn(x);\n  };\n}' },
        hint: 'const cache = new Map(); return (x) => { if (!cache.has(x)) cache.set(x, fn(x)); return cache.get(x); };',
        solution: `function memoize(fn) {
  const cache = new Map();
  return (arg) => {
    if (!cache.has(arg)) cache.set(arg, fn(arg));
    return cache.get(arg);
  };
}`,
        explanation: 'Callers use fast exactly like slowSquare: the caching is invisible. Only memoize pure functions, whose result depends only on their arguments.',
      },
      {
        type: 'code', lang: 'js',
        prompt: `Your app expects a weather source with \`read()\` returning \`{ celsius }\`. A legacy library gives \`legacy.getFahrenheit()\`. Write the **adapter** \`adaptLegacy(legacy)\`, rounding to one decimal.

°C = (°F − 32) × 5 / 9`,
        starter: `function adaptLegacy(legacy) {
  return legacy;
}`,
        tests: `const legacy = { getFahrenheit: () => 212 };
expect(adaptLegacy(legacy).read(), { celsius: 100 }, "212 °F is 100 °C")
expect(adaptLegacy({ getFahrenheit: () => 70 }).read(), { celsius: 21.1 }, "70 °F is 21.1 °C")`,
        concept: { title: 'Translating an interface', text: 'An adapter returns an object with the methods **your** code expects, and implements them by calling the old object. Nothing else changes on either side.', code: 'const adaptOldUser = (old) => ({\n  fullName: () => old.first + " " + old.last,\n});' },
        hint: 'return { read: () => ({ celsius: Math.round(((legacy.getFahrenheit() - 32) * 5 / 9) * 10) / 10 }) };',
        solution: `function adaptLegacy(legacy) {
  return {
    read() {
      const celsius = ((legacy.getFahrenheit() - 32) * 5) / 9;
      return { celsius: Math.round(celsius * 10) / 10 };
    },
  };
}`,
        explanation: 'When the legacy library is replaced, only the adapter changes: the rest of the app keeps calling read().',
      },
    ],
  },
} satisfies Practice;
