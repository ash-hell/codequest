import type { Practice } from './index';

// Follows javascript.info, "The Modern JavaScript Tutorial".
const INFO = 'https://javascript.info/';

export default {
  'js-1-1': {
    source: { title: 'javascript.info – Variables', url: INFO + 'variables' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `Declare:

- a constant \`name\` equal to \`"Ada"\`;
- a variable \`age\` (with \`let\`) equal to \`36\`;
- a constant \`message\` built with a template literal from both: \`"Ada is 36"\`.`,
        starter: `// Write your code here\n`,
        tests: `check(name === "Ada", 'name is "Ada"');
check(age === 36, "age is 36");
check(message === "Ada is 36", 'message is "Ada is 36"');`,
        concept: { title: "Declaring variables", text: "`const` creates a variable that cannot be reassigned, `let` one that can. A **template literal** is a string between backticks; `${...}` inserts a value into it.", code: "const city = \"Paris\";\nlet visits = 1;\nconst text = `${city}: ${visits} visit`;" },
        hint: 'Three lines: const name = "Ada"; let age = 36; then const message = `${name} is ${age}`;',
        solution: `const name = "Ada";
let age = 36;
const message = \`\${name} is \${age}\`;`,
        explanation: 'const by default, let when the value must change, and ${...} inside backticks to insert values.',
      },
      {
        type: 'code', lang: 'js',
        prompt: `Run this code: it crashes with \`TypeError: Assignment to constant variable\`. Fix the declaration so that \`score\` ends up at \`10\`.`,
        starter: `const score = 0;
score = score + 10;
`,
        tests: `check(score === 10, "score is 10");`,
        concept: { title: "Reading an error message", text: "When a program crashes, the error tells you **what** went wrong and **where**. `TypeError: Assignment to constant variable` means a `const` was given a new value: declare it with `let` if it must change.", code: "let total = 0;\ntotal = total + 5; // fine with let" },
        hint: 'A value that changes must be declared with let, not const.',
        solution: `let score = 0;
score = score + 10;`,
        explanation: 'Reading the error message is half the job: it names the problem (assigning to a constant) and the line.',
      },
    ],
  },
  'js-1-2': {
    source: { title: 'javascript.info – Data types', url: INFO + 'types' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `A form always returns **text**. Write \`add(a, b)\` that returns the **numeric sum** of \`a\` and \`b\`, even when they are strings.

Example: \`add("4", 2)\` must return \`6\`, not \`"42"\`. Hint: \`Number("4")\` is \`4\`.`,
        starter: `function add(a, b) {
  return a + b;
}
`,
        tests: `check(add("4", 2) === 6, 'add("4", 2) === 6');
check(add(1, 2) === 3, "add(1, 2) === 3");
check(add("1.5", "1") === 2.5, 'add("1.5", "1") === 2.5');`,
        concept: { title: "Converting text to numbers", text: "Values typed by a user are strings. `+` between a string and a number **concatenates**. `Number(text)` converts a string to a number first.", code: "\"4\" + 2;          // \"42\"\nNumber(\"4\") + 2;  // 6" },
        hint: 'Convert each argument with Number(a) before adding.',
        solution: `function add(a, b) {
  return Number(a) + Number(b);
}`,
        explanation: 'With a string, + concatenates. Number() converts to a number first.',
      },
      {
        type: 'code', lang: 'js',
        prompt: `Write \`describe(value)\` that returns:

- \`"number"\` for a number;
- \`"text"\` for a string;
- \`"nothing"\` for \`null\` or \`undefined\`;
- \`"other"\` for anything else.

Use \`typeof\` and \`===\`.`,
        starter: `function describe(value) {
  return "other";
}
`,
        tests: `check(describe(42) === "number", "42 → number");
check(describe("hi") === "text", '"hi" → text');
check(describe(null) === "nothing", "null → nothing");
check(describe(undefined) === "nothing", "undefined → nothing");
check(describe([1]) === "other", "[1] → other");`,
        concept: { title: "Testing a value's type", text: "`typeof value` returns a string: `\"number\"`, `\"string\"`, `\"boolean\"`, `\"undefined\"`, `\"object\"`… Watch out: `typeof null` is `\"object\"`, so test `null` with `===`.", code: "if (value === null) { /* ... */ }\nif (typeof value === \"number\") { /* ... */ }" },
        hint: 'Test null first: typeof null is "object". Then typeof value === "number", and so on.',
        solution: `function describe(value) {
  if (value === null || value === undefined) return "nothing";
  if (typeof value === "number") return "number";
  if (typeof value === "string") return "text";
  return "other";
}`,
        explanation: 'typeof null is "object" (a historical bug), so null needs its own === test.',
      },
    ],
  },
  'js-1-3': {
    source: { title: 'javascript.info – Loops: while and for', url: INFO + 'while-for' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `The classic **FizzBuzz**. Write \`fizzbuzz(n)\` that returns an array of the numbers from 1 to \`n\`, where:

- multiples of 3 are replaced by \`"Fizz"\`;
- multiples of 5 by \`"Buzz"\`;
- multiples of both 3 and 5 by \`"FizzBuzz"\`.

Hint: \`i % 3 === 0\` tests whether \`i\` is a multiple of 3.`,
        starter: `function fizzbuzz(n) {
  const result = [];
  // your loop here
  return result;
}
`,
        tests: `const r = fizzbuzz(15);
check(r.length === 15, "15 items");
check(r[0] === 1 && r[1] === 2, "starts with 1, 2");
check(r[2] === "Fizz", '3 → "Fizz"');
check(r[4] === "Buzz", '5 → "Buzz"');
check(r[14] === "FizzBuzz", '15 → "FizzBuzz"');`,
        concept: { title: "The for loop and %", text: "`for (start; condition; step)` repeats a block. `%` gives the remainder of a division: `i % 3 === 0` means “i is a multiple of 3”. `else if` chains several tests; the first true one wins.", code: "for (let i = 1; i <= 5; i++) {\n  if (i % 2 === 0) console.log(i, \"even\");\n  else console.log(i, \"odd\");\n}" },
        hint: 'for (let i = 1; i <= n; i++), then test i % 15, then i % 3, then i % 5.',
        solution: `function fizzbuzz(n) {
  const result = [];
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) result.push("FizzBuzz");
    else if (i % 3 === 0) result.push("Fizz");
    else if (i % 5 === 0) result.push("Buzz");
    else result.push(i);
  }
  return result;
}`,
        explanation: 'Test the most specific case first (multiple of 15), otherwise “Fizz” would win for 15.',
      },
      {
        type: 'code', lang: 'js',
        prompt: `Write \`countDigits(n)\` that returns how many digits a positive integer has, using a **while** loop: divide by 10 (\`Math.floor(n / 10)\`) until nothing is left.

\`countDigits(0)\` is \`1\`.`,
        starter: `function countDigits(n) {
  let count = 0;
  return count;
}
`,
        tests: `check(countDigits(7) === 1, "7 → 1");
check(countDigits(2024) === 4, "2024 → 4");
check(countDigits(1000000) === 7, "1000000 → 7");
check(countDigits(0) === 1, "0 → 1");`,
        concept: { title: "while and do...while", text: "`while (condition)` repeats as long as the condition is true. `do { } while (condition)` runs the block **once first**, then checks. `Math.floor(n / 10)` drops the last digit of a number.", code: "let n = 345;\nwhile (n > 0) {\n  console.log(n % 10); // 5, 4, 3\n  n = Math.floor(n / 10);\n}" },
        hint: 'do { count++; n = Math.floor(n / 10); } while (n > 0); runs at least once, which handles 0.',
        solution: `function countDigits(n) {
  let count = 0;
  do {
    count++;
    n = Math.floor(n / 10);
  } while (n > 0);
  return count;
}`,
        explanation: 'while repeats as long as its condition holds; do...while always runs once first, which covers 0. A loop whose condition never becomes false never ends: the app stops it after a few seconds.',
      },
    ],
  },
  'js-2-1': {
    source: { title: 'javascript.info – Functions', url: INFO + 'function-basics' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `Write:

- \`greet(name)\` that returns \`"Hello Ada!"\` for \`"Ada"\`, and \`"Hello you!"\` when no name is given (default parameter);
- \`double\`, an **arrow function** that returns its argument times 2.`,
        starter: `function greet(name) {
}

const double = null; // replace null with an arrow function
`,
        tests: `check(greet("Ada") === "Hello Ada!", 'greet("Ada")');
check(greet() === "Hello you!", "greet() without an argument");
check(typeof double === "function" && double(21) === 42, "double(21) === 42");`,
        concept: { title: "Default parameters and arrow functions", text: "A parameter can have a **default value**, used when the argument is missing. An **arrow function** `(x) => expression` returns its expression directly.", code: "function hello(name = \"friend\") {\n  return `Hi ${name}`;\n}\nconst triple = (x) => x * 3;" },
        hint: 'function greet(name = "you") { return `Hello ${name}!`; } and const double = (x) => x * 2;',
        solution: `function greet(name = "you") {
  return \`Hello \${name}!\`;
}

const double = (x) => x * 2;`,
        explanation: 'A default parameter is written name = "you". A one-line arrow function returns its expression directly.',
      },
      {
        type: 'code', lang: 'js',
        prompt: `Use a **closure**: write \`makeCounter(start)\` that returns a function. Each call to that function returns the next number, starting at \`start + 1\`.

Two counters must be independent.`,
        starter: `function makeCounter(start) {
  return () => start + 1;
}
`,
        tests: `const a = makeCounter(0);
const b = makeCounter(10);
check(a() === 1 && a() === 2, "a counts 1, 2");
check(b() === 11, "b starts at 11");
check(a() === 3, "a is not affected by b");`,
        concept: { title: "Closures", text: "A function created inside another one keeps access to its variables, even after the outer function has returned. Each call of the outer function creates **fresh** variables.", code: "function makeGreeter(word) {\n  let count = 0;\n  return () => `${word} #${++count}`;\n}\nconst hi = makeGreeter(\"hi\");\nhi(); // \"hi #1\"\nhi(); // \"hi #2\"" },
        hint: 'Keep a variable inside makeCounter (let n = start;) and return () => ++n;',
        solution: `function makeCounter(start) {
  let n = start;
  return () => ++n;
}`,
        explanation: 'Each call to makeCounter creates its own n; the returned function keeps it alive. That is private state without a class.',
      },
    ],
  },
  'js-2-2': {
    source: { title: 'javascript.info – Array methods', url: INFO + 'array-methods' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `A shop has a list of products \`{ name, price, stock }\`. Write:

- \`namesInStock(products)\`: the **names** of the products whose stock is above 0 (\`filter\` then \`map\`);
- \`stockValue(products)\`: the sum of \`price * stock\` over all products (\`reduce\`).`,
        starter: `function namesInStock(products) {
}

function stockValue(products) {
}
`,
        tests: `const products = [
  { name: "keyboard", price: 50, stock: 2 },
  { name: "mouse", price: 20, stock: 0 },
  { name: "screen", price: 200, stock: 1 },
];
check(JSON.stringify(namesInStock(products)) === '["keyboard","screen"]', 'namesInStock → ["keyboard", "screen"]');
check(stockValue(products) === 300, "stockValue → 300");
check(stockValue([]) === 0, "stockValue([]) → 0");`,
        concept: { title: "filter, map, reduce", text: "- `array.filter((x) => test)` keeps the matching items;\n- `array.map((x) => value)` transforms each item;\n- `array.reduce((acc, x) => newAcc, start)` combines everything into one value.\n\nThey can be chained.", code: "const users = [{ name: \"Ada\", age: 36 }, { name: \"Bob\", age: 15 }];\nusers.filter((u) => u.age >= 18).map((u) => u.name); // [\"Ada\"]\nusers.reduce((sum, u) => sum + u.age, 0);           // 51" },
        hint: 'products.filter((p) => p.stock > 0).map((p) => p.name); for the sum: reduce((total, p) => total + p.price * p.stock, 0).',
        solution: `function namesInStock(products) {
  return products.filter((p) => p.stock > 0).map((p) => p.name);
}

function stockValue(products) {
  return products.reduce((total, p) => total + p.price * p.stock, 0);
}`,
        explanation: 'filter keeps, map transforms, reduce accumulates. The starting value 0 of reduce handles the empty array.',
      },
      {
        type: 'code', lang: 'js',
        prompt: `Write \`longestWord(sentence)\` that returns the longest word of a sentence (the first one if there is a tie).

Split with \`sentence.split(" ")\`, then keep the longest with \`reduce\`.`,
        starter: `function longestWord(sentence) {
  return sentence;
}
`,
        tests: `check(longestWord("I love JavaScript a lot") === "JavaScript", '"JavaScript"');
check(longestWord("cat dog") === "cat", "first one on a tie");
check(longestWord("hello") === "hello", "a single word");`,
        concept: { title: "split and reduce without a start", text: "`text.split(\" \")` cuts a string into an array of words. Without a starting value, `reduce` starts with the **first item** as the accumulator: handy to keep the “best” item.", code: "[3, 9, 4].reduce((best, x) => (x > best ? x : best)); // 9" },
        hint: 'sentence.split(" ").reduce((best, w) => (w.length > best.length ? w : best))',
        solution: `function longestWord(sentence) {
  return sentence
    .split(" ")
    .reduce((best, word) => (word.length > best.length ? word : best));
}`,
        explanation: 'Without a starting value, reduce starts from the first element. The strict > keeps the first word on a tie.',
      },
    ],
  },
  'js-2-3': {
    source: { title: 'javascript.info – Destructuring assignment', url: INFO + 'destructuring-assignment' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `Write:

- \`summary(person)\` that **destructures** \`{ name, age, city }\` and returns \`"Ada, 36, London"\`. If \`city\` is missing, use \`"unknown city"\`;
- \`birthday(person)\` that returns a **new** person with \`age + 1\`, without changing the original (\`...\` syntax).`,
        starter: `function summary(person) {
}

function birthday(person) {
}
`,
        tests: `const ada = { name: "Ada", age: 36, city: "London" };
check(summary(ada) === "Ada, 36, London", "summary(ada)");
check(summary({ name: "Alan", age: 41 }) === "Alan, 41, unknown city", "default city");
const older = birthday(ada);
check(older && older.age === 37 && older.name === "Ada", "birthday(ada).age === 37");
check(ada.age === 36, "ada was not changed");`,
        concept: { title: "Destructuring and spread", text: "`{ a, b = 1 }` pulls properties into variables, with a default value; it also works directly in a function's parameters. `{ ...obj, key: value }` copies an object and replaces one field.", code: "function label({ title, year = 2024 }) {\n  return `${title} (${year})`;\n}\nconst copy = { ...book, year: 2025 };" },
        hint: 'Destructure in the parameters: function summary({ name, age, city = "unknown city" }). To copy: { ...person, age: person.age + 1 }.',
        solution: `function summary({ name, age, city = "unknown city" }) {
  return \`\${name}, \${age}, \${city}\`;
}

function birthday(person) {
  return { ...person, age: person.age + 1 };
}`,
        explanation: 'You can destructure right in the parameters, with a default value. { ...object } copies the object before one field is replaced.',
      },
      {
        type: 'code', lang: 'js',
        prompt: `Data from an API is often incomplete. Write \`cityOf(user)\` that returns \`user.address.city\`, or \`"unknown"\` when the address or the city is missing, **without crashing**.

Use \`?.\` and \`??\`.`,
        starter: `function cityOf(user) {
  return user.address.city;
}
`,
        tests: `check(cityOf({ address: { city: "Tokyo" } }) === "Tokyo", "Tokyo");
check(cityOf({}) === "unknown", "no address → unknown");
check(cityOf({ address: {} }) === "unknown", "no city → unknown");
check(cityOf({ address: { city: "" } }) === "", "an empty city stays empty (?? only replaces null / undefined)");`,
        concept: { title: "?. and ??", text: "`a?.b` returns `undefined` instead of crashing when `a` is `null` or `undefined`. `x ?? fallback` gives `fallback` only when `x` is `null` or `undefined` (unlike `||`, it keeps `\"\"` and `0`).", code: "const zip = order.address?.zip ?? \"none\";" },
        hint: 'return user.address?.city ?? "unknown";',
        solution: `function cityOf(user) {
  return user.address?.city ?? "unknown";
}`,
        explanation: '?. stops at null / undefined instead of throwing. ?? replaces only null / undefined, unlike || which would also replace "" and 0.',
      },
    ],
  },
  'js-3-1': {
    source: { title: 'javascript.info – Async/await', url: INFO + 'async-await' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `Write:

- \`wait(ms)\` that returns a **promise** resolved after \`ms\` milliseconds (with \`setTimeout\`);
- \`async function loadScore(readScore)\`: awaits \`readScore()\` (an async function) and returns the score **doubled**. If \`readScore\` fails, return \`0\` (\`try / catch\`).`,
        starter: `function wait(ms) {
}

async function loadScore(readScore) {
}
`,
        tests: `const start = Date.now();
await wait(50);
check(Date.now() - start >= 45, "wait(50) waits about 50 ms");
check(await loadScore(async () => 21) === 42, "score 21 → 42");
check(await loadScore(async () => { throw new Error("network"); }) === 0, "error → 0");`,
        concept: { title: "Promises, async, try / catch", text: "`new Promise((resolve) => ...)` creates a promise; call `resolve` when the work is done. In an `async` function, `await` waits for a promise, and `try / catch` catches its errors.", code: "const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));\nasync function demo() {\n  try {\n    await sleep(100);\n  } catch (e) {\n    console.log(\"failed\", e);\n  }\n}" },
        hint: 'return new Promise((resolve) => setTimeout(resolve, ms)); and in loadScore: try { ... await readScore() ... } catch (e) { return 0; }',
        solution: `function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function loadScore(readScore) {
  try {
    const score = await readScore();
    return score * 2;
  } catch (e) {
    return 0;
  }
}`,
        explanation: 'new Promise wraps a callback. Inside an async function, await waits for the result and try / catch catches rejected promises.',
      },
      {
        type: 'code', lang: 'js',
        prompt: `\`fetchJson(url)\` is slow (100 ms per call). Write \`async function loadAll(urls, fetchJson)\` that loads every URL **in parallel** with \`Promise.all\` and returns the array of results, in order.

Loading 3 URLs must take about 100 ms, not 300.`,
        starter: `async function loadAll(urls, fetchJson) {
  const results = [];
  for (const url of urls) {
    results.push(await fetchJson(url));
  }
  return results;
}
`,
        tests: `const fetchJson = (url) => new Promise((r) => setTimeout(() => r(url.toUpperCase()), 100));
const t0 = Date.now();
const data = await loadAll(["a", "b", "c"], fetchJson);
const elapsed = Date.now() - t0;
check(JSON.stringify(data) === '["A","B","C"]', "results in order");
check(elapsed < 200, "in parallel (" + elapsed + " ms)");`,
        concept: { title: "Promise.all", text: "`Promise.all(promises)` waits for **all** the promises at once and gives an array of their results, in the same order. Start the calls first (with `map`), then wait for them together.", code: "const [user, posts] = await Promise.all([getUser(), getPosts()]);\nconst pages = await Promise.all(ids.map((id) => getPage(id)));" },
        hint: 'return Promise.all(urls.map((url) => fetchJson(url)));',
        solution: `async function loadAll(urls, fetchJson) {
  return Promise.all(urls.map((url) => fetchJson(url)));
}`,
        explanation: 'await inside a loop waits for each call before starting the next. Starting them all, then Promise.all, runs them at the same time and keeps the order.',
      },
    ],
  },
} satisfies Practice;
