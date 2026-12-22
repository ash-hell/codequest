import type { Practice } from './index';

// Follows "Learn React" on react.dev (the official documentation).
const LEARN = 'https://react.dev/learn/';
const NOTE = `

Here \`React\` is already available (no \`import\`), and \`render(<Component />)\` gives the HTML it produces.`;

export default {
  'react-1-1': {
    source: { title: 'react.dev – Writing Markup with JSX', url: LEARN + 'writing-markup-with-jsx' },
    practice: [
      {
        type: 'code', lang: 'jsx',
        prompt: `Write the \`Card\` component: it returns a \`div\` with class \`card\` containing an \`h1\` heading “Ada Lovelace” and a paragraph “Mathematician”.

Remember: in JSX you write \`className\` instead of \`class\`, and return **a single** parent element.${NOTE}`,
        starter: `function Card() {
  return null;
}
`,
        tests: `const html = render(<Card />);
check(html.startsWith('<div class="card">'), 'a div with class "card"');
check(html.includes("<h1>Ada Lovelace</h1>"), "an h1 “Ada Lovelace”");
check(html.includes("<p>Mathematician</p>"), "a paragraph “Mathematician”");`,
        concept: { title: "Returning JSX", text: "A component returns JSX. Multi-line JSX goes between parentheses, has **one parent element**, and uses `className` for CSS classes.", code: "function Badge() {\n  return (\n    <div className=\"badge\">\n      <strong>New</strong>\n    </div>\n  );\n}" },
        hint: 'return ( <div className="card"> <h1>…</h1> <p>…</p> </div> ); with parentheses around multi-line JSX.',
        solution: `function Card() {
  return (
    <div className="card">
      <h1>Ada Lovelace</h1>
      <p>Mathematician</p>
    </div>
  );
}`,
        explanation: 'A component is a function that returns JSX. className becomes the class attribute in the HTML.',
      },
      {
        type: 'code', lang: 'jsx',
        prompt: `Curly braces insert JavaScript. Write \`Profile\`, which uses the \`user\` object to return a **fragment** with:

- \`<h2>Ada</h2>\` (the name);
- \`<p>3 skills</p>\` (the number of items in \`user.skills\`).${NOTE}`,
        starter: `const user = { name: "Ada", skills: ["math", "poetry", "engines"] };

function Profile() {
  return <h2>user.name</h2>;
}
`,
        tests: `check(render(<Profile />) === "<h2>Ada</h2><p>3 skills</p>", "<h2>Ada</h2><p>3 skills</p>");`,
        concept: { title: "Braces and fragments", text: "Inside JSX, `{expression}` inserts any JavaScript value. A **fragment** `<>…</>` returns several elements without adding a wrapper.", code: "const city = \"Paris\";\nfunction Info() {\n  return (\n    <>\n      <h2>{city}</h2>\n      <p>{city.length} letters</p>\n    </>\n  );\n}" },
        hint: 'return ( <> <h2>{user.name}</h2> <p>{user.skills.length} skills</p> </> );',
        solution: `const user = { name: "Ada", skills: ["math", "poetry", "engines"] };

function Profile() {
  return (
    <>
      <h2>{user.name}</h2>
      <p>{user.skills.length} skills</p>
    </>
  );
}`,
        explanation: 'Without braces, user.name is plain text. The fragment <>…</> returns two elements without wrapping them in a div.',
      },
    ],
  },
  'react-1-2': {
    source: { title: 'react.dev – Passing Props to a Component', url: LEARN + 'passing-props-to-a-component' },
    practice: [
      {
        type: 'code', lang: 'jsx',
        prompt: `Write \`Greeting\`, which receives the props \`name\` and \`emoji\` (default \`"👋"\`) and returns a paragraph: \`<p>👋 Hello Ada</p>\` for \`<Greeting name="Ada" />\`.

Destructure the props in the parameters: \`function Greeting({ name, emoji = "👋" })\`.${NOTE}`,
        starter: `function Greeting(props) {
  return <p>Hello</p>;
}
`,
        tests: `check(render(<Greeting name="Ada" />) === "<p>👋 Hello Ada</p>", '<Greeting name="Ada" />');
check(render(<Greeting name="Alan" emoji="🎉" />) === "<p>🎉 Hello Alan</p>", "custom emoji");`,
        concept: { title: "Destructuring props", text: "A component receives its props in one object. Destructure it in the parameters, and give defaults with `=`.", code: "function Avatar({ name, size = 40 }) {\n  return <img alt={name} width={size} />;\n}\n<Avatar name=\"Ada\" />" },
        hint: 'function Greeting({ name, emoji = "👋" }) { return <p>{emoji} Hello {name}</p>; }',
        solution: `function Greeting({ name, emoji = "👋" }) {
  return <p>{emoji} Hello {name}</p>;
}`,
        explanation: 'Props arrive in a single object; destructuring names each prop and gives it a default value.',
      },
      {
        type: 'code', lang: 'jsx',
        prompt: `Write \`Panel({ title, badge, children })\` that returns a \`section\` containing:

- an \`h2\` with the title;
- a \`<span>{badge}</span>\` **only if** \`badge\` is given (use \`&&\`);
- then the \`children\`.${NOTE}`,
        starter: `function Panel({ title, badge, children }) {
  return <section><h2>{title}</h2></section>;
}
`,
        tests: `check(render(<Panel title="Inbox" badge="3"><p>Hi</p></Panel>) === "<section><h2>Inbox</h2><span>3</span><p>Hi</p></section>", "with a badge");
check(render(<Panel title="Archive"><p>Old</p></Panel>) === "<section><h2>Archive</h2><p>Old</p></section>", "without a badge");`,
        concept: { title: "children and &&", text: "`children` is what the parent places between the tags. `{condition && <X />}` renders `<X />` only when the condition is truthy.", code: "function Box({ title, children, isNew }) {\n  return (\n    <div>\n      {isNew && <em>new</em>}\n      <h3>{title}</h3>\n      {children}\n    </div>\n  );\n}" },
        hint: '<section><h2>{title}</h2>{badge && <span>{badge}</span>}{children}</section>',
        solution: `function Panel({ title, badge, children }) {
  return (
    <section>
      <h2>{title}</h2>
      {badge && <span>{badge}</span>}
      {children}
    </section>
  );
}`,
        explanation: 'children is what the parent puts between the tags. condition && element displays the element only when the condition is truthy.',
      },
    ],
  },
  'react-1-3': {
    source: { title: 'react.dev – Rendering Lists', url: LEARN + 'rendering-lists' },
    practice: [
      {
        type: 'code', lang: 'jsx',
        prompt: `Write \`ShoppingList\`, which receives \`items\` (an array of strings):

- if the array is empty, return \`<p>Empty list</p>\`;
- otherwise, return a \`<ul>\` with one \`<li>\` per item, using \`map\` (don't forget the \`key\` prop).${NOTE}`,
        starter: `function ShoppingList({ items }) {
  return <ul></ul>;
}
`,
        tests: `check(render(<ShoppingList items={["bread", "milk"]} />) === "<ul><li>bread</li><li>milk</li></ul>", "two items → two <li>");
check(render(<ShoppingList items={[]} />) === "<p>Empty list</p>", "empty list → message");`,
        concept: { title: "Lists with map and key", text: "`array.map(...)` turns each item into an element; give each one a unique `key`. An early `return` handles a special case such as an empty list.", code: "function Names({ names }) {\n  if (names.length === 0) return <p>Nobody</p>;\n  return <ol>{names.map((n) => <li key={n}>{n}</li>)}</ol>;\n}" },
        hint: 'if (items.length === 0) return <p>Empty list</p>; then <ul>{items.map((a) => <li key={a}>{a}</li>)}</ul>',
        solution: `function ShoppingList({ items }) {
  if (items.length === 0) return <p>Empty list</p>;
  return (
    <ul>
      {items.map((a) => <li key={a}>{a}</li>)}
    </ul>
  );
}`,
        explanation: 'map turns each piece of data into a JSX element; key helps React track each one. An if before the return handles conditional rendering.',
      },
      {
        type: 'code', lang: 'jsx',
        prompt: `Write \`Catalog({ products })\`: a \`<ul>\` listing **only the products in stock** (\`stock > 0\`), each as \`<li>keyboard – $50</li>\`. Use \`filter\`, then \`map\` with \`key={p.id}\`.${NOTE}`,
        starter: `function Catalog({ products }) {
  return (
    <ul>
      {products.map((p) => <li>{p.name}</li>)}
    </ul>
  );
}
`,
        tests: `const products = [
  { id: 1, name: "keyboard", price: 50, stock: 3 },
  { id: 2, name: "mouse", price: 20, stock: 0 },
  { id: 3, name: "screen", price: 200, stock: 1 },
];
check(render(<Catalog products={products} />) === "<ul><li>keyboard – $50</li><li>screen – $200</li></ul>", "only the products in stock, with their price");`,
        concept: { title: "filter then map", text: "Prepare the data with `filter` (and `sort` if needed), then `map` it to elements. Text and `{values}` can be mixed inside an element.", code: "{books\n  .filter((b) => b.available)\n  .map((b) => <li key={b.id}>{b.title} – {b.pages} pages</li>)}" },
        hint: '{products.filter((p) => p.stock > 0).map((p) => <li key={p.id}>{p.name} – ${p.price}</li>)}',
        solution: `function Catalog({ products }) {
  return (
    <ul>
      {products
        .filter((p) => p.stock > 0)
        .map((p) => <li key={p.id}>{p.name} – \${p.price}</li>)}
    </ul>
  );
}`,
        explanation: 'Filter the data first, then map it to elements. The $ before {p.price} is plain text; the braces insert the value.',
      },
    ],
  },
  'react-2-1': {
    source: { title: 'react.dev – Updating Arrays in State', url: LEARN + 'updating-arrays-in-state' },
    practice: [
      {
        type: 'code', lang: 'jsx',
        prompt: `With \`useState\`, you never change state: you **replace** it with a copy. Write the two functions a to-do component would pass to \`setTodos\`:

- \`add(todos, text)\`: returns a **new** array with \`{ id, text, done: false }\` at the end (\`id\` = number of todos + 1);
- \`toggle(todos, id)\`: returns a new array where todo \`id\` has \`done\` flipped.

Not allowed: \`push\`, or changing an existing todo.`,
        starter: `function add(todos, text) {
  todos.push({ id: todos.length + 1, text, done: false });
  return todos;
}

function toggle(todos, id) {
}
`,
        tests: `const start = [{ id: 1, text: "read", done: false }];
const after = add(start, "code");
check(after !== start && start.length === 1, "add does not change the original array");
check(after.length === 2 && after[1].text === "code" && after[1].id === 2 && after[1].done === false, "the new todo is at the end");
const toggled = toggle(after, 1) || [];
check(toggled[0] && toggled[0].done === true, "toggle(…, 1) checks todo 1");
check(after[0].done === false, "the original todo was not changed");`,
        concept: { title: "Immutable array updates", text: "State must be **replaced**, not changed:\n\n- add: `[...array, item]`;\n- change one item: `array.map((x) => x.id === id ? { ...x, done: true } : x)`;\n- remove: `array.filter((x) => x.id !== id)`.", code: "setTodos([...todos, newTodo]);\nsetTodos(todos.filter((t) => t.id !== id));" },
        hint: 'add: return [...todos, newTodo]. toggle: todos.map((t) => t.id === id ? { ...t, done: !t.done } : t).',
        solution: `function add(todos, text) {
  return [...todos, { id: todos.length + 1, text, done: false }];
}

function toggle(todos, id) {
  return todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
}`,
        explanation: 'React compares the old and new state: a new array (spread, map, filter) triggers a render, an array changed in place does not.',
      },
      {
        type: 'code', lang: 'jsx',
        prompt: `A form keeps its fields in one state object. Write \`updateField(form, field, value)\` that returns a **new** object where only \`field\` has changed.

Use a computed key: \`{ ...form, [field]: value }\`.`,
        starter: `function updateField(form, field, value) {
  form[field] = value;
  return form;
}
`,
        tests: `const form = { email: "", password: "" };
const next = updateField(form, "email", "ada@example.com");
check(next.email === "ada@example.com" && next.password === "", "only email changed");
check(next !== form && form.email === "", "the original object is untouched");`,
        concept: { title: "Computed keys", text: "In an object literal, `[name]: value` uses the **value** of the variable `name` as the key. With spread, it copies an object and replaces one field chosen at run time.", code: "const field = \"email\";\nconst next = { ...form, [field]: \"ada@example.com\" };" },
        hint: 'return { ...form, [field]: value };',
        solution: `function updateField(form, field, value) {
  return { ...form, [field]: value };
}`,
        explanation: '[field] uses the variable value as the key. One handler can then update any field: onChange={e => setForm(updateField(form, e.target.name, e.target.value))}.',
      },
    ],
  },
  'react-2-2': {
    source: { title: 'react.dev – Synchronizing with Effects', url: LEARN + 'synchronizing-with-effects' },
    practice: [
      {
        type: 'code', lang: 'jsx',
        prompt: `In \`useEffect(() => { ... }, [])\`, the returned function is the **cleanup**. Write the effect function \`clockEffect(tick)\`:

- it starts a \`setInterval\` that calls \`tick()\` every 10 ms;
- it **returns** a cleanup function that stops the interval (\`clearInterval\`).`,
        starter: `function clockEffect(tick) {
  setInterval(tick, 10);
}
`,
        tests: `let calls = 0;
const cleanup = clockEffect(() => calls++);
await new Promise((r) => setTimeout(r, 55));
check(calls >= 2, "tick is called regularly");
check(typeof cleanup === "function", "the effect returns a cleanup function");
if (typeof cleanup === "function") cleanup();
const before = calls;
await new Promise((r) => setTimeout(r, 40));
check(calls === before, "after cleanup, tick is no longer called");`,
        concept: { title: "Effect cleanup", text: "An effect can **return a function**: React calls it before the next run and when the component unmounts. Use it to stop what the effect started.", code: "useEffect(() => {\n  const id = setInterval(refresh, 1000);\n  return () => clearInterval(id);\n}, []);" },
        hint: 'Keep the id: const id = setInterval(tick, 10); then return () => clearInterval(id);',
        solution: `function clockEffect(tick) {
  const id = setInterval(tick, 10);
  return () => clearInterval(id);
}`,
        explanation: 'Without cleanup, every mount of the component adds one more interval. React calls the returned function when the component unmounts.',
      },
      {
        type: 'code', lang: 'jsx',
        prompt: `How does React decide to run an effect again? Write \`depsChanged(prev, next)\`, which returns \`true\` if at least one dependency differs, compared with \`Object.is\` (like React does).

\`prev\` is \`undefined\` on the first render: the effect must run.`,
        starter: `function depsChanged(prev, next) {
  return prev !== next;
}
`,
        tests: `check(depsChanged(undefined, [1]) === true, "first render → run");
check(depsChanged([1, "a"], [1, "a"]) === false, "same values → skip");
check(depsChanged([1, "a"], [2, "a"]) === true, "one value changed → run");
check(depsChanged([], []) === false, "[] → only once");
check(depsChanged([{}], [{}]) === true, "a new object each render → run every time");`,
        concept: { title: "Comparing dependencies", text: "After each render, React compares each dependency with its previous value using `Object.is` (like `===`, but `NaN` equals `NaN`). `array.some(test)` is true if at least one item passes the test.", code: "Object.is(1, 1);    // true\nObject.is({}, {});  // false: two different objects\n[1, 2].some((x) => x > 1); // true" },
        hint: 'if (prev === undefined) return true; return next.some((dep, i) => !Object.is(dep, prev[i]));',
        solution: `function depsChanged(prev, next) {
  if (prev === undefined) return true;
  return next.some((dep, i) => !Object.is(dep, prev[i]));
}`,
        explanation: 'That is why [] runs once, and why an object or function created during render, put in the dependencies, re-runs the effect on every render.',
      },
    ],
  },
  'react-2-3': {
    source: { title: 'react.dev – Reacting to Input with State', url: LEARN + 'reacting-to-input-with-state' },
    practice: [
      {
        type: 'code', lang: 'jsx',
        prompt: `Write:

- \`validate({ email, password })\`: returns an object of errors. \`email\` must contain \`@\` (otherwise \`errors.email = "Invalid email"\`), and \`password\` must be at least 8 characters (otherwise \`errors.password = "8 characters minimum"\`). No errors → \`{}\`;
- \`ErrorText({ message })\`: returns \`<p className="error">{message}</p>\`, or \`null\` when there is no message.${NOTE}`,
        starter: `function validate({ email, password }) {
  const errors = {};
  return errors;
}

function ErrorText({ message }) {
  return <p className="error">{message}</p>;
}
`,
        tests: `check(JSON.stringify(validate({ email: "ada@ex.com", password: "12345678" })) === "{}", "valid form → {}");
const e = validate({ email: "ada", password: "123" });
check(e.email === "Invalid email", "email without @");
check(e.password === "8 characters minimum", "password too short");
check(render(<ErrorText message="Oops" />) === '<p class="error">Oops</p>', "ErrorText shows the message");
check(render(<ErrorText />) === "", "ErrorText without a message shows nothing");`,
        concept: { title: "Validation and returning null", text: "Errors can be **computed** from the form values on each render. A component that returns `null` renders nothing.", code: "function Hint({ text }) {\n  if (!text) return null;\n  return <small>{text}</small>;\n}" },
        hint: 'if (!email.includes("@")) errors.email = "Invalid email"; and in ErrorText: if (!message) return null;',
        solution: `function validate({ email, password }) {
  const errors = {};
  if (!email.includes("@")) errors.email = "Invalid email";
  if (password.length < 8) errors.password = "8 characters minimum";
  return errors;
}

function ErrorText({ message }) {
  if (!message) return null;
  return <p className="error">{message}</p>;
}`,
        explanation: 'Compute errors from the form state instead of storing them separately. A component that returns null displays nothing.',
      },
      {
        type: 'code', lang: 'jsx',
        prompt: `Write \`Results({ items, query })\`: the search box stores \`query\` in state, and the list is **derived** from it (no extra state).

- keep the items that contain \`query\`, **ignoring case**;
- render them in a \`<ul>\` of \`<li>\`;
- if nothing matches, render \`<p>No results</p>\`.${NOTE}`,
        starter: `function Results({ items, query }) {
  return <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>;
}
`,
        tests: `const items = ["React", "Redux", "Rust", "Python"];
check(render(<Results items={items} query="re" />) === "<ul><li>React</li><li>Redux</li></ul>", '"re" → React, Redux');
check(render(<Results items={items} query="RUST" />) === "<ul><li>Rust</li></ul>", "case is ignored");
check(render(<Results items={items} query="go" />) === "<p>No results</p>", "no match → No results");`,
        concept: { title: "Derived state", text: "Don't store what can be computed. Filter the list during render from the props/state you already have. `toLowerCase()` makes a search ignore case.", code: "const visible = todos.filter((t) => t.text.toLowerCase().includes(query.toLowerCase()));" },
        hint: 'const found = items.filter((i) => i.toLowerCase().includes(query.toLowerCase())); then an if for the empty case.',
        solution: `function Results({ items, query }) {
  const found = items.filter((i) => i.toLowerCase().includes(query.toLowerCase()));
  if (found.length === 0) return <p>No results</p>;
  return <ul>{found.map((i) => <li key={i}>{i}</li>)}</ul>;
}`,
        explanation: 'Whatever can be computed from props or state should be computed during render, not stored in another state that could get out of sync.',
      },
    ],
  },
} satisfies Practice;
