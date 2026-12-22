import type { Course } from '../lib/types';

export default {
  id: 'javascript',
  title: 'JavaScript',
  tagline: 'The language of the web: variables, functions, arrays, async code.',
  icon: 'logo-javascript',
  color: '#B8860B',
  order: 1,
  units: [
    {
      id: 'js-u1',
      title: 'The basics',
      lessons: [
        {
          id: 'js-1-1',
          title: 'Variables',
          steps: [
            {
              type: 'learn',
              title: 'Welcome to JavaScript',
              text: `JavaScript is **the language of web browsers**: it makes pages interactive. It also runs on servers with Node.js, and in mobile apps like this one.

A statement ends with \`;\` and \`console.log()\` prints a value. A **variable** is a named box that holds a value:

- \`const\`: the box cannot be reassigned (use it by default);
- \`let\`: the value can change;
- \`var\`: the old way, avoid it.`,
              code: `const name = "Ada";
let age = 36;
age = 37; // fine with let
console.log(name, age);`,
            },
            {
              type: 'choice',
              prompt: 'Which keyword declares a variable that cannot be reassigned?',
              options: ['const', 'let', 'var', 'static'],
              answer: 0,
              explanation: 'const forbids reassignment. Use const by default, and let only when the value must change.',
            },
            {
              type: 'choice',
              prompt: 'What does this code print?',
              code: `let x = 5;
x = "five";
console.log(typeof x);`,
              options: ['string', 'number', 'undefined', 'TypeError'],
              answer: 0,
              explanation: 'JavaScript is dynamically typed: a let variable can change type. typeof returns the type of the current value.',
            },
            {
              type: 'learn',
              title: 'Template literals',
              text: 'Between **backticks**, a string can contain expressions written as `${...}`. It reads better than gluing pieces together with `+`.',
              code: `const name = "Ada";
console.log(\`Hello \${name}, 2 + 2 = \${2 + 2}\`);`,
            },
            {
              type: 'choice',
              prompt: 'What does this code print?',
              code: `const a = [1, 2];
a.push(3);
console.log(a.length);`,
              options: ['3', '2', 'TypeError'],
              answer: 0,
              explanation: 'const prevents reassigning a, not changing the array it holds.',
            },
            {
              type: 'order',
              prompt: 'Put these lines in order to print “Hello Ada”.',
              options: ['const name = "Ada";', 'const msg = `Hello ${name}`;', 'console.log(msg);'],
              explanation: 'Template literals (between backticks) insert values with ${...}.',
            },
          ],
        },
        {
          id: 'js-1-2',
          title: 'Types and equality',
          steps: [
            {
              type: 'learn',
              title: 'The basic types',
              text: `Every value has a type, which \`typeof\` tells you:

- \`number\`: \`42\`, \`3.14\` (one type for integers and decimals);
- \`string\`: \`"text"\`;
- \`boolean\`: \`true\` / \`false\`;
- \`undefined\` (no value) and \`null\` (deliberately empty);
- \`object\`: objects and arrays.

Careful: \`+\` with a string **concatenates** instead of adding.`,
              code: `typeof 42;       // "number"
typeof "42";     // "string"
"4" + 2;         // "42"
4 + 2;           // 6`,
            },
            {
              type: 'choice',
              prompt: 'What does this code print?',
              code: 'console.log(0.1 + 0.2 === 0.3);',
              options: ['false', 'true', 'NaN'],
              answer: 0,
              explanation: 'Floating-point numbers are approximations: 0.1 + 0.2 is 0.30000000000000004.',
            },
            {
              type: 'choice',
              prompt: 'What does this code print?',
              code: 'console.log("5" == 5, "5" === 5);',
              options: ['true false', 'true true', 'false false', 'false true'],
              answer: 0,
              explanation: '== converts types before comparing, === also compares the type. Always prefer ===.',
            },
            {
              type: 'learn',
              title: '== or ===?',
              text: '`==` converts types before comparing, which leads to surprises (`"5" == 5` is true). `===` also compares the type: **always use `===`** (and `!==`).',
            },
            {
              type: 'choice',
              prompt: 'What does typeof null return?',
              options: ['"object"', '"null"', '"undefined"', '"empty"'],
              answer: 0,
              explanation: 'It is a historical bug in the language, kept for compatibility.',
            },
            {
              type: 'choice',
              prompt: 'What does this code print?',
              code: 'console.log("3" + 4 + 5);',
              options: ['345', '12', '39', 'TypeError'],
              answer: 0,
              explanation: 'Evaluated left to right: "3" + 4 gives the string "34", then "34" + 5 gives "345".',
            },
          ],
        },
        {
          id: 'js-1-3',
          title: 'Conditions and loops',
          steps: [
            {
              type: 'learn',
              title: 'Conditions',
              text: `\`if / else\` runs a block depending on a condition. A value is **falsy** if it counts as false: \`false\`, \`0\`, \`""\`, \`null\`, \`undefined\`, \`NaN\`. Everything else is **truthy**, even \`[]\` and \`{}\`.

The ternary operator \`condition ? a : b\` is a compact \`if\` that returns a value.`,
              code: `const hour = 14;
if (hour < 12) {
  console.log("Good morning");
} else {
  console.log("Good afternoon");
}
const moment = hour < 12 ? "morning" : "afternoon";`,
            },
            {
              type: 'choice',
              prompt: 'Which of these values is truthy?',
              options: ['[]', '0', '""', 'null'],
              answer: 0,
              explanation: 'An empty array is truthy. The falsy values are: false, 0, "", null, undefined, NaN (and 0n).',
            },
            {
              type: 'choice',
              prompt: 'What does this code print?',
              code: `const n = 7;
console.log(n % 2 === 0 ? "even" : "odd");`,
              options: ['odd', 'even', '1'],
              answer: 0,
              explanation: '7 % 2 is 1, so the condition is false: the ternary returns the second value.',
            },
            {
              type: 'learn',
              title: 'Loops',
              text: 'The classic `for` loop counts with an index. To go straight through the values of an array, `for...of` is simpler.',
              code: `for (let i = 0; i < 3; i++) {
  console.log(i); // 0, 1, 2
}
for (const fruit of ["apple", "kiwi"]) {
  console.log(fruit);
}`,
            },
            {
              type: 'choice',
              prompt: 'How many lines does this code print?',
              code: `for (let i = 0; i < 3; i++) {
  console.log(i);
}`,
              options: ['3', '2', '4'],
              answer: 0,
              explanation: 'i takes the values 0, 1 and 2; the loop stops when i reaches 3.',
            },
            {
              type: 'order',
              prompt: 'Rebuild a function that adds up an array.',
              options: [
                'function sum(numbers) {',
                '  let total = 0;',
                '  for (const n of numbers) {',
                '    total += n;',
                '  }',
                '  return total;',
                '}',
              ],
              explanation: 'for...of goes straight through the values of an array.',
            },
          ],
        },
      ],
    },
    {
      id: 'js-u2',
      title: 'Functions and arrays',
      lessons: [
        {
          id: 'js-2-1',
          title: 'Functions',
          steps: [
            {
              type: 'learn',
              title: 'Declaring a function',
              text: `A function groups reusable code. It takes **parameters** and can return a value with \`return\` (otherwise it returns \`undefined\`).

The **arrow function** \`=>\` is a short, very common syntax. With a single expression, the \`return\` is implicit.`,
              code: `function square(x) {
  return x * x;
}
const square2 = x => x * x;
const greet = (name = "you") => \`Hi \${name}\`;`,
            },
            {
              type: 'choice',
              prompt: 'What does this code print?',
              code: `const double = x => x * 2;
console.log(double(4));`,
              options: ['8', '4', 'undefined'],
              answer: 0,
              explanation: 'An arrow function with a single expression returns its result automatically.',
            },
            {
              type: 'choice',
              prompt: 'What does a function without a return statement return?',
              options: ['undefined', 'null', '0', 'An error'],
              answer: 0,
              explanation: 'Without return, calling a function evaluates to undefined.',
            },
            {
              type: 'learn',
              title: 'Closures',
              text: 'A function “remembers” the variables of the place where it was created, even after the outer function has finished. This is called a **closure**: it is how you keep private state.',
            },
            {
              type: 'choice',
              prompt: 'What does this code print?',
              code: `function greet(name = "stranger") {
  return "Hi " + name;
}
console.log(greet());`,
              options: ['Hi stranger', 'Hi undefined', 'Hi '],
              answer: 0,
              explanation: 'A default parameter applies when the argument is missing (or undefined).',
            },
            {
              type: 'choice',
              prompt: 'What does this code print?',
              code: `function counter() {
  let n = 0;
  return () => ++n;
}
const c = counter();
c();
console.log(c());`,
              options: ['2', '1', '0'],
              answer: 0,
              explanation: 'It is a closure: the returned function keeps access to n between calls.',
            },
          ],
        },
        {
          id: 'js-2-2',
          title: 'Array methods',
          steps: [
            {
              type: 'learn',
              title: 'Transforming arrays',
              text: `Instead of loops, JavaScript offers methods that **return a new array** without changing the original:

- \`map(f)\`: transforms every element;
- \`filter(f)\`: keeps those for which \`f\` returns \`true\`;
- \`reduce(f, start)\`: combines everything into a single value;
- \`find(f)\`: returns the first element that matches.`,
              code: `const prices = [10, 25, 40];
prices.map(p => p * 2);            // [20, 50, 80]
prices.filter(p => p > 20);        // [25, 40]
prices.reduce((t, p) => t + p, 0); // 75
prices.find(p => p > 20);          // 25`,
            },
            {
              type: 'choice',
              prompt: 'What does this code return?',
              code: '[1, 2, 3].map(x => x * 10)',
              options: ['[10, 20, 30]', '60', '[1, 2, 3]'],
              answer: 0,
              explanation: 'map builds a new array by applying the function to every element.',
            },
            {
              type: 'choice',
              prompt: 'What does this code return?',
              code: '[1, 2, 3, 4].filter(x => x % 2 === 0)',
              options: ['[2, 4]', '[1, 3]', '[false, true, false, true]'],
              answer: 0,
              explanation: 'filter keeps the elements for which the function returns true.',
            },
            {
              type: 'choice',
              prompt: 'What does this code return?',
              code: '[1, 2, 3].reduce((acc, x) => acc + x, 0)',
              options: ['6', '[1, 3, 6]', '0'],
              answer: 0,
              explanation: 'reduce accumulates a single value, here starting from 0.',
            },
            {
              type: 'choice',
              prompt: 'Which method returns the first element that meets a condition?',
              options: ['find', 'filter', 'some', 'indexOf'],
              answer: 0,
              explanation: 'find returns the element (or undefined). filter returns an array, some a boolean.',
            },
          ],
        },
        {
          id: 'js-2-3',
          title: 'Objects and destructuring',
          steps: [
            {
              type: 'learn',
              title: 'Objects and destructuring',
              text: 'An object groups named values. **Destructuring** pulls properties out into variables, with default values if needed. The **spread** syntax `...` copies an object or an array.',
              code: `const user = { name: "Ada", age: 36 };
const { name, city = "London" } = user;
const copy = { ...user, age: 37 };
const [first, ...rest] = [1, 2, 3];`,
            },
            {
              type: 'choice',
              prompt: 'What does this code print?',
              code: `const { a, b = 2 } = { a: 1 };
console.log(a + b);`,
              options: ['3', 'NaN', '1'],
              answer: 0,
              explanation: 'Destructuring accepts default values: b is 2 because the object has no b.',
            },
            {
              type: 'choice',
              prompt: 'What does this code print?',
              code: `const p = { x: 1, y: 2 };
const q = { ...p, y: 5 };
console.log(q.y);`,
              options: ['5', '2', 'undefined'],
              answer: 0,
              explanation: 'The spread copies p, then y: 5 overrides the copied value. p is unchanged.',
            },
            {
              type: 'learn',
              title: 'Safe access with ?.',
              text: 'Reading a property of `undefined` throws an error. **Optional chaining** `?.` stops and returns `undefined` instead. Combined with `??`, it gives a default value.',
              code: 'const city = user.address?.city ?? "unknown";',
            },
            {
              type: 'choice',
              prompt: 'What does this code print?',
              code: `const [first, ...rest] = [1, 2, 3];
console.log(rest);`,
              options: ['[2, 3]', '[1, 2, 3]', '3'],
              answer: 0,
              explanation: '...rest collects all the remaining elements into a new array.',
            },
            {
              type: 'choice',
              prompt: 'What does this code print?',
              code: `const user = {};
console.log(user.address?.city);`,
              options: ['undefined', 'TypeError', 'null'],
              answer: 0,
              explanation: '?. (optional chaining) stops and returns undefined if the value on its left is null or undefined.',
            },
          ],
        },
      ],
    },
    {
      id: 'js-u3',
      title: 'Asynchronous code',
      lessons: [
        {
          id: 'js-3-1',
          title: 'Promises and async',
          steps: [
            {
              type: 'learn',
              title: 'Asynchronous code',
              text: `JavaScript runs one thing at a time. Slow operations (network, timers) are **asynchronous**: what comes next is queued and runs **after** the current code.

A **Promise** stands for a future result. With \`async\`/\`await\`, you write that code as if it were sequential.`,
              code: `async function loadUser(id) {
  const res = await fetch(\`/api/users/\${id}\`);
  if (!res.ok) throw new Error("Network error");
  return res.json();
}`,
            },
            {
              type: 'choice',
              prompt: 'In what order are the numbers printed?',
              code: `console.log(1);
setTimeout(() => console.log(2), 0);
console.log(3);`,
              options: ['1 3 2', '1 2 3', '2 1 3'],
              answer: 0,
              explanation: 'The setTimeout callback goes through the event queue: it runs after the synchronous code, even with 0 ms.',
            },
            {
              type: 'choice',
              prompt: 'What does an async function always return?',
              options: ['A Promise', 'undefined', 'The value directly', 'A callback'],
              answer: 0,
              explanation: 'An async function always wraps its return value in a Promise.',
            },
            {
              type: 'choice',
              prompt: 'Where can you use await?',
              options: [
                'Inside an async function (or at the top level of an ES module)',
                'Anywhere',
                'Only inside a loop',
                'Only with setTimeout',
              ],
              answer: 0,
              explanation: 'await pauses the async function until the Promise settles.',
            },
            {
              type: 'order',
              prompt: 'Rebuild a function that loads JSON.',
              options: [
                'async function load(url) {',
                '  const res = await fetch(url);',
                '  const data = await res.json();',
                '  return data;',
                '}',
              ],
              explanation: 'fetch returns a Promise of a Response, and res.json() a Promise of the data.',
            },
          ],
        },
      ],
    },
  ],
  resources: [
    { title: 'MDN – JavaScript Guide', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide' },
    { title: 'javascript.info – The Modern JavaScript Tutorial', url: 'https://javascript.info/' },
    { title: 'Eloquent JavaScript (free book)', url: 'https://eloquentjavascript.net/' },
  ],
} satisfies Course;
