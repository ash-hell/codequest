import type { Course } from '../lib/types';

// Follows Refactoring.Guru (refactoring techniques and the "Gang of Four" design patterns), examples in JavaScript.
export default {
  id: 'clean-code',
  title: 'Clean code & design patterns',
  tagline: 'Readable code, SOLID, refactoring and the classic design patterns.',
  icon: 'construct',
  color: '#8E44AD',
  order: 8,
  units: [
    {
      id: 'cc-u1',
      title: 'Clean code',
      lessons: [
        {
          id: 'cc-1-1',
          title: 'Names and small functions',
          steps: [
            {
              type: 'learn',
              title: 'Code is read more than written',
              text: `You write a line once; you and others read it dozens of times. **Clean code** optimizes for the reader.

- **Names say what, not how**: \`elapsedDays\` beats \`d\`, \`isAdult(user)\` beats \`check(u)\`;
- **No magic numbers**: \`const VAT_RATE = 0.2\` explains what \`0.2\` is, and changes in one place;
- **Booleans read as questions**: \`isActive\`, \`hasAccess\`, \`canEdit\`.`,
              code: `// before
if (u.a >= 18 && u.c === 'FR') price *= 0.8;

// after
const ADULT_AGE = 18;
const isAdult = (user) => user.age >= ADULT_AGE;
if (isAdult(user) && user.country === 'FR') price *= 1 - STUDENT_DISCOUNT;`,
            },
            {
              type: 'learn',
              title: 'Extract function',
              text: `A function should do **one thing**, at one level of detail. When a block needs a comment to explain it, it usually wants to be a function whose **name** is that comment.

This refactoring is called **Extract Method** (or Extract Function). Small functions are easier to name, test and reuse.`,
              code: `function printInvoice(order) {
  printHeader(order);
  const total = computeTotal(order.items);
  printLines(order.items);
  printFooter(total);
}`,
            },
            {
              type: 'choice',
              prompt: 'Which name is the clearest for a boolean?',
              options: ['isExpired', 'expire', 'flag2'],
              answer: 0,
              explanation: 'A boolean named as a question reads naturally: if (isExpired). expire sounds like an action.',
            },
            {
              type: 'choice',
              prompt: 'A 60-line function has comments "// validate", "// compute", "// save". What do you do?',
              options: [
                'Extract validate(), compute() and save() and call them in order',
                'Add more comments',
                'Merge it into an even bigger function',
              ],
              answer: 0,
              explanation: 'Each commented block becomes a well-named function: the comments turn into code.',
            },
          ],
        },
        {
          id: 'cc-1-2',
          title: 'DRY and guard clauses',
          steps: [
            {
              type: 'learn',
              title: "Don't Repeat Yourself",
              text: `**DRY**: every piece of knowledge has one single home. Duplicated logic drifts apart: you fix a bug in one copy and forget the other.

But do not merge code that only **looks** alike. Two rules that happen to match today but change for different reasons should stay separate. "Duplication is far cheaper than the wrong abstraction" (Sandi Metz).`,
            },
            {
              type: 'learn',
              title: 'Guard clauses',
              text: `Deep nesting hides the main path. **Guard clauses** handle the special cases first and **return early**, so the normal case reads straight down, without \`else\`.

This refactoring is **Replace Nested Conditional with Guard Clauses**.`,
              code: `// nested
function pay(user) {
  if (user) {
    if (user.active) {
      if (user.balance > 0) return charge(user);
    }
  }
  return null;
}

// guard clauses
function pay(user) {
  if (!user || !user.active) return null;
  if (user.balance <= 0) return null;
  return charge(user);
}`,
            },
            {
              type: 'choice',
              prompt: 'Two functions both compute a price with 20 % VAT, written twice. What does DRY suggest?',
              options: ['Extract one withVat(price) used by both', 'Keep both, it is only one line', 'Copy it a third time for safety'],
              answer: 0,
              explanation: 'The VAT rule is one piece of knowledge: when the rate changes, it must change in one place.',
            },
            {
              type: 'order',
              prompt: 'Order this function with guard clauses first:',
              options: [
                'function shipOrder(order) {',
                '  if (!order) return "no order";',
                '  if (order.items.length === 0) return "empty";',
                '  return send(order);',
                '}',
              ],
              explanation: 'Invalid cases leave first; the last line is the normal path.',
            },
          ],
        },
        {
          id: 'cc-1-3',
          title: 'SOLID',
          steps: [
            {
              type: 'learn',
              title: 'The five SOLID principles',
              text: `Five principles for code that is easy to change (Robert C. Martin):

- **S**ingle responsibility: a module has one reason to change;
- **O**pen/closed: add behavior by **adding** code, not editing working code;
- **L**iskov substitution: a subtype can replace its parent without surprises;
- **I**nterface segregation: many small interfaces rather than one huge one;
- **D**ependency inversion: depend on abstractions (a parameter, an interface), not on concrete details.`,
            },
            {
              type: 'learn',
              title: 'Replace conditional with polymorphism',
              text: `A \`switch\` on a type, copied in several functions, breaks **open/closed**: each new type means editing every switch.

Instead, give each type its own object with the same methods. Adding a type = adding an object. In JavaScript, a simple **lookup table** of functions often does the job.`,
              code: `// before: one switch per operation
function area(shape) {
  switch (shape.kind) {
    case 'square': return shape.size ** 2;
    case 'circle': return Math.PI * shape.r ** 2;
  }
}

// after: one entry per type
const AREA = {
  square: (s) => s.size ** 2,
  circle: (s) => Math.PI * s.r ** 2,
};
const area = (shape) => AREA[shape.kind](shape);`,
            },
            {
              type: 'choice',
              prompt: 'A Report class loads data, computes totals and renders a PDF. Which principle is broken?',
              options: ['Single responsibility', 'Liskov substitution', 'Interface segregation'],
              answer: 0,
              explanation: 'Three reasons to change (data source, business rules, layout): split it into three parts.',
            },
            {
              type: 'choice',
              prompt: 'A function creates its database connection inside itself, so it cannot be tested without a database. What helps?',
              options: [
                'Pass the connection as a parameter (dependency inversion / injection)',
                'Make the function longer',
                'Use a global variable',
              ],
              answer: 0,
              explanation: 'Receiving its dependencies lets the function work with a real database or a fake one in tests.',
            },
          ],
        },
      ],
    },
    {
      id: 'cc-u2',
      title: 'Design patterns',
      lessons: [
        {
          id: 'cc-2-1',
          title: 'Strategy',
          steps: [
            {
              type: 'learn',
              title: 'What is a design pattern?',
              text: `A **design pattern** is a proven solution to a recurring design problem, with a name everyone knows. The 23 classic ones come from the "Gang of Four" book (1994), in three families:

- **creational**: how objects are created (Factory, Builder, Singleton);
- **structural**: how they fit together (Adapter, Decorator, Facade);
- **behavioral**: how they talk and share work (Strategy, Observer, Command).

Patterns are a vocabulary, not a goal: use one when the problem shows up. Their cheat sheets are in the **Library** tab.`,
            },
            {
              type: 'learn',
              title: 'Strategy',
              text: `**Strategy** puts each variant of an algorithm in its own object (or function), all with the same shape. The code that uses it receives the strategy and does not care which one it is.

Typical uses: pricing rules, sorting orders, payment methods, compression formats. In JavaScript, a strategy is often just a **function** passed as a parameter.`,
              code: `const byPrice = (a, b) => a.price - b.price;
const byName = (a, b) => a.name.localeCompare(b.name);

function sortProducts(products, compare) {
  return [...products].sort(compare);   // compare is the strategy
}`,
            },
            {
              type: 'choice',
              prompt: 'Which built-in JavaScript method takes a strategy?',
              options: ['array.sort(compareFn)', 'array.length', 'Math.PI'],
              answer: 0,
              explanation: 'sort runs its own algorithm but asks your function how to compare two items.',
            },
          ],
        },
        {
          id: 'cc-2-2',
          title: 'Observer',
          steps: [
            {
              type: 'learn',
              title: 'Observer',
              text: `**Observer** lets objects **subscribe** to events of another object (the subject). When something happens, the subject notifies every subscriber, without knowing who they are.

You use it all the time: \`addEventListener\` in the browser, \`EventEmitter\` in Node.js, stores in React. Always offer a way to **unsubscribe**, or listeners leak.`,
              code: `const button = document.querySelector('button');
const onClick = () => console.log('clicked');
button.addEventListener('click', onClick);    // subscribe
button.removeEventListener('click', onClick); // unsubscribe`,
            },
            {
              type: 'choice',
              prompt: 'What is the main benefit of Observer?',
              options: [
                'The subject does not depend on its subscribers: you add listeners without changing it',
                'It makes code run faster',
                'It removes the need for functions',
              ],
              answer: 0,
              explanation: 'Loose coupling: the subject only knows "a list of functions to call".',
            },
          ],
        },
        {
          id: 'cc-2-3',
          title: 'Factory and Singleton',
          steps: [
            {
              type: 'learn',
              title: 'Factory',
              text: `A **factory** is a function that creates objects for you. The caller says **what** it wants (\`"circle"\`), the factory knows **how** to build it.

Creation logic lives in one place: adding a type or changing a constructor touches only the factory.`,
              code: `function createNotifier(kind) {
  if (kind === 'email') return new EmailNotifier();
  if (kind === 'sms') return new SmsNotifier();
  throw new Error('Unknown notifier: ' + kind);
}`,
            },
            {
              type: 'learn',
              title: 'Singleton',
              text: `**Singleton** guarantees a class has **one instance** and gives a global access point to it: a config, a logger, a connection pool.

Use it sparingly: a singleton is a global variable in disguise, and makes tests harder. In JavaScript, a **module** that exports one object is already a singleton.`,
              code: `let instance = null;
function getConfig() {
  if (!instance) instance = { theme: 'dark', lang: 'en' };  // created once
  return instance;
}`,
            },
            {
              type: 'choice',
              prompt: 'Why is Singleton sometimes called an anti-pattern?',
              options: [
                'It is hidden global state: hard to replace in tests and couples code together',
                'It creates too many objects',
                'It cannot exist in JavaScript',
              ],
              answer: 0,
              explanation: 'Prefer passing the shared object as a parameter when you can (dependency injection).',
            },
          ],
        },
        {
          id: 'cc-2-4',
          title: 'Decorator and Adapter',
          steps: [
            {
              type: 'learn',
              title: 'Decorator',
              text: `A **decorator** wraps an object or a function to **add behavior** (logging, caching, retries) without changing it. The wrapper has the same interface as the original, so callers do not see the difference.

Decorators **stack**: \`withRetry(withLog(fetchUser))\`.`,
              code: `function withLog(fn) {
  return (...args) => {
    console.log('calling', fn.name, args);
    return fn(...args);
  };
}
const loggedAdd = withLog((a, b) => a + b);`,
            },
            {
              type: 'learn',
              title: 'Adapter',
              text: `An **adapter** converts an interface into the one your code expects, like a travel plug. Use it to plug a third-party library or an old API into your code without rewriting either side.`,
              code: `// old API: getTemp() returns Fahrenheit
// our code expects { celsius }
const adaptThermometer = (old) => ({
  read: () => ({ celsius: (old.getTemp() - 32) * 5 / 9 }),
});`,
            },
            {
              type: 'choice',
              prompt: 'You need to add caching to a slow function without editing it. Which pattern?',
              options: ['Decorator', 'Adapter', 'Singleton'],
              answer: 0,
              explanation: 'Wrap it: same signature, extra behavior. Memoization is a decorator.',
            },
            {
              type: 'choice',
              prompt: 'A payment library has pay(amountCents) but your code calls charge({ euros }). Which pattern?',
              options: ['Adapter', 'Decorator', 'Observer'],
              answer: 0,
              explanation: 'The behavior is the same, only the interface differs: an adapter translates it.',
            },
          ],
        },
      ],
    },
  ],
  resources: [
    { title: 'Refactoring.Guru – Design patterns', url: 'https://refactoring.guru/design-patterns' },
    { title: 'Refactoring.Guru – Refactoring techniques', url: 'https://refactoring.guru/refactoring' },
    { title: 'patterns.dev – Patterns in modern JavaScript', url: 'https://www.patterns.dev/' },
    { title: 'Martin Fowler – Refactoring catalog', url: 'https://refactoring.com/catalog/' },
  ],
} satisfies Course;
