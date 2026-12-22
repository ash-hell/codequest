// Recap sheets shown in the Library tab: SOLID, code smells and the classic design patterns (examples in JavaScript).
export type Sheet = {
  id: string;
  title: string;
  family: 'Principles' | 'Creational' | 'Structural' | 'Behavioral';
  /** One sentence: the problem it solves. */
  intent: string;
  /** When to reach for it (lines starting with "- "). */
  when: string;
  code: string;
  /** Traps and alternatives. */
  watch: string;
  url: string;
};

const RG = 'https://refactoring.guru/design-patterns/';

export const SHEETS: Sheet[] = [
  {
    id: 'solid', title: 'SOLID', family: 'Principles',
    intent: 'Five principles that keep code easy to change.',
    when: `- **S**ingle responsibility: one reason to change per module;
- **O**pen/closed: extend by adding code, not by editing what works;
- **L**iskov: a subtype must work wherever its parent does;
- **I**nterface segregation: small, focused interfaces;
- **D**ependency inversion: depend on abstractions, receive dependencies.`,
    code: `// D: the dependency comes in, it is not built inside
function notify(user, mailer) {
  mailer.send(user.email, 'Hi!');
}
notify(user, smtpMailer);   // production
notify(user, fakeMailer);   // tests`,
    watch: 'Principles, not laws: apply them where change actually happens, not everywhere "just in case".',
    url: 'https://en.wikipedia.org/wiki/SOLID',
  },
  {
    id: 'smells', title: 'Code smells', family: 'Principles',
    intent: 'Signs that code needs refactoring, and the usual fix.',
    when: `- **Long function** → Extract Function;
- **Duplicated code** → extract a shared helper;
- **Long parameter list** → pass an object;
- **Nested conditionals** → guard clauses;
- **Switch on type** repeated → polymorphism or a lookup table;
- **Magic numbers** → named constants;
- **Feature envy** (a function using another object's data more than its own) → move it there.`,
    code: `// smell: magic number + nesting
if (user) { if (user.age >= 18) { … } }

// refactored
const ADULT_AGE = 18;
if (!user) return;
if (user.age < ADULT_AGE) return;`,
    watch: 'Refactor in small steps, with tests passing after each one.',
    url: 'https://refactoring.guru/refactoring/smells',
  },
  {
    id: 'singleton', title: 'Singleton', family: 'Creational',
    intent: 'Ensure a class has one instance, with a global access point.',
    when: `- one shared resource: config, logger, connection pool;
- creating it is expensive and it should happen once.`,
    code: `let instance = null;
export function getConfig() {
  instance ??= loadConfig();
  return instance;
}`,
    watch: 'Hidden global state: hard to test and to replace. Prefer creating one object at startup and passing it around. A JavaScript module that exports an object is already a singleton.',
    url: RG + 'singleton',
  },
  {
    id: 'factory', title: 'Factory Method', family: 'Creational',
    intent: 'Let a function or subclass decide which object to create.',
    when: `- the exact type depends on input or configuration;
- object creation is complex or repeated in many places.`,
    code: `function createNotifier(kind) {
  switch (kind) {
    case 'email': return new EmailNotifier();
    case 'sms': return new SmsNotifier();
    default: throw new Error(\`Unknown: \${kind}\`);
  }
}`,
    watch: 'A plain constructor call is fine until creation logic is duplicated. Abstract Factory goes further: a factory for whole families of related objects (e.g. a UI theme).',
    url: RG + 'factory-method',
  },
  {
    id: 'builder', title: 'Builder', family: 'Creational',
    intent: 'Build a complex object step by step, with readable calls.',
    when: `- many optional parameters;
- the same construction process makes different results (SQL queries, HTTP requests).`,
    code: `const query = new QueryBuilder('users')
  .where('age', '>', 18)
  .orderBy('name')
  .limit(10)
  .build();`,
    watch: 'In JavaScript, an options object ({ where, orderBy, limit }) often does the job with less code.',
    url: RG + 'builder',
  },
  {
    id: 'adapter', title: 'Adapter', family: 'Structural',
    intent: 'Make an existing interface fit the one your code expects.',
    when: `- plugging in a third-party or legacy library;
- swapping providers (payments, maps) behind one interface.`,
    code: `const adaptLegacy = (legacy) => ({
  read: () => ({ celsius: (legacy.getFahrenheit() - 32) * 5 / 9 }),
});`,
    watch: 'Keep adapters thin: translation only, no business logic.',
    url: RG + 'adapter',
  },
  {
    id: 'decorator', title: 'Decorator', family: 'Structural',
    intent: 'Add behavior to an object or function by wrapping it, without changing it.',
    when: `- logging, caching, retries, timing, access checks;
- combining features freely (they stack).`,
    code: `const withLog = (fn) => (...args) => {
  console.log(fn.name, args);
  return fn(...args);
};
const save = withRetry(withLog(saveUser));`,
    watch: 'The wrapper must keep the same signature. Deep stacks are hard to debug: name each layer clearly.',
    url: RG + 'decorator',
  },
  {
    id: 'facade', title: 'Facade', family: 'Structural',
    intent: 'Give a simple interface to a complex subsystem.',
    when: `- callers need one common task, not the 20 underlying calls;
- isolating your code from a big library.`,
    code: `// one call hides upload, resize and database work
async function publishPhoto(file) {
  const url = await storage.upload(file);
  const thumb = await images.resize(url, 200);
  return db.photos.insert({ url, thumb });
}`,
    watch: 'A facade that does everything becomes a "god object": keep it focused on one job.',
    url: RG + 'facade',
  },
  {
    id: 'proxy', title: 'Proxy', family: 'Structural',
    intent: 'Stand in for another object to control access to it.',
    when: `- lazy loading, caching, access control, remote objects;
- validating or logging property access.`,
    code: `const user = new Proxy({}, {
  set(target, key, value) {
    if (key === 'age' && value < 0) throw new Error('Invalid age');
    target[key] = value;
    return true;
  },
});`,
    watch: 'Decorator adds behavior, Proxy controls access: the code looks the same, the intent differs.',
    url: RG + 'proxy',
  },
  {
    id: 'composite', title: 'Composite', family: 'Structural',
    intent: 'Treat single objects and groups of objects the same way, as a tree.',
    when: `- file systems, UI component trees, scene graphs, menus;
- an operation must work on one item or a whole group.`,
    code: `const size = (node) =>
  node.children
    ? node.children.reduce((sum, c) => sum + size(c), 0)
    : node.bytes;`,
    watch: 'Watch out for very deep trees (recursion) and cycles.',
    url: RG + 'composite',
  },
  {
    id: 'strategy', title: 'Strategy', family: 'Behavioral',
    intent: 'Make a family of algorithms interchangeable.',
    when: `- several variants of one behavior: prices, sorting, validation;
- replacing a growing if / switch on a "type" string.`,
    code: `const tenPercent = (total) => total * 0.9;
const checkout = (items, strategy) =>
  strategy(items.reduce((s, i) => s + i.price, 0));
checkout(cart, tenPercent);`,
    watch: 'In JavaScript a strategy is often just a function: no need for a class per strategy.',
    url: RG + 'strategy',
  },
  {
    id: 'observer', title: 'Observer', family: 'Behavioral',
    intent: 'Notify many subscribers when an object changes, without knowing them.',
    when: `- events, UI updates, stores, webhooks;
- several parts of the app react to the same change.`,
    code: `class Emitter {
  listeners = {};
  on(event, fn) {
    (this.listeners[event] ??= []).push(fn);
    return () => this.listeners[event] = this.listeners[event].filter((f) => f !== fn);
  }
  emit(event, data) {
    (this.listeners[event] ?? []).forEach((fn) => fn(data));
  }
}`,
    watch: 'Always unsubscribe (memory leaks). Long chains of events become hard to follow.',
    url: RG + 'observer',
  },
  {
    id: 'command', title: 'Command', family: 'Behavioral',
    intent: 'Turn a request into an object you can store, queue or undo.',
    when: `- undo / redo, macros, job queues;
- menu items, buttons and shortcuts sharing one action.`,
    code: `const addText = (doc, text) => ({
  run: () => doc.append(text),
  undo: () => doc.removeLast(text.length),
});
history.push(cmd); cmd.run();
history.pop().undo();`,
    watch: 'Each command must capture everything it needs to undo itself.',
    url: RG + 'command',
  },
  {
    id: 'state', title: 'State', family: 'Behavioral',
    intent: 'Change an object\'s behavior when its internal state changes.',
    when: `- orders (pending → paid → shipped), players, connections;
- many if (status === …) checks in every method.`,
    code: `const TRANSITIONS = {
  pending: { pay: 'paid', cancel: 'cancelled' },
  paid: { ship: 'shipped' },
};
const next = (state, action) => TRANSITIONS[state]?.[action] ?? state;`,
    watch: 'A table of allowed transitions (a state machine) makes impossible states impossible.',
    url: RG + 'state',
  },
  {
    id: 'template', title: 'Template Method', family: 'Behavioral',
    intent: 'Define the skeleton of an algorithm, letting steps vary.',
    when: `- several processes share the same steps in the same order;
- only one or two steps differ (parsing, formatting).`,
    code: `function exportReport(data, format) {
  const rows = clean(data);        // fixed step
  const body = format(rows);       // varying step
  return addHeader(body);          // fixed step
}`,
    watch: 'With inheritance it couples parent and child tightly; passing the varying steps as functions is lighter.',
    url: RG + 'template-method',
  },
  {
    id: 'iterator', title: 'Iterator', family: 'Behavioral',
    intent: 'Walk through a collection without exposing how it is stored.',
    when: `- custom collections (trees, pages of an API);
- lazy sequences that are computed on demand.`,
    code: `function* range(from, to) {
  for (let i = from; i < to; i++) yield i;
}
for (const n of range(0, 3)) console.log(n);`,
    watch: 'JavaScript has it built in: implement [Symbol.iterator] or use a generator (function*).',
    url: RG + 'iterator',
  },
];

export const FAMILIES: Sheet['family'][] = ['Principles', 'Creational', 'Structural', 'Behavioral'];
