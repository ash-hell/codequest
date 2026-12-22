import type { Practice } from './index';

// Follows the sections of javascript.info, "The Modern JavaScript Tutorial"; exercises written for this app.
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
expect(age, 36, "age is 36");
expect(message, "Ada is 36", 'message is "Ada is 36"');`,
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
expect(describe("hi"), "text", '"hi" → text');
expect(describe(null), "nothing", "null → nothing");
expect(describe(undefined), "nothing", "undefined → nothing");
expect(describe([1]), "other", "[1] → other");`,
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
expect(r.length, 15, "15 items");
check(r[0] === 1 && r[1] === 2, "starts with 1, 2");
expect(r[2], "Fizz", '3 → "Fizz"');
expect(r[4], "Buzz", '5 → "Buzz"');
expect(r[14], "FizzBuzz", '15 → "FizzBuzz"');`,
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
expect(countDigits(2024), 4, "2024 → 4");
expect(countDigits(1000000), 7, "1000000 → 7");
expect(countDigits(0), 1, "0 → 1");`,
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
expect(greet(), "Hello you!", "greet() without an argument");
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
expect(b(), 11, "b starts at 11");
expect(a(), 3, "a is not affected by b");`,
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
expect(JSON.stringify(namesInStock(products)), '["keyboard","screen"]', 'namesInStock → ["keyboard", "screen"]');
expect(stockValue(products), 300, "stockValue → 300");
expect(stockValue([]), 0, "stockValue([]) → 0");`,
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
expect(longestWord("cat dog"), "cat", "first one on a tie");
expect(longestWord("hello"), "hello", "a single word");`,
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
expect(summary(ada), "Ada, 36, London", "summary(ada)");
expect(summary({ name: "Alan", age: 41 }), "Alan, 41, unknown city", "default city");
const older = birthday(ada);
check(older && older.age === 37 && older.name === "Ada", "birthday(ada).age === 37");
expect(ada.age, 36, "ada was not changed");`,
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
expect(cityOf({}), "unknown", "no address → unknown");
expect(cityOf({ address: {} }), "unknown", "no city → unknown");
expect(cityOf({ address: { city: "" } }), "", "an empty city stays empty (?? only replaces null / undefined)");`,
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
expect(await loadScore(async () => 21), 42, "score 21 → 42");
expect(await loadScore(async () => { throw new Error("network"); }), 0, "error → 0");`,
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
expect(JSON.stringify(data), '["A","B","C"]', "results in order");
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
  'js-1-4': {
    source: { title: 'javascript.info – Basic operators, maths', url: INFO + 'operators' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `Write \`splitTime(totalSeconds)\` that returns an object \`{ h, m, s }\`: hours, minutes and seconds, using \`Math.floor\` and \`%\`.

\`splitTime(3725)\` → \`{ h: 1, m: 2, s: 5 }\``,
        starter: `function splitTime(totalSeconds) {
  return { h: totalSeconds / 3600, m: 0, s: 0 };
}`,
        tests: `expect(splitTime(3725), { h: 1, m: 2, s: 5 }, "3725 seconds")
expect(splitTime(59), { h: 0, m: 0, s: 59 }, "59 seconds")
expect(splitTime(86399), { h: 23, m: 59, s: 59 }, "one second before midnight")`,
        concept: { title: 'Division and remainder', text: '`Math.floor(a / b)` is how many whole times `b` fits in `a`; `a % b` is what is left. Chain them: take the hours, then work on the remaining seconds.', code: 'const eggs = 27;\nconst boxes = Math.floor(eggs / 12);  // 2\nconst loose = eggs % 12;              // 3' },
        hint: 'h = Math.floor(total / 3600); m = Math.floor((total % 3600) / 60); s = total % 60.',
        solution: `function splitTime(totalSeconds) {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return { h, m, s };
}`,
        explanation: '{ h, m, s } is the shorthand for { h: h, m: m, s: s }.',
      },
      {
        type: 'code', lang: 'js',
        prompt: `This age check has a bug: the age comes from a form, as a **string**, and \`"9" >= "18"\` is \`true\`. Fix \`isAdult(ageText)\` so it compares **numbers**.`,
        starter: `function isAdult(ageText) {
  return ageText >= "18";
}`,
        tests: `expect(isAdult("9"), false, "9 is not adult")
expect(isAdult("18"), true, "18 is adult")
expect(isAdult("42"), true, "42 is adult")
expect(isAdult("120"), true, "120 is adult")`,
        concept: { title: 'Comparing strings vs numbers', text: 'Two strings are compared character by character: `"9" > "18"` because `"9"` comes after `"1"`. Convert first with `Number(text)` or `+text`, then compare with a number.', code: '"10" > "9";            // false (strings)\nNumber("10") > 9;      // true' },
        hint: 'return Number(ageText) >= 18;',
        solution: `function isAdult(ageText) {
  return Number(ageText) >= 18;
}`,
        explanation: 'Comparing a string with a number would also convert ("9" >= 18), but converting explicitly makes the intent clear.',
      },
    ],
  },
  'js-1-5': {
    source: { title: 'javascript.info – Logical operators', url: INFO + 'logical-operators' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `A museum ticket discount: write \`discount(age)\` that returns:

- \`0.5\` for children under 12 and seniors from 65;
- \`0.2\` for ages 12 to 25;
- \`0\` otherwise.

Then \`displayName(user)\`: the user's \`nickname\`, else their \`name\`, else \`"Anonymous"\`; an empty nickname \`""\` counts as **set**.`,
        starter: `function discount(age) {
  return 0;
}

function displayName(user) {
  return user.nickname || user.name || "Anonymous";
}`,
        tests: `expect(discount(8), 0.5, "child")
expect(discount(70), 0.5, "senior")
expect(discount(20), 0.2, "young adult")
expect(discount(40), 0, "full price")
expect(displayName({ name: "Ada" }), "Ada", "no nickname")
expect(displayName({}), "Anonymous", "nothing set")
expect(displayName({ nickname: "", name: "Ada" }), "", "an empty nickname is kept")`,
        concept: { title: '|| and ??', text: 'Combine conditions with `||` (or) and `&&` (and). For default values, `??` only skips `null` and `undefined`, while `||` also skips `""` and `0`.', code: 'if (day === "sat" || day === "sun") weekend = true;\nconst title = settings.title ?? "Untitled";' },
        hint: 'if (age < 12 || age >= 65) return 0.5; if (age <= 25) return 0.2; return 0. For the name: user.nickname ?? user.name ?? "Anonymous".',
        solution: `function discount(age) {
  if (age < 12 || age >= 65) return 0.5;
  if (age <= 25) return 0.2;
  return 0;
}

function displayName(user) {
  return user.nickname ?? user.name ?? "Anonymous";
}`,
        explanation: 'The first test already handles under-12s, so age <= 25 only sees ages from 12.',
      },
      {
        type: 'code', lang: 'js',
        prompt: `Write \`dayType(day)\` with a **switch**: \`"saturday"\` and \`"sunday"\` give \`"weekend"\`; the five other days give \`"weekday"\`; anything else gives \`"unknown"\`. Group the cases instead of repeating the return.`,
        starter: `function dayType(day) {
  switch (day) {
    case "saturday":
      return "weekend";
  }
}`,
        tests: `expect(dayType("sunday"), "weekend", "sunday")
expect(dayType("monday"), "weekday", "monday")
expect(dayType("friday"), "weekday", "friday")
expect(dayType("someday"), "unknown", "unknown day")`,
        concept: { title: 'Grouped cases', text: 'Cases without `break` (or `return`) fall through to the next one, so several `case` lines can share one body. `default` catches every other value.', code: 'switch (key) {\n  case "y":\n  case "Y":\n    return true;\n  default:\n    return false;\n}' },
        hint: 'case "saturday": case "sunday": return "weekend"; case "monday": … case "friday": return "weekday"; default: return "unknown";',
        solution: `function dayType(day) {
  switch (day) {
    case "saturday":
    case "sunday":
      return "weekend";
    case "monday":
    case "tuesday":
    case "wednesday":
    case "thursday":
    case "friday":
      return "weekday";
    default:
      return "unknown";
  }
}`,
        explanation: 'switch uses strict equality: "Monday" with a capital M would be "unknown".',
      },
    ],
  },
  'js-2-4': {
    source: { title: 'javascript.info – Object methods, "this"', url: INFO + 'object-methods' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `Create an object \`calculator\` with three methods:

- \`set(a, b)\` stores the two values as properties of the object;
- \`sum()\` returns their sum;
- \`mul()\` returns their product.

Use \`this\`.`,
        starter: `const calculator = {
  set(a, b) {},
  sum() {
    return a + b;
  },
};`,
        tests: `calculator.set(3, 4);
expect(calculator.sum(), 7, "sum")
expect(calculator.mul(), 12, "mul")
calculator.set(10, 2);
expect(calculator.sum(), 12, "values can change")`,
        concept: { title: 'this in methods', text: 'Inside a method, `this` is the object the method was called on: `this.a = a` stores a property, `this.a` reads it back from another method.', code: 'const box = {\n  fill(n) { this.items = n; },\n  count() { return this.items; },\n};' },
        hint: 'set(a, b) { this.a = a; this.b = b; }, sum() { return this.a + this.b; }, mul() { return this.a * this.b; }',
        solution: `const calculator = {
  set(a, b) {
    this.a = a;
    this.b = b;
  },
  sum() {
    return this.a + this.b;
  },
  mul() {
    return this.a * this.b;
  },
};`,
        explanation: 'Without this, a and b inside sum() are unknown names: the parameters of set only exist during that call.',
      },
      {
        type: 'code', lang: 'js',
        prompt: `Write a constructor function \`Accumulator(startingValue)\`:

- it stores the current total in a \`value\` property;
- its method \`add(n)\` adds \`n\` and **returns \`this\`**, so calls can be chained.`,
        starter: `function Accumulator(startingValue) {
  this.value = startingValue;
}`,
        tests: `const acc = new Accumulator(10);
acc.add(5).add(2);
expect(acc.value, 17, "10 + 5 + 2")
const other = new Accumulator(0);
expect(other.add(1).value, 1, "each accumulator is separate")`,
        concept: { title: 'new and this', text: '`new F(…)` creates an empty object, runs `F` with `this` set to it, and returns it. Methods assigned to `this` in the constructor exist on every instance. Returning `this` from a method allows `obj.add(1).add(2)`.', code: 'function Counter() {\n  this.n = 0;\n  this.inc = function () {\n    this.n++;\n    return this;\n  };\n}' },
        hint: 'this.add = function (n) { this.value += n; return this; };',
        solution: `function Accumulator(startingValue) {
  this.value = startingValue;
  this.add = function (n) {
    this.value += n;
    return this;
  };
}`,
        explanation: 'With an arrow function, this would also work here (it takes this from the constructor); with a class, add would be shared through the prototype.',
      },
    ],
  },
  'js-2-5': {
    source: { title: 'javascript.info – Strings', url: INFO + 'string' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `Write:

- \`ucFirst(str)\`: the string with its first character in upper case (an empty string stays empty);
- \`truncate(str, maxLength)\`: if \`str\` is longer than \`maxLength\`, cut it so that, with \`"…"\` added at the end, the result is exactly \`maxLength\` characters.`,
        starter: `function ucFirst(str) {
  return str.toUpperCase();
}

function truncate(str, maxLength) {
  return str;
}`,
        tests: `expect(ucFirst("john"), "John", "ucFirst")
expect(ucFirst(""), "", "empty string")
expect(truncate("What I'd like to tell on this topic is:", 20), "What I'd like to te…", "truncated to 20")
expect(truncate("Hi everyone!", 20), "Hi everyone!", "short strings unchanged")`,
        concept: { title: 'Building new strings', text: 'Strings cannot be modified: build a new one. `str[0]` is the first character (undefined for ""), `str.slice(1)` the rest, `str.slice(0, n)` the first n characters.', code: 'const word = "hello";\nconst shout = word[0].toUpperCase() + word.slice(1);\nconst short = word.slice(0, 3);   // "hel"' },
        hint: 'ucFirst: if (!str) return str; return str[0].toUpperCase() + str.slice(1). truncate: str.length > maxLength ? str.slice(0, maxLength - 1) + "…" : str',
        solution: `function ucFirst(str) {
  if (!str) return str;
  return str[0].toUpperCase() + str.slice(1);
}

function truncate(str, maxLength) {
  return str.length > maxLength ? str.slice(0, maxLength - 1) + "…" : str;
}`,
        explanation: '"…" is a single character (an ellipsis), so only one character is removed to make room for it.',
      },
      {
        type: 'code', lang: 'js',
        prompt: `Prices are stored in **cents** to avoid floating-point errors. Write:

- \`formatPrice(cents)\`: \`1205\` → \`"12.05"\` (always two digits after the dot), without \`toFixed\`;
- \`parseAmount(text)\`: \`"$120"\` → \`120\`, reading the number after the currency sign.`,
        starter: `function formatPrice(cents) {
  return String(cents / 100);
}

function parseAmount(text) {
  return Number(text);
}`,
        tests: `expect(formatPrice(1205), "12.05", "1205 cents")
expect(formatPrice(1250), "12.50", "keeps the trailing zero")
expect(formatPrice(7), "0.07", "less than a euro")
expect(parseAmount("$120"), 120, "$120")
expect(parseAmount("€9.5"), 9.5, "€9.5")`,
        concept: { title: 'Integer maths and padStart', text: '`Math.floor(cents / 100)` gives the euros, `cents % 100` the cents. `String(n).padStart(2, "0")` adds a leading zero when needed. `text.slice(1)` drops the first character before `Number()`.', code: 'String(5).padStart(2, "0");   // "05"\nNumber("$3".slice(1));        // 3' },
        hint: 'return `${Math.floor(cents / 100)}.${String(cents % 100).padStart(2, "0")}`; and Number(text.slice(1)).',
        solution: `function formatPrice(cents) {
  const units = Math.floor(cents / 100);
  const rest = String(cents % 100).padStart(2, "0");
  return \`\${units}.\${rest}\`;
}

function parseAmount(text) {
  return Number(text.slice(1));
}`,
        explanation: 'Integers are exact in JavaScript up to 2^53: counting cents avoids 0.1 + 0.2 surprises.',
      },
    ],
  },
  'js-2-6': {
    source: { title: 'javascript.info – Map and Set', url: INFO + 'map-set' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `Write:

- \`unique(arr)\`: the array without duplicates, in the order of first appearance (use a \`Set\`);
- \`countBy(words)\`: a \`Map\` from each word to how many times it appears.`,
        starter: `function unique(arr) {
  return arr;
}

function countBy(words) {
  return new Map();
}`,
        tests: `expect(unique(["Hare", "Krishna", "Hare", "Krishna", ":-O"]), ["Hare", "Krishna", ":-O"], "unique")
const counts = countBy(["a", "b", "a", "c", "a"]);
check(counts instanceof Map, "countBy returns a Map")
expect(counts.get("a"), 3, "a appears 3 times")
expect(counts.get("c"), 1, "c appears once")`,
        concept: { title: 'Set and Map', text: '`new Set(arr)` keeps one copy of each value; `[...set]` turns it back into an array. A Map counts with `map.set(key, (map.get(key) ?? 0) + 1)`.', code: 'const seen = new Set([1, 1, 2]);   // {1, 2}\nconst m = new Map();\nm.set("x", (m.get("x") ?? 0) + 1);' },
        hint: 'return [...new Set(arr)]; for countBy: const map = new Map(); for (const w of words) map.set(w, (map.get(w) ?? 0) + 1); return map;',
        solution: `function unique(arr) {
  return [...new Set(arr)];
}

function countBy(words) {
  const map = new Map();
  for (const word of words) {
    map.set(word, (map.get(word) ?? 0) + 1);
  }
  return map;
}`,
        explanation: 'Sets and Maps keep insertion order, which is why unique keeps the first appearance order.',
      },
      {
        type: 'code', lang: 'js',
        prompt: `\`salaries\` maps names to salaries. Write:

- \`sumSalaries(salaries)\` with \`Object.values\` (0 for an empty object);
- \`topEarner(salaries)\`: the **name** of the best paid, with \`Object.entries\` (\`null\` if empty);
- \`toPublicJson(user)\`: \`JSON.stringify\` of the user **without** its \`password\` property (use a replacer function).`,
        starter: `function sumSalaries(salaries) {
  return 0;
}

function topEarner(salaries) {
  return null;
}

function toPublicJson(user) {
  return JSON.stringify(user);
}`,
        tests: `const salaries = { John: 100, Pete: 300, Mary: 250 };
expect(sumSalaries(salaries), 650, "sumSalaries")
expect(sumSalaries({}), 0, "empty")
expect(topEarner(salaries), "Pete", "topEarner")
expect(topEarner({}), null, "no one")
expect(JSON.parse(toPublicJson({ name: "Ada", password: "s3cret", age: 36 })), { name: "Ada", age: 36 }, "password removed")`,
        concept: { title: 'Objects as arrays', text: '`Object.values(obj)` and `Object.entries(obj)` give arrays you can `reduce`. `JSON.stringify(value, replacer)` calls `replacer(key, value)` for every property: returning `undefined` leaves it out.', code: 'Object.entries({ a: 1, b: 5 })\n  .reduce((best, e) => (e[1] > best[1] ? e : best));\nJSON.stringify(obj, (k, v) => (k === "secret" ? undefined : v));' },
        hint: 'Object.values(s).reduce((a, b) => a + b, 0); for topEarner, loop over Object.entries and keep the best pair; replacer: (key, value) => key === "password" ? undefined : value',
        solution: `function sumSalaries(salaries) {
  return Object.values(salaries).reduce((sum, s) => sum + s, 0);
}

function topEarner(salaries) {
  let best = null;
  for (const [name, salary] of Object.entries(salaries)) {
    if (best === null || salary > salaries[best]) best = name;
  }
  return best;
}

function toPublicJson(user) {
  return JSON.stringify(user, (key, value) => (key === "password" ? undefined : value));
}`,
        explanation: 'Removing sensitive fields at serialization time means a forgotten password can never leak through this function.',
      },
    ],
  },
  'js-3-2': {
    source: { title: 'javascript.info – Recursion and stack', url: INFO + 'recursion' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `Write two **recursive** functions:

- \`sumTo(n)\`: \`1 + 2 + … + n\`;
- \`listToArray(list)\`: turns a linked list \`{ value, next }\` (the last \`next\` is \`null\`) into an array of values.`,
        starter: `function sumTo(n) {
  return n;
}

function listToArray(list) {
  return [];
}`,
        tests: `expect(sumTo(1), 1, "sumTo(1)")
expect(sumTo(100), 5050, "sumTo(100)")
const list = { value: 1, next: { value: 2, next: { value: 3, next: null } } };
expect(listToArray(list), [1, 2, 3], "listToArray")
expect(listToArray({ value: 9, next: null }), [9], "one item")`,
        concept: { title: 'Base case and step', text: 'A recursive function handles the simplest input directly (the **base case**), and otherwise calls itself on a smaller input. For a list: the current value, followed by the array of the rest.', code: 'function length(list) {\n  if (list === null) return 0;\n  return 1 + length(list.next);\n}' },
        hint: 'sumTo: n === 1 ? 1 : n + sumTo(n - 1). listToArray: list.next === null ? [list.value] : [list.value, ...listToArray(list.next)]',
        solution: `function sumTo(n) {
  return n === 1 ? 1 : n + sumTo(n - 1);
}

function listToArray(list) {
  if (list.next === null) return [list.value];
  return [list.value, ...listToArray(list.next)];
}`,
        explanation: 'sumTo has a formula too: n * (n + 1) / 2. Recursion is the natural fit for the list, whose structure is recursive.',
      },
      {
        type: 'code', lang: 'js',
        prompt: `Write:

- \`sumAll(...numbers)\`: the sum of any number of arguments (**rest** parameter);
- \`maxOf(arr)\`: the largest number of an array, using \`Math.max\` and **spread**;
- \`merge(a, b)\`: a new object with the properties of both (b wins on conflicts), with object spread.`,
        starter: `function sumAll(numbers) {
  return 0;
}

function maxOf(arr) {
  return Math.max(arr);
}

function merge(a, b) {
  return a;
}`,
        tests: `expect(sumAll(1, 2, 3, 4), 10, "sumAll(1, 2, 3, 4)")
expect(sumAll(), 0, "no arguments")
expect(maxOf([3, 9, 2]), 9, "maxOf")
const a = { x: 1, y: 1 };
expect(merge(a, { y: 2, z: 3 }), { x: 1, y: 2, z: 3 }, "merge")
expect(a, { x: 1, y: 1 }, "a is not modified")`,
        concept: { title: 'Three dots', text: 'In a parameter list, `...rest` **collects** the arguments into an array. In a call or a literal, `...arr` **spreads** them out: `Math.max(...arr)`, `{ ...a, ...b }`.', code: 'function log(first, ...others) { return others.length; }\nconst copy = { ...settings, theme: "dark" };' },
        hint: 'function sumAll(...numbers) { return numbers.reduce((s, n) => s + n, 0); } — Math.max(...arr) — ({ ...a, ...b })',
        solution: `function sumAll(...numbers) {
  return numbers.reduce((sum, n) => sum + n, 0);
}

function maxOf(arr) {
  return Math.max(...arr);
}

function merge(a, b) {
  return { ...a, ...b };
}`,
        explanation: 'Math.max(arr) with an array gives NaN: it expects separate numbers, which spread provides.',
      },
    ],
  },
  'js-3-3': {
    source: { title: 'javascript.info – Variable scope, closure', url: INFO + 'closure' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `Write \`createAccount(initial)\` that returns an object with three methods: \`deposit(amount)\`, \`withdraw(amount)\` (throws an \`Error\` if the balance would go negative) and \`balance()\`.

The balance must be **private**: there is no \`balance\` property to change from outside, only a variable in the closure.`,
        starter: `function createAccount(initial) {
  return {
    balance: initial,
  };
}`,
        tests: `const acc = createAccount(100);
acc.deposit(50);
acc.withdraw(30);
expect(acc.balance(), 120, "100 + 50 - 30")
let threw = false;
try { acc.withdraw(500); } catch (e) { threw = true; }
check(threw, "withdrawing too much throws")
expect(acc.balance(), 120, "a failed withdrawal changes nothing")
check(!("total" in acc) && typeof acc.balance === "function", "no public balance property")`,
        concept: { title: 'Private state with closures', text: 'A `let` variable inside the outer function is only reachable by the functions created there. Return an object of methods that use it: the outside world can call them but never touch the variable.', code: 'function createId() {\n  let last = 0;\n  return { next: () => ++last };\n}' },
        hint: 'let total = initial; return { deposit(n) { total += n; }, withdraw(n) { if (n > total) throw new Error("Insufficient funds"); total -= n; }, balance() { return total; } };',
        solution: `function createAccount(initial) {
  let total = initial;
  return {
    deposit(amount) {
      total += amount;
    },
    withdraw(amount) {
      if (amount > total) throw new Error("Insufficient funds");
      total -= amount;
    },
    balance() {
      return total;
    },
  };
}`,
        explanation: 'Classes offer the same with #private fields; closures were the original way, and are still common.',
      },
      {
        type: 'code', lang: 'js',
        prompt: `Write two **function factories** for array methods:

- \`inBetween(a, b)\`: returns a function for \`filter\` that keeps values between \`a\` and \`b\` included;
- \`byField(name)\`: returns a compare function for \`sort\` that orders objects by that field.`,
        starter: `function inBetween(a, b) {
  return true;
}

function byField(name) {
  return 0;
}`,
        tests: `expect([1, 2, 3, 4, 5, 6, 7].filter(inBetween(3, 6)), [3, 4, 5, 6], "inBetween(3, 6)")
const users = [{ name: "John", age: 20 }, { name: "Pete", age: 18 }, { name: "Ann", age: 19 }];
expect([...users].sort(byField("age")).map((u) => u.name), ["Pete", "Ann", "John"], "byField('age')")
expect([...users].sort(byField("name")).map((u) => u.name), ["Ann", "John", "Pete"], "byField('name')")`,
        concept: { title: 'Functions that return functions', text: 'The returned function remembers the arguments of the factory through its closure: `inBetween(3, 6)` creates a test that knows 3 and 6. A compare function returns a negative number, 0 or a positive number.', code: 'const longerThan = (n) => (word) => word.length > n;\n["hi", "hello"].filter(longerThan(3));   // ["hello"]' },
        hint: 'return (x) => x >= a && x <= b; and return (x, y) => (x[name] > y[name] ? 1 : -1);',
        solution: `function inBetween(a, b) {
  return (x) => x >= a && x <= b;
}

function byField(name) {
  return (x, y) => (x[name] > y[name] ? 1 : -1);
}`,
        explanation: 'The calls read like sentences: filter(inBetween(3, 6)), sort(byField("age")).',
      },
    ],
  },
  'js-3-4': {
    source: { title: 'javascript.info – Decorators and forwarding, call/apply', url: INFO + 'call-apply-decorators' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `Write the decorator \`spy(func)\`: it returns a wrapper that calls \`func\` normally (same arguments, same \`this\`, same result) and records the arguments of each call in \`wrapper.calls\` (an array of arrays).`,
        starter: `function spy(func) {
  return func;
}`,
        tests: `function work(a, b) { return a + b; }
const spied = spy(work);
expect(spied(1, 2), 3, "the result is unchanged")
spied(4, 5);
expect(spied.calls, [[1, 2], [4, 5]], "calls are recorded")
const obj = { k: 10, add: spy(function (n) { return this.k + n; }) };
expect(obj.add(1), 11, "this is passed along")`,
        concept: { title: 'Forwarding with apply', text: 'A wrapper receives `...args` and calls the original with `func.apply(this, args)`: the same `this` and the same arguments. Functions are objects, so the wrapper can carry a `calls` property.', code: 'function logged(func) {\n  function wrapper(...args) {\n    console.log(args);\n    return func.apply(this, args);\n  }\n  return wrapper;\n}' },
        hint: 'function wrapper(...args) { wrapper.calls.push(args); return func.apply(this, args); } wrapper.calls = []; return wrapper;',
        solution: `function spy(func) {
  function wrapper(...args) {
    wrapper.calls.push(args);
    return func.apply(this, args);
  }
  wrapper.calls = [];
  return wrapper;
}`,
        explanation: 'The wrapper must be a normal function, not an arrow: an arrow would not receive the this of the call.',
      },
      {
        type: 'code', lang: 'js',
        prompt: `Write \`debounce(f, ms)\`: it returns a function that, when called many times in a row, calls \`f\` **only once**, \`ms\` milliseconds after the **last** call, with the arguments of that last call.`,
        starter: `function debounce(f, ms) {
  return f;
}`,
        tests: `const received = [];
const save = debounce((text) => received.push(text), 50);
save("a");
save("ab");
save("abc");
expect(received, [], "nothing runs immediately")
await new Promise((r) => setTimeout(r, 120));
expect(received, ["abc"], "only the last call ran, once")`,
        concept: { title: 'Restarting a timer', text: 'Keep the timer ID in the closure. Each call cancels the previous timer with `clearTimeout` and starts a new one: only the last call survives long enough to run.', code: 'let timer;\nfunction onType() {\n  clearTimeout(timer);\n  timer = setTimeout(search, 300);\n}' },
        hint: 'let timer; return function (...args) { clearTimeout(timer); timer = setTimeout(() => f.apply(this, args), ms); };',
        solution: `function debounce(f, ms) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => f.apply(this, args), ms);
  };
}`,
        explanation: 'The arrow inside setTimeout keeps the this of the wrapper, so debounced methods still work.',
      },
    ],
  },
  'js-4-1': {
    source: { title: 'javascript.info – Prototypal inheritance', url: INFO + 'prototype-inheritance' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `Create an object \`animal\` with a property \`sound: "..."\` and a method \`speak()\` returning \`"<name> says <sound>"\`.

Then create \`dog\` with \`Object.create(animal)\`, give it \`name: "Rex"\` and its own \`sound: "woof"\`. \`dog.speak()\` must come from \`animal\`, not be copied.`,
        starter: `const animal = {};
const dog = {};`,
        tests: `expect(dog.speak(), "Rex says woof", "dog.speak()")
check(Object.getPrototypeOf(dog) === animal, "dog's prototype is animal")
check(!Object.hasOwn(dog, "speak"), "speak is inherited, not copied")
expect(animal.sound, "...", "animal keeps its own sound")`,
        concept: { title: 'Object.create', text: '`Object.create(proto)` makes an empty object whose prototype is `proto`. Missing properties are looked up in `proto`; properties you write land on the new object. Inherited methods receive the new object as `this`.', code: 'const base = { greet() { return "hi " + this.name; } };\nconst ann = Object.create(base);\nann.name = "Ann";\nann.greet();   // "hi Ann"' },
        hint: 'const animal = { sound: "...", speak() { return `${this.name} says ${this.sound}`; } }; const dog = Object.create(animal); dog.name = "Rex"; dog.sound = "woof";',
        solution: `const animal = {
  sound: "...",
  speak() {
    return \`\${this.name} says \${this.sound}\`;
  },
};

const dog = Object.create(animal);
dog.name = "Rex";
dog.sound = "woof";`,
        explanation: 'dog.sound shadows animal.sound; deleting it would make the inherited "..." visible again.',
      },
      {
        type: 'code', lang: 'js',
        prompt: `Write a constructor function \`Rabbit(name)\` and put a method \`jump()\` (returning \`"<name> jumps!"\`) on \`Rabbit.prototype\`, so that all rabbits **share** one function.`,
        starter: `function Rabbit(name) {
  this.name = name;
  this.jump = function () {
    return this.name + " jumps!";
  };
}`,
        tests: `const a = new Rabbit("White"), b = new Rabbit("Black");
expect(a.jump(), "White jumps!", "a.jump()")
check(a.jump === b.jump, "the method is shared through the prototype")
check(!Object.hasOwn(a, "jump"), "jump is not an own property")`,
        concept: { title: 'F.prototype', text: 'Objects created by `new F()` get `F.prototype` as their prototype. Methods placed there exist once in memory and are found through the chain, instead of being recreated for each instance.', code: 'function Car(model) { this.model = model; }\nCar.prototype.describe = function () {\n  return "A " + this.model;\n};' },
        hint: 'Remove this.jump from the constructor and write Rabbit.prototype.jump = function () { return this.name + " jumps!"; };',
        solution: `function Rabbit(name) {
  this.name = name;
}

Rabbit.prototype.jump = function () {
  return this.name + " jumps!";
};`,
        explanation: 'This is what class syntax does for you: methods written in a class body go to its prototype.',
      },
    ],
  },
  'js-4-2': {
    source: { title: 'javascript.info – Class basic syntax', url: INFO + 'class' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `Write a class \`Temperature\`:

- \`constructor(celsius)\`;
- a getter and a setter \`fahrenheit\` (°F = °C × 9 / 5 + 32): setting it updates \`celsius\`;
- a **static** method \`fromFahrenheit(f)\` returning a new \`Temperature\`.`,
        starter: `class Temperature {
  constructor(celsius) {
    this.celsius = celsius;
  }
}`,
        tests: `const t = new Temperature(25);
expect(t.fahrenheit, 77, "25 °C is 77 °F")
t.fahrenheit = 86;
expect(t.celsius, 30, "setting 86 °F gives 30 °C")
const boiling = Temperature.fromFahrenheit(212);
check(boiling instanceof Temperature, "fromFahrenheit returns a Temperature")
expect(boiling.celsius, 100, "212 °F is 100 °C")`,
        concept: { title: 'get, set and static', text: '`get name() {…}` runs when the property is read, `set name(value) {…}` when it is assigned. `static` methods are called on the class itself: `Temperature.fromFahrenheit(…)`.', code: 'class User {\n  get upperName() { return this.name.toUpperCase(); }\n  static guest() { return new User("guest"); }\n}' },
        hint: 'get fahrenheit() { return this.celsius * 9 / 5 + 32; } set fahrenheit(f) { this.celsius = (f - 32) * 5 / 9; } static fromFahrenheit(f) { const t = new Temperature(0); t.fahrenheit = f; return t; }',
        solution: `class Temperature {
  constructor(celsius) {
    this.celsius = celsius;
  }

  get fahrenheit() {
    return (this.celsius * 9) / 5 + 32;
  }

  set fahrenheit(f) {
    this.celsius = ((f - 32) * 5) / 9;
  }

  static fromFahrenheit(f) {
    const t = new Temperature(0);
    t.fahrenheit = f;
    return t;
  }
}`,
        explanation: 'Only celsius is stored; fahrenheit is computed, so the two can never disagree.',
      },
      {
        type: 'code', lang: 'js',
        prompt: `Write a class \`Stack\` with a **private** field \`#items\` and the methods \`push(x)\`, \`pop()\`, \`peek()\` (the top without removing it) and a getter \`size\`.

Then \`LimitedStack extends Stack\`: \`constructor(limit)\`, and \`push\` throws an \`Error\` when the stack is full (use \`super.push\`).`,
        starter: `class Stack {
  items = [];
}`,
        tests: `const s = new Stack();
s.push(1); s.push(2);
expect(s.peek(), 2, "peek")
expect(s.pop(), 2, "pop")
expect(s.size, 1, "size")
check(s.items === undefined, "items are private")
const ls = new LimitedStack(2);
ls.push("a"); ls.push("b");
let threw = false;
try { ls.push("c"); } catch (e) { threw = true; }
check(threw, "a full LimitedStack throws")
expect(ls.size, 2, "nothing was added")`,
        concept: { title: 'Private fields and super', text: '`#items = []` is reachable only inside the class body, even subclasses cannot read it: they use the public methods. In a subclass, `super(...)` calls the parent constructor and `super.push(x)` the parent method.', code: 'class Child extends Parent {\n  constructor(x) {\n    super();\n    this.x = x;\n  }\n  greet() { return super.greet() + "!"; }\n}' },
        hint: 'Stack: #items = []; push(x) { this.#items.push(x); } pop() { return this.#items.pop(); } peek() { return this.#items.at(-1); } get size() { return this.#items.length; }. LimitedStack: constructor(limit) { super(); this.limit = limit; } push(x) { if (this.size >= this.limit) throw new Error("Stack is full"); super.push(x); }',
        solution: `class Stack {
  #items = [];

  push(x) {
    this.#items.push(x);
  }

  pop() {
    return this.#items.pop();
  }

  peek() {
    return this.#items.at(-1);
  }

  get size() {
    return this.#items.length;
  }
}

class LimitedStack extends Stack {
  constructor(limit) {
    super();
    this.limit = limit;
  }

  push(x) {
    if (this.size >= this.limit) throw new Error("Stack is full");
    super.push(x);
  }
}`,
        explanation: 'LimitedStack never touches #items: it relies on size and super.push, so Stack can change its storage freely.',
      },
    ],
  },
  'js-4-3': {
    source: { title: 'javascript.info – Custom errors, extending Error', url: INFO + 'custom-errors' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `Write a class \`ValidationError\` that extends \`Error\` (its \`name\` is \`"ValidationError"\`), then \`readUser(json)\`:

- it parses the JSON and returns the user;
- if \`name\` or \`age\` is missing, it throws a \`ValidationError\` with the message \`"No field: name"\` (or \`age\`);
- invalid JSON keeps throwing the original \`SyntaxError\`.`,
        starter: `function readUser(json) {
  return JSON.parse(json);
}`,
        tests: `expect(readUser('{"name": "Ada", "age": 36}'), { name: "Ada", age: 36 }, "a valid user")
let err = null;
try { readUser('{"age": 36}'); } catch (e) { err = e; }
check(err instanceof ValidationError, "missing name: ValidationError")
expect(err && err.message, "No field: name", "message")
expect(err && err.name, "ValidationError", "name property")
let syntax = null;
try { readUser("{bad json"); } catch (e) { syntax = e; }
check(syntax instanceof SyntaxError, "bad JSON: SyntaxError")`,
        concept: { title: 'Extending Error', text: '`class MyError extends Error { constructor(message) { super(message); this.name = "MyError"; } }` gives an error with a stack trace that `instanceof` can recognize. `throw new MyError("…")` raises it.', code: 'class NotFound extends Error {\n  constructor(what) {\n    super(what + " not found");\n    this.name = "NotFound";\n  }\n}' },
        hint: 'class ValidationError extends Error { constructor(message) { super(message); this.name = "ValidationError"; } } then in readUser: const user = JSON.parse(json); if (!user.name) throw new ValidationError("No field: name"); …',
        solution: `class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}

function readUser(json) {
  const user = JSON.parse(json);
  if (!user.name) throw new ValidationError("No field: name");
  if (!user.age) throw new ValidationError("No field: age");
  return user;
}`,
        explanation: 'Callers can now treat bad data (ValidationError) differently from broken JSON (SyntaxError) and from real bugs.',
      },
      {
        type: 'code', lang: 'js',
        prompt: `Write \`async function withRetry(fn, attempts)\`: it calls the async function \`fn\` until it succeeds, at most \`attempts\` times, and returns its result. If every attempt fails, it throws the **last** error.`,
        starter: `async function withRetry(fn, attempts) {
  return fn();
}`,
        tests: `let calls = 0;
const flaky = async () => {
  calls++;
  if (calls < 3) throw new Error("fail " + calls);
  return "ok";
};
expect(await withRetry(flaky, 5), "ok", "succeeds on the 3rd try")
expect(calls, 3, "called 3 times")
let last = null;
try { await withRetry(async () => { throw new Error("down"); }, 2); } catch (e) { last = e; }
expect(last && last.message, "down", "the last error is rethrown")`,
        concept: { title: 'try/catch with await', text: '`await` turns a rejected promise into a thrown error, so an ordinary `try…catch` handles it. In a loop, `return` on success leaves at once; remember the error to rethrow it after the loop.', code: 'for (let i = 0; i < 3; i++) {\n  try {\n    return await load();\n  } catch (e) {\n    lastError = e;\n  }\n}' },
        hint: 'let lastError; for (let i = 0; i < attempts; i++) { try { return await fn(); } catch (e) { lastError = e; } } throw lastError;',
        solution: `async function withRetry(fn, attempts) {
  let lastError;
  for (let i = 0; i < attempts; i++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError;
}`,
        explanation: 'return await inside try matters: without await, a rejection would escape the try block.',
      },
    ],
  },
  'js-4-4': {
    source: { title: 'javascript.info – Generators', url: INFO + 'generators' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `Make the object \`range\` **iterable**, so that \`[...range]\` gives the numbers from \`from\` to \`to\` (included) and \`for…of\` works. Use a generator method \`*[Symbol.iterator]()\`.`,
        starter: `const range = {
  from: 3,
  to: 6,
};`,
        tests: `expect([...range], [3, 4, 5, 6], "[...range]")
let total = 0;
for (const n of range) total += n;
expect(total, 18, "for…of works")
range.to = 4;
expect(Array.from(range), [3, 4], "follows changes to range.to")`,
        concept: { title: 'Generator as iterator', text: 'Any object with a `[Symbol.iterator]` method returning an iterator is iterable. A generator method `*[Symbol.iterator]() { yield …; }` is the shortest way: each `yield` produces the next value.', code: 'const letters = {\n  *[Symbol.iterator]() {\n    yield "a";\n    yield "b";\n  },\n};\n[...letters];   // ["a", "b"]' },
        hint: '*[Symbol.iterator]() { for (let n = this.from; n <= this.to; n++) yield n; }',
        solution: `const range = {
  from: 3,
  to: 6,
  *[Symbol.iterator]() {
    for (let n = this.from; n <= this.to; n++) yield n;
  },
};`,
        explanation: 'The generator reads this.from and this.to each time it starts, so changes to the object are taken into account.',
      },
      {
        type: 'code', lang: 'js',
        prompt: `Write an **infinite** generator \`fibonacci()\` (0, 1, 1, 2, 3, 5…) and a function \`take(iterable, n)\` that returns an array of its first \`n\` values, stopping there.`,
        starter: `function* fibonacci() {
  yield 0;
}

function take(iterable, n) {
  return [...iterable];
}`,
        tests: `expect(take(fibonacci(), 8), [0, 1, 1, 2, 3, 5, 8, 13], "first 8 numbers")
expect(take(fibonacci(), 0), [], "take 0")
expect(take([10, 20, 30], 2), [10, 20], "works with any iterable")`,
        concept: { title: 'Lazy sequences', text: 'A generator computes values only when asked, so `while (true) { yield … }` is fine: the consumer decides when to stop. With `for…of`, `break` (or `return`) stops the loop and closes the generator.', code: 'function* naturals() {\n  let n = 0;\n  while (true) yield n++;\n}\nfor (const x of naturals()) {\n  if (x > 3) break;\n}' },
        hint: 'let [a, b] = [0, 1]; while (true) { yield a; [a, b] = [b, a + b]; } — take: const out = []; if (n <= 0) return out; for (const v of iterable) { out.push(v); if (out.length === n) break; } return out;',
        solution: `function* fibonacci() {
  let [a, b] = [0, 1];
  while (true) {
    yield a;
    [a, b] = [b, a + b];
  }
}

function take(iterable, n) {
  const out = [];
  if (n <= 0) return out;
  for (const value of iterable) {
    out.push(value);
    if (out.length === n) break;
  }
  return out;
}`,
        explanation: 'The starter\'s [...iterable] would never end on an infinite generator; take stops after n values.',
      },
    ],
  },
} satisfies Practice;
