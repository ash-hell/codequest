import type { Course } from '../lib/types';

// Follows the structure of javascript.info ("The Modern JavaScript Tutorial", part 1: the language), section by
// section: first steps, objects, data types, advanced functions, prototypes and classes, errors, async, generators.
// Explanations and exercises are written for this app (the tutorial's text may not be reproduced).
export default {
  id: 'javascript',
  title: 'JavaScript',
  tagline: 'The language of the web, from variables to classes, closures, promises and generators.',
  icon: 'logo-javascript',
  color: '#B8860B',
  order: 1,
  units: [
    {
      id: 'js-u1',
      title: 'JavaScript fundamentals',
      lessons: [
        {
          id: 'js-1-1',
          title: 'Hello, world and variables',
          steps: [
            {
              type: 'learn',
              title: 'What JavaScript is',
              text: `JavaScript was created to make web pages come alive. Its programs, called **scripts**, are plain text run as they are, with no compilation step by you. Every browser has a JavaScript **engine** (V8 in Chrome, SpiderMonkey in Firefox, JavaScriptCore in Safari) that parses the script, compiles it to machine code and optimizes it while it runs.

Today it also runs outside browsers: servers (Node.js), phone apps (React Native, like this app), desktop tools.

In a browser, a page can only do safe things: it cannot read your disk freely or see other tabs. The language itself is the same everywhere; what changes is the environment around it (the DOM in a browser, files and network in Node.js).`,
            },
            {
              type: 'learn',
              title: 'Statements and "use strict"',
              text: `A script is a sequence of **statements**, usually one per line, ended by a semicolon \`;\`. JavaScript can insert missing semicolons at line breaks, but it guesses wrong in a few cases: write them.

Comments: \`// one line\` or \`/* several lines */\`.

\`"use strict";\` at the very top of a script turns on the **modern mode**, which turns several silent mistakes into errors. Classes and modules switch it on automatically, so modern code is almost always strict.`,
              code: `"use strict";
// print a message in the console
console.log("Hello, world!");
/* a comment
   on several lines */`,
            },
            {
              type: 'learn',
              title: 'Variables: let and const',
              text: `A **variable** is a named storage for data.

- \`let message = "Hello";\` creates a variable whose value can change later;
- \`const birthday = "18.04.1982";\` creates a **constant**: assigning it again throws \`TypeError: Assignment to constant variable\`;
- \`var\` is the old way; it behaves differently (no block scope) and is avoided in modern code.

Naming: letters, digits, \`$\` and \`_\`; not starting with a digit; case-sensitive; written in **camelCase** (\`userName\`). Constants known before the program runs, like colors, are often written in UPPER_CASE: \`const COLOR_ORANGE = "#FF7F00";\`.

Prefer \`const\` by default and \`let\` only when the value must change: a reader then knows what can move. Choose names that say what the value is: \`currentUser\`, not \`data\` or \`x\`.`,
              code: `let message = "Hello!";
message = "World!";        // fine: let can change

const PI_APPROX = 3.14;
// PI_APPROX = 3;          // TypeError

let user = "John", age = 25;`,
            },
            {
              type: 'learn',
              title: 'Template literals',
              text: `Strings can use double quotes \`"…"\`, single quotes \`'…'\` or **backticks** \`\`…\`\`. Only backticks allow **embedding** expressions with \`\${…}\`, and spanning several lines.

\`\${…}\` works **only** between backticks: \`"Hello \${name}"\` with ordinary quotes prints the dollar sign and braces as they are.`,
              code: `const name = "Ada";
const age = 36;
console.log(\`\${name} is \${age} years old\`);
console.log(\`Next year: \${age + 1}\`);`,
            },
            {
              type: 'choice',
              prompt: 'What does console.log("Hi ${name}") print when name is "Ada"?',
              options: ['Hi ${name}', 'Hi Ada', 'An error'],
              answer: 0,
              explanation: 'Only backticks interpolate. Write `Hi ${name}`.',
            },
            {
              type: 'choice',
              prompt: 'Which declaration should you prefer for a value that never changes?',
              options: ['const', 'let', 'var'],
              answer: 0,
              explanation: 'const prevents accidental reassignment and tells readers the value is fixed.',
            },
          ],
        },
        {
          id: 'js-1-2',
          title: 'Data types and conversions',
          steps: [
            {
              type: 'learn',
              title: 'The eight types',
              text: `JavaScript is **dynamically typed**: a variable can hold any type, and change type. There are eight types:

- **number**: integers and decimals alike, plus the special values \`Infinity\`, \`-Infinity\` and \`NaN\` (the result of an invalid calculation);
- **bigint**: integers of any size, written with an \`n\`: \`123n\`;
- **string**: text;
- **boolean**: \`true\` / \`false\`;
- **null**: "nothing" or "empty", set on purpose;
- **undefined**: "no value assigned yet";
- **symbol**: unique identifiers;
- **object**: everything more complex (objects, arrays, functions…).

The first seven are **primitives**. \`typeof x\` returns the type's name as a string. Two quirks: \`typeof null\` is \`"object"\` (a historical error kept for compatibility) and \`typeof\` a function is \`"function"\`.`,
              code: `typeof 42;          // "number"
typeof "hi";        // "string"
typeof undefined;   // "undefined"
typeof null;        // "object" (!)
typeof [];          // "object"
1 / 0;              // Infinity
"abc" * 2;          // NaN`,
            },
            {
              type: 'learn',
              title: 'Type conversions',
              text: `Operators and functions convert values automatically, and you can convert explicitly:

- **to string**: \`String(value)\`: \`String(null)\` is \`"null"\`;
- **to number**: \`Number(value)\` or unary \`+value\`: \`undefined\` → \`NaN\`, \`null\` → \`0\`, \`true\` → \`1\`, \`""\` → \`0\`, \`" 12 "\` → \`12\` (spaces trimmed), \`"12px"\` → \`NaN\`;
- **to boolean**: \`Boolean(value)\`: \`0\`, \`""\`, \`null\`, \`undefined\` and \`NaN\` are **falsy**; everything else is **truthy**, including \`"0"\` and \`" "\`.

Values from forms and URLs are **strings**: convert them before doing math.`,
              code: `Number("  123  ");  // 123
Number("12px");     // NaN
+"3" + +"4";        // 7
Boolean("0");       // true: a non-empty string
Boolean(0);         // false`,
            },
            {
              type: 'choice',
              prompt: 'What is "2" + 1 in JavaScript?',
              options: ['"21"', '3', 'NaN'],
              answer: 0,
              explanation: 'If one operand of + is a string, the other one is converted to a string too.',
            },
            {
              type: 'choice',
              prompt: 'Which value is truthy?',
              options: ['"0"', '0', '""'],
              answer: 0,
              explanation: 'Any non-empty string is truthy, even "0".',
            },
          ],
        },
        {
          id: 'js-1-4',
          title: 'Operators and comparisons',
          steps: [
            {
              type: 'learn',
              title: 'Maths',
              text: `Arithmetic: \`+ - * /\`, \`%\` (remainder) and \`**\` (power: \`2 ** 3\` is 8).

The binary \`+\` **concatenates** as soon as one side is a string: \`"1" + 2\` is \`"12"\`, but \`2 + 2 + "1"\` is \`"41"\` (left to right). The other operators always convert to numbers: \`"6" / "2"\` is 3.

Unary \`+\` converts to a number: \`+"5"\` is 5. **Precedence** decides the order (unary operators first, then \`**\`, \`* /\`, \`+ -\`, assignment last). When in doubt, add parentheses.

Shortcuts: \`n += 5\`, \`n *= 2\`; **increment** \`counter++\` / \`++counter\` (the prefix form returns the new value, the postfix the old one).`,
              code: `let counter = 1;
let a = ++counter;   // a = 2, counter = 2
let b = counter++;   // b = 2, counter = 3
console.log(2 + 2 + "1");  // "41"`,
            },
            {
              type: 'learn',
              title: 'Comparisons',
              text: `\`> < >= <=\`, \`==\` and \`!=\` return booleans.

- strings are compared **letter by letter** in Unicode order: \`"Z" < "a"\` (capitals come first), \`"Bee" > "Be"\`;
- different types are converted to **numbers**: \`"2" > 1\` is \`true\`, \`"01" == 1\` is \`true\`;
- **strict equality** \`===\` compares **without conversion**: \`0 === false\` is \`false\`. Use \`===\` and \`!==\` by default;
- \`null == undefined\` is \`true\` (and they equal nothing else), but \`null >= 0\` is \`true\` while \`null == 0\` is \`false\`: avoid comparing values that may be null or undefined with \`> <\`.`,
              code: `0 == false;     // true (both become 0)
0 === false;    // false: different types
"" == 0;        // true
null == undefined;  // true
null === undefined; // false`,
            },
            {
              type: 'input',
              prompt: 'What is the value of 7 % 3?',
              answers: ['1'],
              explanation: '7 = 2 × 3 + 1.',
            },
            {
              type: 'choice',
              prompt: 'What does "10" > "9" return?',
              options: ['false', 'true', 'NaN'],
              answer: 0,
              explanation: 'Two strings are compared character by character: "1" comes before "9". Convert to numbers first.',
            },
          ],
        },
        {
          id: 'js-1-5',
          title: 'Conditions and logical operators',
          steps: [
            {
              type: 'learn',
              title: 'if and the ternary operator',
              text: `\`if (condition)\` converts its condition to a boolean and runs the block when it is truthy. \`else\` and \`else if\` add branches.

The **conditional operator** \`condition ? a : b\` returns \`a\` or \`b\`: ideal to **choose a value**. Several can be chained, but beyond two levels an \`if\` reads better. Do not use \`?\` just to run code: that is what \`if\` is for.`,
              code: `const age = 20;
const access = age >= 18 ? "allowed" : "denied";

if (age < 13) {
  console.log("child");
} else if (age < 18) {
  console.log("teenager");
} else {
  console.log("adult");
}`,
            },
            {
              type: 'learn',
              title: '||, && and !',
              text: `In JavaScript, these operators work on **any values** and return one of them, not just a boolean:

- \`a || b\` returns the **first truthy** value, or the last one: \`userName || "Anonymous"\`;
- \`a && b\` returns the **first falsy** value, or the last one;
- both **short-circuit**: they stop as soon as the result is known, so the rest is not evaluated;
- \`!value\` converts to boolean and inverts; \`!!value\` simply converts.

\`&&\` has a higher precedence than \`||\`.`,
              code: `const name = "" || "Guest";    // "Guest"
1 && 0 && 2;                    // 0
!!"text";                       // true`,
            },
            {
              type: 'learn',
              title: 'Nullish coalescing ??',
              text: `\`a ?? b\` returns \`a\` if it is **defined** (neither \`null\` nor \`undefined\`), otherwise \`b\`.

The difference with \`||\`: \`||\` replaces every falsy value, including legitimate \`0\` or \`""\`. With \`height = 0\`, \`height || 100\` gives 100, but \`height ?? 100\` keeps 0.`,
              code: `let height = 0;
height || 100;   // 100
height ?? 100;   // 0`,
            },
            {
              type: 'learn',
              title: 'switch',
              text: `\`switch (x)\` compares \`x\` with each \`case\` using **strict equality**, and runs from the matching case **until a break**. Without \`break\`, execution continues into the next cases (sometimes useful to group cases). \`default\` handles the rest.`,
              code: `switch (browser) {
  case "Edge":
    console.log("You've got the Edge!");
    break;
  case "Chrome":
  case "Firefox":
  case "Safari":
    console.log("Supported");
    break;
  default:
    console.log("We hope this page looks ok!");
}`,
            },
            {
              type: 'choice',
              prompt: 'What does null || 2 || undefined return?',
              options: ['2', 'true', 'undefined'],
              answer: 0,
              explanation: '|| returns the first truthy value.',
            },
            {
              type: 'choice',
              prompt: 'count is 0 and means "zero items". Which line keeps it?',
              options: ['count ?? 10', 'count || 10', 'count && 10'],
              answer: 0,
              explanation: '?? only replaces null and undefined.',
            },
          ],
        },
        {
          id: 'js-1-3',
          title: 'Loops',
          steps: [
            {
              type: 'learn',
              title: 'while and for',
              text: `- \`while (condition) { … }\` repeats while the condition is truthy;
- \`do { … } while (condition)\` checks **after** the body, so it runs at least once;
- \`for (begin; condition; step) { … }\` is the most common: \`for (let i = 0; i < 3; i++)\`. A variable declared in \`begin\` only exists inside the loop.

Each run of the body is an **iteration**.`,
              code: `for (let i = 0; i < 3; i++) {
  console.log(i);   // 0, 1, 2
}
let n = 3;
while (n) {          // stops when n becomes 0
  console.log(n--);
}`,
            },
            {
              type: 'learn',
              title: 'break, continue and labels',
              text: `- \`break\` exits the loop at once;
- \`continue\` skips to the next iteration;
- a **label** (\`outer: for (…)\`) lets \`break outer\` leave several nested loops at once.

Loops over collections have their own forms: \`for (const item of array)\` for values, \`for (const key in object)\` for an object's keys.`,
              code: `outer: for (let i = 0; i < 3; i++) {
  for (let j = 0; j < 3; j++) {
    if (i * j === 2) break outer;
  }
}
for (const fruit of ["apple", "kiwi"]) console.log(fruit);`,
            },
            {
              type: 'choice',
              prompt: 'How many times does this run?',
              code: `let i = 0;
while (i++ < 3) console.log(i);`,
              options: ['3', '4', '2'],
              answer: 0,
              explanation: 'i++ compares the old value (0, 1, 2 pass; 3 stops), and prints 1, 2, 3.',
            },
          ],
        },
        {
          id: 'js-2-1',
          title: 'Functions',
          steps: [
            {
              type: 'learn',
              title: 'Function declarations',
              text: `A **function** is a reusable block of code with a name: \`function showMessage(from, text) { … }\`.

- **local variables** declared inside exist only there; a function can read and change **outer** variables, but a local one with the same name hides the outer one;
- **parameters** receive copies of the arguments' values (for primitives); a missing argument is \`undefined\`, unless a **default value** is given: \`function greet(name = "guest")\`;
- \`return value\` ends the function and sends the value back; without it (or with an empty \`return\`), the result is \`undefined\`;
- careful: \`return\` followed by a line break returns \`undefined\` (a semicolon is inserted).

A function should do **one** thing, and its name should say what: \`getAge\`, \`calcSum\`, \`createForm\`, \`checkPermission\`.`,
              code: `function showMessage(from, text = "no text given") {
  return \`\${from}: \${text}\`;
}
showMessage("Ann");   // "Ann: no text given"`,
            },
            {
              type: 'learn',
              title: 'Function expressions and arrows',
              text: `A function is a **value**: it can be stored in a variable, passed to another function or returned.

- **function expression**: \`const sayHi = function() { … };\`. It exists only once the line has run, whereas a **declaration** can be called before it appears in the code (it is "hoisted");
- **callbacks**: functions passed as arguments, to be called later: \`ask(question, onYes, onNo)\`;
- **arrow functions**: a short syntax, \`(a, b) => a + b\`. With one parameter, the parentheses are optional; with a body in braces, \`return\` is needed. Arrows have no own \`this\` (more on that with objects).`,
              code: `const sum = (a, b) => a + b;
const double = n => n * 2;
const sayHi = () => console.log("Hello");

function ask(question, yes, no) {
  if (confirmSomehow(question)) yes();
  else no();
}`,
            },
            {
              type: 'learn',
              title: 'Closures, a first look',
              text: `A function remembers the variables of the place where it was **created**, even after that place has finished running. This is called a **closure**: it lets a function keep private state, like a counter only it can change. The advanced functions unit explains exactly how it works.`,
              code: `function makeCounter() {
  let count = 0;
  return () => ++count;
}
const next = makeCounter();
next(); // 1
next(); // 2`,
            },
            {
              type: 'choice',
              prompt: 'What does this function return?',
              code: `function f() {
  return
    42;
}`,
              options: ['undefined', '42', 'An error'],
              answer: 0,
              explanation: 'A semicolon is inserted after return at the line break. Keep the value on the same line.',
            },
            {
              type: 'choice',
              prompt: 'Which call works before the line that defines the function?',
              options: ['A function declaration', 'A function expression stored in const', 'An arrow function stored in let'],
              answer: 0,
              explanation: 'Declarations are created before the code runs; expressions only when their line executes.',
            },
          ],
        },
      ],
    },
    {
      id: 'js-u2',
      title: 'Objects and data types',
      lessons: [
        {
          id: 'js-2-3',
          title: 'Objects',
          steps: [
            {
              type: 'learn',
              title: 'Objects as key-value stores',
              text: `An **object** stores **properties**: \`key: value\` pairs between braces. Keys are strings (or symbols); values can be anything.

- read or write with a dot, \`user.name\`, or with **square brackets**, \`user["likes birds"]\` (needed for keys with spaces, or a key held in a variable: \`user[key]\`);
- \`delete user.age\` removes a property;
- **computed properties**: \`{ [fruit]: 5 }\` uses the value of \`fruit\` as key;
- **shorthand**: \`{ name, age }\` means \`{ name: name, age: age }\`;
- \`"key" in obj\` tests whether a property exists (even if its value is \`undefined\`);
- \`for (const key in obj)\` goes through the keys. Integer-like keys come out sorted, others in creation order.

\`const\` objects can still be modified: \`const\` fixes the variable, not the object's content.`,
              code: `const user = { name: "John", age: 30, "likes birds": true };
user.isAdmin = true;
delete user.age;
const key = "name";
console.log(user[key], "age" in user);   // "John" false`,
            },
            {
              type: 'learn',
              title: 'References and copying',
              text: `A variable does not contain the object itself but a **reference** to it. \`const admin = user;\` copies the reference: both names point to the **same** object, and a change through one is visible through the other. \`===\` on objects is true only if it is the same object.

To copy: \`{ ...user }\` or \`Object.assign({}, user)\` make a **shallow** copy (nested objects are still shared). \`structuredClone(user)\` makes a **deep** copy.

Objects no longer reachable from anywhere are removed automatically by the **garbage collector**.`,
              code: `const user = { name: "John", sizes: { height: 182 } };
const clone = { ...user };
clone.name = "Pete";          // user.name is still "John"
clone.sizes.height = 190;     // shared! user.sizes.height is 190 too
const deep = structuredClone(user);`,
            },
            {
              type: 'learn',
              title: 'Destructuring and optional chaining',
              text: `**Destructuring** unpacks properties or items into variables:

- \`const { name, age = 0 } = user;\` (with a default value);
- \`const { name: userName } = user;\` (renamed);
- \`const [first, second, ...rest] = array;\`.

It also works in function parameters: \`function show({ title, width = 100 }) {…}\`.

**Optional chaining** \`?.\` stops and returns \`undefined\` when the value before it is \`null\` or \`undefined\`, instead of throwing: \`user?.address?.street\`, \`obj.method?.()\`, \`obj?.[key]\`. Use it only where a missing value is normal, not to hide bugs.`,
              code: `const { title, width = 100, ...others } = { title: "Menu", height: 200 };
const [first, , third] = ["a", "b", "c"];
const user = {};
console.log(user.address?.street);   // undefined, no error`,
            },
            {
              type: 'choice',
              prompt: 'const a = { n: 1 }; const b = a; b.n = 2; What is a.n?',
              options: ['2', '1', 'undefined'],
              answer: 0,
              explanation: 'a and b reference the same object.',
            },
            {
              type: 'choice',
              prompt: 'Is { x: 1 } === { x: 1 }?',
              options: ['false: two different objects', 'true: same content', 'An error'],
              answer: 0,
              explanation: 'Objects are compared by reference, not by content.',
            },
          ],
        },
        {
          id: 'js-2-4',
          title: 'Methods, this and constructors',
          steps: [
            {
              type: 'learn',
              title: 'Methods and this',
              text: `A function stored in an object property is a **method**: \`user.sayHi()\`. Short syntax: \`sayHi() { … }\` inside the object.

Inside a method, \`this\` is the object **before the dot** at call time. It is not fixed when the function is written: the same function called on another object gets another \`this\`. Called without an object, \`this\` is \`undefined\` in strict mode.

Arrow functions have **no own \`this\`**: they use the \`this\` of the surrounding code. That is handy inside a method (for a callback), but an arrow used **as** a method does not see the object.

A method can \`return this\` to allow **chaining**: \`ladder.up().up().down()\`.`,
              code: `const user = {
  name: "John",
  sayHi() {
    return \`Hi, \${this.name}\`;
  },
};
const admin = { name: "Admin", sayHi: user.sayHi };
admin.sayHi();   // "Hi, Admin"`,
            },
            {
              type: 'learn',
              title: 'Constructors and new',
              text: `To create many similar objects, use a **constructor function** (named with a capital letter) and \`new\`:

1. \`new User("Jack")\` creates an empty object and assigns it to \`this\`;
2. the function body adds properties to \`this\`;
3. \`this\` is returned automatically.

Methods can be added to \`this\` in the constructor. Classes (later in this course) are the modern syntax for the same idea.`,
              code: `function User(name) {
  this.name = name;
  this.isAdmin = false;
}
const jack = new User("Jack");`,
            },
            {
              type: 'choice',
              prompt: 'What is this inside a method called as calculator.sum()?',
              options: ['calculator', 'The global object', 'The sum function'],
              answer: 0,
              explanation: 'this is the object before the dot at the moment of the call.',
            },
            {
              type: 'choice',
              prompt: 'Why does an arrow function used as an object method not see the object through this?',
              options: [
                'Arrow functions take this from the surrounding code',
                'Arrow functions cannot be stored in objects',
                'this is always undefined in objects',
              ],
              answer: 0,
              explanation: 'Use the method shorthand name() {} for methods.',
            },
          ],
        },
        {
          id: 'js-2-5',
          title: 'Numbers and strings',
          steps: [
            {
              type: 'learn',
              title: 'Numbers',
              text: `Numbers are 64-bit floating point. Useful tools:

- big and small numbers: \`1e9\` (a billion), \`1_000_000\`, \`0.000001\` is \`1e-6\`;
- rounding: \`Math.floor\` (down), \`Math.ceil\` (up), \`Math.round\` (nearest), \`Math.trunc\` (drop decimals); \`num.toFixed(2)\` returns a **string** with 2 decimals;
- precision: \`0.1 + 0.2\` is \`0.30000000000000004\`, because these decimals have no exact binary form. Round when displaying, or compute in cents;
- tests: \`isNaN(x)\`, \`isFinite(x)\`, \`Number.isInteger(x)\`. \`NaN === NaN\` is false: use \`Number.isNaN\`;
- \`parseInt("100px")\` reads a number at the start of a string (100), \`parseFloat("12.5em")\` too;
- \`Math.random()\` gives a number in [0, 1), \`Math.max(…)\`, \`Math.min(…)\`, \`Math.pow\`.`,
              code: `Math.round(3.6);          // 4
(12.345).toFixed(1);      // "12.3"
0.1 + 0.2 === 0.3;        // false
parseInt("100px");        // 100
Math.floor(Math.random() * 6) + 1;   // a die roll`,
            },
            {
              type: 'learn',
              title: 'Strings',
              text: `Strings are **immutable**: methods return new strings.

- length: \`str.length\` (a property, no parentheses); a character: \`str[0]\` or \`str.at(-1)\` (from the end);
- case: \`toUpperCase()\`, \`toLowerCase()\`;
- search: \`indexOf(sub)\` (−1 if absent), \`includes(sub)\`, \`startsWith\`, \`endsWith\`;
- parts: \`slice(start, end)\` (negative indexes count from the end), \`substring\`;
- \`trim()\`, \`repeat(n)\`, \`split(sep)\`, \`replaceAll(a, b)\`, \`padStart(n, "0")\`;
- comparing: \`localeCompare\` sorts accented letters correctly.

Special characters: \`\\n\` (new line), \`\\t\` (tab), \`\\\\\` (backslash), \`\\"\`.`,
              code: `const str = "Hello, world";
str.slice(0, 5);        // "Hello"
str.slice(-5);          // "world"
str.includes("lo");     // true
"5".padStart(3, "0");   // "005"`,
            },
            {
              type: 'choice',
              prompt: 'What does (1.35).toFixed(1) return?',
              options: ['A string', 'A number', 'An array'],
              answer: 0,
              explanation: 'toFixed returns a string. Use +x.toFixed(1) or Math.round to get a number.',
            },
            {
              type: 'input',
              prompt: 'What does "JavaScript".slice(-6) return? (without quotes)',
              answers: ['Script'],
              explanation: 'A negative start counts from the end: the last 6 characters.',
            },
          ],
        },
        {
          id: 'js-2-2',
          title: 'Arrays and array methods',
          steps: [
            {
              type: 'learn',
              title: 'Arrays',
              text: `An **array** is an ordered collection: \`const fruits = ["Apple", "Orange"];\`. Indexes start at 0; \`fruits.length\` is the count; \`fruits.at(-1)\` the last item.

- at the end: \`push(...items)\`, \`pop()\` (fast);
- at the start: \`unshift(...items)\`, \`shift()\` (slower: every item moves);
- \`for (const item of arr)\` goes through the values.

\`length\` is writable: \`arr.length = 0\` empties the array. Arrays are objects, so they are copied by reference.`,
              code: `const fruits = ["Apple", "Orange"];
fruits.push("Pear");
const last = fruits.pop();
fruits.unshift("Lemon");   // ["Lemon", "Apple", "Orange"]`,
            },
            {
              type: 'learn',
              title: 'Transforming',
              text: `The most used methods take a **callback** called for each item:

- \`map(fn)\`: a new array of the results;
- \`filter(fn)\`: a new array with the items where \`fn\` is truthy;
- \`find(fn)\` / \`findIndex(fn)\`: the first match (or \`undefined\` / −1);
- \`some(fn)\` / \`every(fn)\`: booleans;
- \`reduce((acc, item) => …, initial)\`: combines all items into one value (a sum, an object…). Always give the initial value;
- \`forEach(fn)\`: just runs \`fn\`, returns nothing.

These do not change the original array.`,
              code: `const users = [
  { name: "John", age: 25 },
  { name: "Pete", age: 30 },
];
const names = users.map((u) => u.name);
const adults = users.filter((u) => u.age >= 18);
const totalAge = users.reduce((sum, u) => sum + u.age, 0);`,
            },
            {
              type: 'learn',
              title: 'Sorting and changing in place',
              text: `Some methods **modify** the array itself:

- \`sort(compareFn)\`: without a function, items are sorted **as strings** (\`[1, 15, 2]\` stays in that order!). For numbers: \`sort((a, b) => a - b)\`;
- \`reverse()\`;
- \`splice(start, deleteCount, ...items)\`: removes and/or inserts anywhere.

Non-mutating alternatives: \`toSorted\`, \`toReversed\`, \`toSpliced\`, \`slice()\` to copy, \`concat\`. Also: \`indexOf\`, \`includes\`, \`join(sep)\` (array → string) and \`str.split(sep)\` (string → array), \`Array.isArray(x)\`.`,
              code: `[1, 15, 2].sort();                  // [1, 15, 2]
[1, 15, 2].sort((a, b) => a - b);   // [1, 2, 15]
const arr = ["I", "go", "home"];
arr.splice(1, 1, "run", "fast");    // ["I", "run", "fast", "home"]`,
            },
            {
              type: 'choice',
              prompt: 'What does [10, 1, 3].sort() give?',
              options: ['[1, 10, 3]', '[1, 3, 10]', '[10, 3, 1]'],
              answer: 0,
              explanation: 'Without a compare function, sort compares strings: "10" comes before "3".',
            },
            {
              type: 'choice',
              prompt: 'Which method returns a single value from a whole array?',
              options: ['reduce', 'map', 'filter'],
              answer: 0,
              explanation: 'map and filter return arrays.',
            },
          ],
        },
        {
          id: 'js-2-6',
          title: 'Map, Set, Object.entries and JSON',
          steps: [
            {
              type: 'learn',
              title: 'Map and Set',
              text: `A **Map** is a collection of key-value pairs where keys can be **any type** (numbers, objects…), unlike object keys which become strings.

- \`new Map()\`, \`map.set(key, value)\` (chainable), \`map.get(key)\`, \`map.has(key)\`, \`map.delete(key)\`, \`map.size\`;
- iteration in insertion order: \`for (const [key, value] of map)\`, \`map.keys()\`, \`map.values()\`.

A **Set** holds **unique** values: \`new Set(array)\` removes duplicates; \`add\`, \`has\`, \`delete\`, \`size\`. \`[...new Set(arr)]\` turns it back into an array.`,
              code: `const visits = new Map();
visits.set("ada", 2).set("bob", 1);
visits.get("ada");                 // 2
const unique = [...new Set(["a", "b", "a"])];   // ["a", "b"]`,
            },
            {
              type: 'learn',
              title: 'Object.keys, values and entries',
              text: `Plain objects have no \`map\` or \`filter\`. Convert them:

- \`Object.keys(obj)\`, \`Object.values(obj)\`, \`Object.entries(obj)\` return **arrays**;
- \`Object.fromEntries(pairs)\` builds an object back from \`[key, value]\` pairs.

So, to transform an object: entries → array methods → fromEntries.`,
              code: `const prices = { banana: 1, orange: 2, meat: 4 };
const doubled = Object.fromEntries(
  Object.entries(prices).map(([k, v]) => [k, v * 2]),
);`,
            },
            {
              type: 'learn',
              title: 'JSON',
              text: `**JSON** is a text format for data, used by almost every web API.

- \`JSON.stringify(value)\` turns objects, arrays, strings, numbers, booleans and \`null\` into a JSON string. Functions, symbols and \`undefined\` properties are skipped. Extra arguments: a replacer and an indentation (\`JSON.stringify(obj, null, 2)\`);
- \`JSON.parse(text)\` does the reverse. Dates come back as **strings**: a **reviver** function can convert them.

In JSON, keys and strings use **double quotes**; no comments, no trailing commas.`,
              code: `const json = JSON.stringify({ name: "Ada", skills: ["math"] });
// '{"name":"Ada","skills":["math"]}'
const back = JSON.parse(json);
back.skills[0];   // "math"`,
            },
            {
              type: 'choice',
              prompt: 'Why use a Map instead of an object to count visits per user object?',
              options: ['Map keys can be objects; object keys become strings', 'Objects cannot store numbers', 'Map is the only way to iterate'],
              answer: 0,
              explanation: 'Every object used as a plain-object key becomes "[object Object]".',
            },
            {
              type: 'choice',
              prompt: 'What does JSON.stringify({ a: undefined, b: 1 }) give?',
              options: ['\'{"b":1}\'', '\'{"a":undefined,"b":1}\'', 'An error'],
              answer: 0,
              explanation: 'Properties with undefined values are left out.',
            },
          ],
        },
      ],
    },
    {
      id: 'js-u3',
      title: 'Advanced functions',
      lessons: [
        {
          id: 'js-3-2',
          title: 'Recursion, rest and spread',
          steps: [
            {
              type: 'learn',
              title: 'Recursion',
              text: `A function that calls **itself** is **recursive**. Each call needs a **base case** that stops, and a step that gets closer to it: \`pow(x, n) = x * pow(x, n - 1)\`, until \`n === 1\`.

Each call is stored on the **execution stack** with its own variables; very deep recursion (around ten thousand levels) overflows it. A loop is often lighter, but recursion fits naturally to **recursive structures**: a company with departments that have sub-departments, a folder tree, an HTML document.`,
              code: `function sumSalaries(department) {
  if (Array.isArray(department)) {
    return department.reduce((sum, person) => sum + person.salary, 0);
  }
  let sum = 0;
  for (const sub of Object.values(department)) {
    sum += sumSalaries(sub);   // recurse into sub-departments
  }
  return sum;
}`,
            },
            {
              type: 'learn',
              title: 'Rest parameters and spread',
              text: `Three dots, two opposite jobs:

- **rest parameters**: \`function sum(...numbers)\` gathers the remaining arguments into a real array (must be the last parameter);
- **spread**: \`Math.max(...arr)\` expands an array (or any iterable) into separate arguments; \`[...a, ...b]\` merges arrays, \`{ ...obj, extra: 1 }\` copies and extends objects.

The old \`arguments\` object also holds all arguments, but it is not an array and arrow functions do not have it.`,
              code: `function sumAll(...numbers) {
  return numbers.reduce((a, b) => a + b, 0);
}
sumAll(1, 2, 3);           // 6
Math.max(...[3, 5, 1]);    // 5
const merged = [...[1, 2], ...[3]];`,
            },
            {
              type: 'choice',
              prompt: 'What is missing in this recursive function?',
              code: `function countDown(n) {
  console.log(n);
  countDown(n - 1);
}`,
              options: ['A base case to stop (if n === 0 return)', 'A return value', 'A loop'],
              answer: 0,
              explanation: 'Without a stop condition, it calls itself until the stack overflows (RangeError).',
            },
          ],
        },
        {
          id: 'js-3-3',
          title: 'Scope and closures',
          steps: [
            {
              type: 'learn',
              title: 'Lexical environment',
              text: `Variables declared with \`let\` and \`const\` live in the **block** \`{ … }\` where they are declared.

Behind the scenes, each running function, block and script has a **lexical environment**: an object holding its variables plus a reference to the **outer** environment. To find a variable, JavaScript looks in the current environment, then the outer one, and so on up to the global one.

Every function remembers the environment **where it was created** (its hidden \`[[Environment]]\` property). When it runs later, even from elsewhere, it still sees those variables, with their **current** values. A function together with that remembered environment is a **closure**. In JavaScript, all functions are closures.`,
              code: `function makeCounter() {
  let count = 0;
  return function () {
    return count++;
  };
}
const counter = makeCounter();
counter(); // 0
counter(); // 1
const other = makeCounter();
other();   // 0: each call of makeCounter makes a new environment`,
            },
            {
              type: 'learn',
              title: 'Practical uses',
              text: `- **private state**: a counter, a cache, an ID generator that no outside code can modify;
- **function factories**: \`makeMultiplier(3)\` returns a function that remembers 3;
- **callbacks** that remember the context they were created in (a click handler that knows its item).

A loop with \`let\` creates a new variable for **each** iteration, so callbacks created in a \`for (let i …)\` each see their own \`i\`. With the old \`var\`, they would all share one.`,
              code: `const makeMultiplier = (factor) => (n) => n * factor;
const triple = makeMultiplier(3);
triple(5);   // 15`,
            },
            {
              type: 'choice',
              prompt: 'Two counters come from two calls of makeCounter(). Do they share count?',
              options: ['No: each call creates a new environment', 'Yes: count is global', 'Only if they are called in order'],
              answer: 0,
              explanation: 'Each makeCounter() run has its own count variable.',
            },
          ],
        },
        {
          id: 'js-3-4',
          title: 'Timers, decorators and bind',
          steps: [
            {
              type: 'learn',
              title: 'setTimeout and setInterval',
              text: `- \`setTimeout(fn, delay, ...args)\` runs \`fn\` once after \`delay\` milliseconds; it returns an ID for \`clearTimeout(id)\`;
- \`setInterval(fn, delay)\` repeats until \`clearInterval(id)\`.

The delay is a **minimum**: the callback runs only after the current code has finished, even with a delay of 0. A **nested setTimeout** (rescheduling at the end of each run) guarantees a gap between runs, unlike \`setInterval\`.`,
              code: `const id = setTimeout(() => console.log("later"), 1000);
clearTimeout(id);   // cancelled

let tick = 0;
const timer = setInterval(() => {
  if (++tick === 3) clearInterval(timer);
}, 100);`,
            },
            {
              type: 'learn',
              title: 'Decorators, call and apply',
              text: `A **decorator** is a function that takes a function and returns a new one that adds behavior: caching, logging, counting calls, limiting the rate.

To pass along both \`this\` and the arguments to the wrapped function, use \`func.call(context, ...args)\` or \`func.apply(context, args)\`. Without them, a wrapped **method** would lose its \`this\`.

Two classic rate decorators:

- **debounce**: run only after the calls have **stopped** for \`ms\` (search as you type);
- **throttle**: run at most once every \`ms\` (scroll or mouse events).`,
              code: `function cachingDecorator(func) {
  const cache = new Map();
  return function (x) {
    if (cache.has(x)) return cache.get(x);
    const result = func.call(this, x);
    cache.set(x, result);
    return result;
  };
}`,
            },
            {
              type: 'learn',
              title: 'bind',
              text: `A method passed as a callback **loses its object**: \`setTimeout(user.sayHi, 1000)\` calls it with no \`this\`.

\`func.bind(context, ...args)\` returns a new function whose \`this\` is fixed to \`context\` (and whose first arguments can be fixed too: a **partial** function). Alternatives: wrap the call in an arrow, \`() => user.sayHi()\`.`,
              code: `const user = { name: "John", sayHi() { return this.name; } };
const sayHi = user.sayHi.bind(user);
setTimeout(sayHi, 0);              // works

const mul = (a, b) => a * b;
const double = mul.bind(null, 2);  // partial: a = 2`,
            },
            {
              type: 'choice',
              prompt: 'What prints first?',
              code: `setTimeout(() => console.log("A"), 0);
console.log("B");`,
              options: ['B', 'A', 'They print at the same time'],
              answer: 0,
              explanation: 'A timer callback waits for the current code to finish, even with 0 ms.',
            },
            {
              type: 'choice',
              prompt: 'A search box should call the server only when the user stops typing for 300 ms. Which decorator?',
              options: ['debounce', 'throttle', 'bind'],
              answer: 0,
              explanation: 'Throttle would still call regularly while typing.',
            },
          ],
        },
      ],
    },
    {
      id: 'js-u4',
      title: 'Prototypes, classes and errors',
      lessons: [
        {
          id: 'js-4-1',
          title: 'Prototypal inheritance',
          steps: [
            {
              type: 'learn',
              title: '[[Prototype]]',
              text: `Every object has a hidden link, \`[[Prototype]]\`, to another object (or \`null\`). When a property is **missing** on the object, JavaScript looks in its prototype, then in the prototype's prototype, along the **prototype chain**.

- set it with \`Object.create(proto)\` or \`Object.setPrototypeOf\`; read it with \`Object.getPrototypeOf(obj)\` (the old \`__proto__\` accessor also exists);
- **writing** a property always writes on the object itself, never on the prototype;
- methods found in the prototype still get the **object** as \`this\`: methods are shared, state is not.

\`for…in\` also lists inherited enumerable properties; \`Object.keys\` and \`obj.hasOwnProperty(key)\` only see the object's own.`,
              code: `const animal = {
  eats: true,
  walk() {
    return \`\${this.name} walks\`;
  },
};
const rabbit = Object.create(animal);
rabbit.name = "White Rabbit";
rabbit.eats;     // true, from animal
rabbit.walk();   // "White Rabbit walks"`,
            },
            {
              type: 'learn',
              title: 'Native prototypes',
              text: `Built-in methods live in prototypes: \`[1, 2].map\` comes from \`Array.prototype\`, \`"a".toUpperCase\` from \`String.prototype\`, and everything ends at \`Object.prototype\` (which gives \`toString\`, \`hasOwnProperty\`…).

A function's \`F.prototype\` property is the object given as \`[[Prototype]]\` to objects created with \`new F()\`.

Changing native prototypes (adding methods to \`Array.prototype\`) is a bad idea, except for **polyfills** (adding a missing standard method to an old engine).`,
            },
            {
              type: 'choice',
              prompt: 'rabbit inherits from animal. What does rabbit.eats = false change?',
              options: ['Only rabbit: it creates an own property', 'animal.eats too', 'Nothing: inherited properties are read-only'],
              answer: 0,
              explanation: 'Writes go to the object itself; the prototype stays untouched.',
            },
          ],
        },
        {
          id: 'js-4-2',
          title: 'Classes',
          steps: [
            {
              type: 'learn',
              title: 'Class syntax',
              text: `\`class User { … }\` is the modern way to define a constructor and its methods.

- \`constructor(name)\` runs on \`new User("Ann")\`;
- methods are written without commas and go into \`User.prototype\` (shared by all instances);
- **class fields** \`name = "Anonymous";\` are set on each instance;
- **getters and setters**: \`get fullName() {…}\`, \`set fullName(value) {…}\`, used like properties;
- calling a class without \`new\` is an error, and class code is always in strict mode.`,
              code: `class User {
  constructor(name) {
    this.name = name;
  }

  sayHi() {
    return \`Hi, \${this.name}\`;
  }

  get initial() {
    return this.name[0];
  }
}
new User("Ann").initial;   // "A"`,
            },
            {
              type: 'learn',
              title: 'Inheritance, static and private',
              text: `- \`class Rabbit extends Animal\`: Rabbit gets Animal's methods. In a child **constructor**, call \`super(...)\` **before** using \`this\`. \`super.method()\` calls the parent's version from an overriding method;
- \`static\` methods and properties belong to the **class itself**, not to instances: \`User.compare(a, b)\`, factory methods like \`Article.createTodays()\`;
- \`#field\` and \`#method()\` are **private**: accessible only inside the class. A leading \`_\` is the older convention for "protected, please do not touch";
- \`obj instanceof Class\` checks the prototype chain.`,
              code: `class Animal {
  constructor(name) { this.name = name; }
  speak() { return \`\${this.name} makes a sound\`; }
}

class Dog extends Animal {
  #tricks = 0;
  speak() { return \`\${super.speak()}: woof\`; }
  learn() { this.#tricks++; return this; }
  static create(name) { return new Dog(name); }
}`,
            },
            {
              type: 'choice',
              prompt: 'A child constructor uses this before super(). What happens?',
              options: ['ReferenceError: this is not set until super() runs', 'It works', 'this refers to the parent'],
              answer: 0,
              explanation: 'In a derived class, the parent constructor creates the object.',
            },
            {
              type: 'choice',
              prompt: 'Where can a #count field be read?',
              options: ['Only inside the class body', 'Anywhere through obj.#count', 'In subclasses only'],
              answer: 0,
              explanation: 'Private fields are not even visible to subclasses.',
            },
          ],
        },
        {
          id: 'js-4-3',
          title: 'Error handling',
          steps: [
            {
              type: 'learn',
              title: 'try…catch…finally',
              text: `\`try { … } catch (err) { … }\` runs the code; if an error is **thrown**, execution jumps to \`catch\` instead of stopping the script.

- it only catches errors in **valid** code that run **synchronously** inside the \`try\`: an error in a \`setTimeout\` callback must be caught inside that callback;
- the error object has \`name\`, \`message\` and \`stack\`;
- \`finally\` always runs, error or not, even after \`return\`: for cleanup;
- \`throw new Error("message")\` (or \`SyntaxError\`, \`TypeError\`…) signals your own errors.

**Rethrowing**: a \`catch\` should handle only the errors it knows, and \`throw err\` the others, so that bugs are not silently swallowed.`,
              code: `function readUser(json) {
  try {
    const user = JSON.parse(json);
    if (!user.name) throw new SyntaxError("Incomplete data: no name");
    return user;
  } catch (err) {
    if (err instanceof SyntaxError) return null;
    throw err;   // unknown error: rethrow
  }
}`,
            },
            {
              type: 'learn',
              title: 'Custom errors',
              text: `Extend \`Error\` to describe your own kinds of failures, and test them with \`instanceof\`. Set \`this.name\` in the constructor (\`this.name = this.constructor.name\` works for all subclasses).

**Wrapping exceptions**: a low-level function may throw many different errors; a higher-level one can catch them and throw one error of its own (\`ReadError\`) that keeps the original in a \`cause\` property: \`new ReadError("…", { cause: err })\`.`,
              code: `class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}

class PropertyRequiredError extends ValidationError {
  constructor(property) {
    super("No property: " + property);
    this.property = property;
  }
}`,
            },
            {
              type: 'choice',
              prompt: 'Does try/catch around setTimeout(() => { throw new Error() }) catch the error?',
              options: ['No: the callback runs later, after try has finished', 'Yes', 'Only with finally'],
              answer: 0,
              explanation: 'Put the try/catch inside the callback.',
            },
          ],
        },
      ],
    },
    {
      id: 'js-u5',
      title: 'Asynchronous code and generators',
      lessons: [
        {
          id: 'js-3-1',
          title: 'Promises and async/await',
          steps: [
            {
              type: 'learn',
              title: 'From callbacks to promises',
              text: `Many actions finish **later**: a network request, a timer, reading a file. The old style passes a **callback** to call when done; nesting them gives the "pyramid of doom", with error handling repeated at each level.

A **Promise** is an object representing a result that will arrive later. \`new Promise((resolve, reject) => …)\` runs its executor at once; the promise is first **pending**, then settles once: **fulfilled** with a value (\`resolve(value)\`) or **rejected** with an error (\`reject(error)\`).

Consumers subscribe with \`.then(onResult)\`, \`.catch(onError)\` and \`.finally(cleanup)\`.`,
              code: `const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

delay(1000)
  .then(() => "done")
  .then((value) => console.log(value))
  .catch((err) => console.error(err));`,
            },
            {
              type: 'learn',
              title: 'Chaining and errors',
              text: `\`.then\` returns a **new promise**: what the handler returns becomes the next value; if it returns a promise, the chain waits for it. So steps read top to bottom instead of nesting.

If any step throws or rejects, control jumps to the nearest \`.catch\` below. A rejected promise with no handler triggers an "unhandled rejection" warning.

Promise handlers always run **asynchronously**, after the current code, through the **microtask queue**: even a promise already resolved calls its \`.then\` later.`,
              code: `fetch("/user.json")
  .then((response) => response.json())
  .then((user) => fetch(\`/avatars/\${user.name}\`))
  .catch((err) => console.log("Failed:", err.message));`,
            },
            {
              type: 'learn',
              title: 'Promise API',
              text: `- \`Promise.all(promises)\`: waits for **all**, in parallel; resolves to the array of results (in order), rejects as soon as **one** rejects;
- \`Promise.allSettled(promises)\`: waits for all and reports each \`{ status, value | reason }\`;
- \`Promise.race\`: the first to settle; \`Promise.any\`: the first to **fulfill**;
- \`Promise.resolve(v)\` / \`Promise.reject(e)\`: already settled promises.`,
              code: `const [user, posts] = await Promise.all([
  fetchUser(id),
  fetchPosts(id),
]);`,
            },
            {
              type: 'learn',
              title: 'async/await',
              text: `\`async function\` always returns a promise. Inside it, \`await promise\` **pauses** the function until the promise settles and gives its value; a rejection is thrown as an error, caught with an ordinary \`try…catch\`.

The code reads like synchronous code, but nothing is blocked: other code runs while the function waits.

Careful with loops: \`await\` inside a \`for\` runs requests **one after another**. Start them all, then \`await Promise.all(...)\` to run them in parallel.`,
              code: `async function showAvatar() {
  try {
    const response = await fetch("/user.json");
    const user = await response.json();
    return user.name;
  } catch (err) {
    return "anonymous";
  }
}`,
            },
            {
              type: 'choice',
              prompt: 'Promise.all([p1, p2]) and p2 rejects. What happens?',
              options: ['The whole Promise.all rejects with p2\'s error', 'It resolves with [p1Value, undefined]', 'It waits forever'],
              answer: 0,
              explanation: 'Use Promise.allSettled to get every result, successful or not.',
            },
            {
              type: 'choice',
              prompt: 'What does an async function return?',
              options: ['Always a promise', 'The value directly', 'undefined'],
              answer: 0,
              explanation: 'return 1 in an async function gives a promise resolved with 1.',
            },
          ],
        },
        {
          id: 'js-4-4',
          title: 'Iterables and generators',
          steps: [
            {
              type: 'learn',
              title: 'Iterables',
              text: `An object is **iterable** if it has a method \`[Symbol.iterator]()\` returning an **iterator**: an object with \`next()\`, which returns \`{ value, done }\`. Arrays, strings, Maps and Sets are iterable.

Everything that consumes sequences uses this protocol: \`for…of\`, spread \`[...x]\`, destructuring, \`Array.from(x)\`, \`Promise.all\`.

\`Array.from(arrayLike, mapFn)\` also converts **array-likes** (objects with indexes and a \`length\`).`,
              code: `const range = {
  from: 1,
  to: 3,
  [Symbol.iterator]() {
    let current = this.from;
    const last = this.to;
    return {
      next: () => current <= last
        ? { value: current++, done: false }
        : { value: undefined, done: true },
    };
  },
};
[...range];   // [1, 2, 3]`,
            },
            {
              type: 'learn',
              title: 'Generators',
              text: `A **generator function**, \`function*\`, returns a generator object. Each \`next()\` runs the body **until the next \`yield\`**, which produces a value and pauses there. Generators are iterable, so \`for…of\` and spread work directly.

They make iterators trivial to write (\`*[Symbol.iterator]() { … }\` in an object), can describe **infinite** sequences computed on demand, and can be composed with \`yield*\`. \`async function*\` with \`for await…of\` does the same for data arriving over time (pages of an API).`,
              code: `function* generateSequence(start, end) {
  for (let i = start; i <= end; i++) yield i;
}
[...generateSequence(1, 4)];   // [1, 2, 3, 4]

function* ids() {
  let id = 1;
  while (true) yield id++;     // infinite, but lazy
}`,
            },
            {
              type: 'choice',
              prompt: 'What does next() of a generator return when it reaches the end?',
              options: ['{ value: undefined, done: true }', 'null', 'It throws'],
              answer: 0,
              explanation: 'done: true tells for…of to stop.',
            },
          ],
        },
      ],
    },
  ],
  resources: [
    { title: 'javascript.info – The Modern JavaScript Tutorial', url: 'https://javascript.info/' },
    { title: 'MDN – JavaScript Guide', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide' },
    { title: 'Eloquent JavaScript (free book)', url: 'https://eloquentjavascript.net/' },
    { title: 'You Don’t Know JS Yet (free books)', url: 'https://github.com/getify/You-Dont-Know-JS' },
  ],
} satisfies Course;
