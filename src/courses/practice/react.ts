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
expect(render(<Greeting name="Alan" emoji="🎉" />), "<p>🎉 Hello Alan</p>", "custom emoji");`,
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
expect(render(<Panel title="Archive"><p>Old</p></Panel>), "<section><h2>Archive</h2><p>Old</p></section>", "without a badge");`,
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
expect(render(<ShoppingList items={[]} />), "<p>Empty list</p>", "empty list → message");`,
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
expect(render(<Catalog products={products} />), "<ul><li>keyboard – $50</li><li>screen – $200</li></ul>", "only the products in stock, with their price");`,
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
expect(after[0].done, false, "the original todo was not changed");`,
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
expect(typeof cleanup, "function", "the effect returns a cleanup function");
if (typeof cleanup === "function") cleanup();
const before = calls;
await new Promise((r) => setTimeout(r, 40));
expect(calls, before, "after cleanup, tick is no longer called");`,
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
expect(depsChanged([1, "a"], [1, "a"]), false, "same values → skip");
expect(depsChanged([1, "a"], [2, "a"]), true, "one value changed → run");
expect(depsChanged([], []), false, "[] → only once");
expect(depsChanged([{}], [{}]), true, "a new object each render → run every time");`,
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
    source: { title: 'react.dev – Responding to Events', url: LEARN + 'responding-to-events' },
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
expect(e.email, "Invalid email", "email without @");
expect(e.password, "8 characters minimum", "password too short");
expect(render(<ErrorText message="Oops" />), '<p class="error">Oops</p>', "ErrorText shows the message");
expect(render(<ErrorText />), "", "ErrorText without a message shows nothing");`,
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
expect(render(<Results items={items} query="re" />), "<ul><li>React</li><li>Redux</li></ul>", '"re" → React, Redux');
expect(render(<Results items={items} query="RUST" />), "<ul><li>Rust</li></ul>", "case is ignored");
expect(render(<Results items={items} query="go" />), "<p>No results</p>", "no match → No results");`,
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
  'react-1-4': {
    source: { title: 'react.dev – Conditional Rendering', url: LEARN + 'conditional-rendering' },
    practice: [
      {
        type: 'code', lang: 'jsx',
        prompt: `Write \`PackingItem({ name, isPacked })\`: a \`<li className="item">\` containing the name, followed by \` ✅\` **only** when \`isPacked\` is true. Use \`&&\`.${NOTE}`,
        starter: `function PackingItem({ name, isPacked }) {
  return <li className="item">{name}</li>;
}
`,
        tests: `expect(render(<PackingItem name="Space suit" isPacked={true} />), '<li class="item">Space suit ✅</li>', "packed item");
expect(render(<PackingItem name="Photo" isPacked={false} />), '<li class="item">Photo</li>', "unpacked item");`,
        concept: { title: 'Conditional pieces of JSX', text: '`{cond && "✅"}` renders the right side when `cond` is true, and nothing when it is `false`. Text and expressions can sit next to each other inside a tag.', code: 'function Name({ name, isAdmin }) {\n  return <span>{name}{isAdmin && " (admin)"}</span>;\n}' },
        hint: 'return <li className="item">{name}{isPacked && " ✅"}</li>;',
        solution: `function PackingItem({ name, isPacked }) {
  return <li className="item">{name}{isPacked && " ✅"}</li>;
}`,
        explanation: 'React renders nothing for false, null and undefined, which is what makes && handy.',
      },
      {
        type: 'code', lang: 'jsx',
        prompt: `Write \`Inbox({ count })\`: it renders \`<p>You have 3 new messages</p>\` (with the real count), and **nothing at all** when \`count\` is 0. Careful with the \`0 &&\` trap.${NOTE}`,
        starter: `function Inbox({ count }) {
  return count && <p>You have {count} new messages</p>;
}
`,
        tests: `expect(render(<Inbox count={3} />), "<p>You have 3 new messages</p>", "3 messages");
expect(render(<Inbox count={0} />), "", "0 messages: nothing rendered");`,
        concept: { title: 'Returning nothing', text: 'A component can `return null` to render nothing. With `&&`, make the left side a real boolean (`count > 0`), or a 0 will be displayed.', code: 'function Warning({ show }) {\n  if (!show) return null;\n  return <p>Careful!</p>;\n}' },
        hint: 'return count > 0 ? <p>You have {count} new messages</p> : null;',
        solution: `function Inbox({ count }) {
  if (count === 0) return null;
  return <p>You have {count} new messages</p>;
}`,
        explanation: 'The starter rendered "0": && returns its left side when it is falsy, and React displays numbers.',
      },
    ],
  },
  'react-1-5': {
    source: { title: 'react.dev – Keeping Components Pure', url: LEARN + 'keeping-components-pure' },
    practice: [
      {
        type: 'code', lang: 'jsx',
        prompt: `\`Cup\` is impure: it changes a variable outside itself, so rendering it twice gives different results. Make it pure by receiving \`guest\` as a prop, and write \`TeaSet\`, which renders three cups for guests 1, 2 and 3.${NOTE}`,
        starter: `let guest = 0;

function Cup() {
  guest = guest + 1;
  return <h2>Tea cup for guest #{guest}</h2>;
}

function TeaSet() {
  return (
    <>
      <Cup />
      <Cup />
      <Cup />
    </>
  );
}
`,
        tests: `expect(render(<Cup guest={2} />), "<h2>Tea cup for guest #2</h2>", "Cup uses its prop");
expect(render(<Cup guest={2} />), "<h2>Tea cup for guest #2</h2>", "same props, same output");
const set = render(<TeaSet />);
check(set.includes("#1</h2>") && set.includes("#2</h2>") && set.includes("#3</h2>"), "TeaSet renders guests 1, 2, 3");
expect(render(<TeaSet />), set, "rendering TeaSet again gives the same result");`,
        concept: { title: 'Inputs in, JSX out', text: 'A pure component computes its output only from its props (and state). Anything that varies between instances comes in as a prop; the component never writes to outside variables.', code: 'function Price({ amount }) {\n  return <span>{amount.toFixed(2)} €</span>;\n}' },
        hint: 'function Cup({ guest }) { return <h2>Tea cup for guest #{guest}</h2>; } and <Cup guest={1} /> …',
        solution: `function Cup({ guest }) {
  return <h2>Tea cup for guest #{guest}</h2>;
}

function TeaSet() {
  return (
    <>
      <Cup guest={1} />
      <Cup guest={2} />
      <Cup guest={3} />
    </>
  );
}`,
        explanation: 'With the global counter, Strict Mode (which renders twice) would show guests 2, 4 and 6.',
      },
    ],
  },
  'react-2-4': {
    source: { title: 'react.dev – Queueing a Series of State Updates', url: LEARN + 'queueing-a-series-of-state-updates' },
    practice: [
      {
        type: 'code', lang: 'jsx',
        prompt: `Simulate how React processes a queue of state updates. Write \`applyQueue(initial, queue)\`: each item of \`queue\` is either a **value** (replace the state with it) or an **updater function** (call it with the current state). Return the final state.${NOTE}`,
        starter: `function applyQueue(initial, queue) {
  return queue[queue.length - 1];
}
`,
        tests: `expect(applyQueue(0, [(n) => n + 1, (n) => n + 1, (n) => n + 1]), 3, "three updaters: 3");
expect(applyQueue(0, [1, 1, 1]), 1, "setNumber(number + 1) three times: 1");
expect(applyQueue(0, [5, (n) => n + 1]), 6, "replace with 5, then + 1");
expect(applyQueue(0, [5, (n) => n + 1, 42]), 42, "a final value wins");`,
        concept: { title: 'Values vs updaters', text: '`setX(5)` queues "replace with 5"; `setX(n => n + 1)` queues "take the previous state and add 1". React goes through the queue in order, passing the running result to each updater.', code: 'let state = 0;\nfor (const update of queue) {\n  state = typeof update === "function" ? update(state) : update;\n}' },
        hint: 'let state = initial; for each update: state = typeof update === "function" ? update(state) : update; return state;',
        solution: `function applyQueue(initial, queue) {
  let state = initial;
  for (const update of queue) {
    state = typeof update === "function" ? update(state) : update;
  }
  return state;
}`,
        explanation: 'This is (almost) what React does after an event handler: batch all calls, then compute the next state once.',
      },
      {
        type: 'code', lang: 'jsx',
        prompt: `State objects must be replaced, not mutated, at every level. Write \`moveArtwork(person, city)\` that returns a **new** person whose \`artwork.city\` is \`city\`, leaving the original untouched.${NOTE}`,
        starter: `function moveArtwork(person, city) {
  person.artwork.city = city;
  return person;
}
`,
        tests: `const person = { name: "Niki de Saint Phalle", artwork: { title: "Blue Nana", city: "Hamburg" } };
const next = moveArtwork(person, "Paris");
expect(next.artwork.city, "Paris", "the city changed");
expect(next.artwork.title, "Blue Nana", "the other fields are kept");
expect(person.artwork.city, "Hamburg", "the original is untouched");
check(next !== person && next.artwork !== person.artwork, "new objects at both levels");`,
        concept: { title: 'Nested spread', text: 'Copy each level you change: `{ ...person, artwork: { ...person.artwork, city } }`. The outer spread copies the person, the inner one copies the artwork with the new city.', code: 'const next = {\n  ...form,\n  address: { ...form.address, zip: "75001" },\n};' },
        hint: 'return { ...person, artwork: { ...person.artwork, city } };',
        solution: `function moveArtwork(person, city) {
  return { ...person, artwork: { ...person.artwork, city } };
}`,
        explanation: 'If the nesting gets deep, flatten the state, or use a library like Immer that lets you write mutations safely.',
      },
    ],
  },
  'react-3-1': {
    source: { title: 'react.dev – Sharing State Between Components', url: LEARN + 'sharing-state-between-components' },
    practice: [
      {
        type: 'code', lang: 'jsx',
        prompt: `The state of this accordion was **lifted up**: \`Accordion\` owns \`activeIndex\` and passes it down. Write:

- \`Panel({ title, isActive, children })\`: a \`<section>\` with an \`<h3>\` title, then the children if active, otherwise a \`<button>Show</button>\`;
- \`Accordion({ activeIndex })\`: two panels, "About" and "Etymology" (any content), only the one at \`activeIndex\` active.${NOTE}`,
        starter: `function Panel({ title, children }) {
  return (
    <section>
      <h3>{title}</h3>
      {children}
    </section>
  );
}

function Accordion({ activeIndex }) {
  return (
    <>
      <Panel title="About">Almaty is the largest city in Kazakhstan.</Panel>
      <Panel title="Etymology">The name comes from apples.</Panel>
    </>
  );
}
`,
        tests: `expect(render(<Panel title="A" isActive={true}>Text</Panel>), "<section><h3>A</h3>Text</section>", "active panel shows its content");
expect(render(<Panel title="A" isActive={false}>Text</Panel>), "<section><h3>A</h3><button>Show</button></section>", "inactive panel shows a button");
const first = render(<Accordion activeIndex={0} />);
check(first.includes("Kazakhstan") && !first.includes("apples"), "index 0: only About is open");
const second = render(<Accordion activeIndex={1} />);
check(!second.includes("Kazakhstan") && second.includes("apples"), "index 1: only Etymology is open");`,
        concept: { title: 'Controlled by props', text: 'After lifting state up, the child no longer decides: it receives `isActive` and renders accordingly. The parent computes it with `activeIndex === 0`, so only one panel can be active.', code: 'function Tab({ label, isSelected }) {\n  return <button className={isSelected ? "on" : "off"}>{label}</button>;\n}' },
        hint: 'In Panel: {isActive ? children : <button>Show</button>}. In Accordion: isActive={activeIndex === 0} and isActive={activeIndex === 1}.',
        solution: `function Panel({ title, isActive, children }) {
  return (
    <section>
      <h3>{title}</h3>
      {isActive ? children : <button>Show</button>}
    </section>
  );
}

function Accordion({ activeIndex }) {
  return (
    <>
      <Panel title="About" isActive={activeIndex === 0}>Almaty is the largest city in Kazakhstan.</Panel>
      <Panel title="Etymology" isActive={activeIndex === 1}>The name comes from apples.</Panel>
    </>
  );
}`,
        explanation: 'In the real app, Accordion holds activeIndex in useState and passes onShow={() => setActiveIndex(1)} to each panel.',
      },
      {
        type: 'code', lang: 'jsx',
        prompt: `Avoid redundant state: compute values during rendering. Write \`SearchResults({ items, query })\`: a \`<ul>\` with one \`<li>\` per item whose name contains \`query\` (case-insensitive), followed by \`<p>N results</p>\` with the count. Nothing is stored: everything is derived from the props.${NOTE}`,
        starter: `function SearchResults({ items, query }) {
  return <ul></ul>;
}
`,
        tests: `const items = [{ id: 1, name: "Sushi" }, { id: 2, name: "Dal" }, { id: 3, name: "Pierogi" }, { id: 4, name: "Shish kebab" }];
const html = render(<SearchResults items={items} query="sh" />);
check(html.includes("<li>Sushi</li>") && html.includes("<li>Shish kebab</li>"), "matching items are listed");
check(!html.includes("Dal") && !html.includes("Pierogi"), "other items are not");
check(html.includes("<p>2 results</p>"), "the count is shown");`,
        concept: { title: 'Derived values', text: 'Anything that can be computed from props or state is computed while rendering, in plain variables. Storing it in state would mean keeping two copies in sync.', code: 'const visible = todos.filter((t) => !t.done);\nconst remaining = visible.length;' },
        hint: 'const visible = items.filter((i) => i.name.toLowerCase().includes(query.toLowerCase())); return <>…</> with the list and <p>{visible.length} results</p>.',
        solution: `function SearchResults({ items, query }) {
  const visible = items.filter((item) => item.name.toLowerCase().includes(query.toLowerCase()));
  return (
    <>
      <ul>
        {visible.map((item) => <li key={item.id}>{item.name}</li>)}
      </ul>
      <p>{visible.length} results</p>
    </>
  );
}`,
        explanation: 'The query itself would be state in the search box, lifted to the parent; the filtered list never is.',
      },
    ],
  },
  'react-3-2': {
    source: { title: 'react.dev – Extracting State Logic into a Reducer', url: LEARN + 'extracting-state-logic-into-a-reducer' },
    practice: [
      {
        type: 'code', lang: 'jsx',
        prompt: `Write \`tasksReducer(tasks, action)\` handling three actions:

- \`{ type: "added", id, text }\`: adds \`{ id, text, done: false }\`;
- \`{ type: "changed", task }\`: replaces the task with the same \`id\`;
- \`{ type: "deleted", id }\`: removes it.

Any other type throws an \`Error\`. Never mutate \`tasks\`.${NOTE}`,
        starter: `function tasksReducer(tasks, action) {
  if (action.type === "added") {
    tasks.push({ id: action.id, text: action.text, done: false });
  }
  return tasks;
}
`,
        tests: `const start = [{ id: 0, text: "Visit Kafka Museum", done: true }];
const added = tasksReducer(start, { type: "added", id: 1, text: "Watch a puppet show" });
expect(added.length, 2, "added");
expect(start.length, 1, "the original array is untouched");
const changed = tasksReducer(added, { type: "changed", task: { id: 1, text: "Watch a puppet show", done: true } });
expect(changed[1].done, true, "changed");
expect(tasksReducer(changed, { type: "deleted", id: 0 }).map((t) => t.id), [1], "deleted");
let threw = false;
try { tasksReducer(start, { type: "renamed" }); } catch (e) { threw = true; }
check(threw, "unknown actions throw");`,
        concept: { title: 'A switch on action.type', text: 'A reducer receives the current state and an action, and **returns** the next state. A `switch (action.type)` with one case per kind of action keeps all the update logic in one place; `default` throws to catch typos.', code: 'function counterReducer(state, action) {\n  switch (action.type) {\n    case "incremented":\n      return state + 1;\n    default:\n      throw Error("Unknown action: " + action.type);\n  }\n}' },
        hint: 'switch (action.type) { case "added": return [...tasks, {…}]; case "changed": return tasks.map((t) => (t.id === action.task.id ? action.task : t)); case "deleted": return tasks.filter((t) => t.id !== action.id); default: throw Error(…); }',
        solution: `function tasksReducer(tasks, action) {
  switch (action.type) {
    case "added":
      return [...tasks, { id: action.id, text: action.text, done: false }];
    case "changed":
      return tasks.map((t) => (t.id === action.task.id ? action.task : t));
    case "deleted":
      return tasks.filter((t) => t.id !== action.id);
    default:
      throw Error("Unknown action: " + action.type);
  }
}`,
        explanation: 'In a component: const [tasks, dispatch] = useReducer(tasksReducer, initialTasks), then dispatch({ type: "added", id, text }) in handlers.',
      },
      {
        type: 'code', lang: 'jsx',
        prompt: `A shopping cart reducer. The state is \`{ items: { [productId]: quantity } }\`. Write \`cartReducer(state, action)\`:

- \`{ type: "added", id }\`: quantity + 1 (starting from 0);
- \`{ type: "removed", id }\`: quantity − 1, and the product disappears at 0;
- \`{ type: "cleared" }\`: empty cart.${NOTE}`,
        starter: `function cartReducer(state, action) {
  return state;
}
`,
        tests: `let s = { items: {} };
s = cartReducer(s, { type: "added", id: "tea" });
s = cartReducer(s, { type: "added", id: "tea" });
s = cartReducer(s, { type: "added", id: "cake" });
expect(s.items, { tea: 2, cake: 1 }, "added");
const before = s;
s = cartReducer(s, { type: "removed", id: "cake" });
expect(s.items, { tea: 2 }, "removing the last cake removes the product");
expect(before.items, { tea: 2, cake: 1 }, "previous states are untouched");
expect(cartReducer(s, { type: "cleared" }), { items: {} }, "cleared");`,
        concept: { title: 'Immutable object updates', text: 'Change one key with `{ ...items, [id]: newValue }`. To remove a key without mutating, copy then delete from the **copy**, or use rest destructuring: `const { [id]: _, ...rest } = items`.', code: 'const next = { ...counts, [key]: (counts[key] ?? 0) + 1 };\nconst { [key]: removed, ...others } = counts;' },
        hint: 'added: { items: { ...state.items, [id]: (state.items[id] ?? 0) + 1 } }. removed: copy the items; if quantity is 1 delete the key from the copy, else decrement. cleared: { items: {} }.',
        solution: `function cartReducer(state, action) {
  switch (action.type) {
    case "added":
      return { items: { ...state.items, [action.id]: (state.items[action.id] ?? 0) + 1 } };
    case "removed": {
      const items = { ...state.items };
      if (items[action.id] > 1) items[action.id] -= 1;
      else delete items[action.id];
      return { items };
    }
    case "cleared":
      return { items: {} };
    default:
      throw Error("Unknown action: " + action.type);
  }
}`,
        explanation: 'Deleting from a fresh copy is local mutation: invisible outside, so the reducer stays pure.',
      },
    ],
  },
  'react-3-3': {
    source: { title: 'react.dev – Passing Data Deeply with Context', url: LEARN + 'passing-data-deeply-with-context' },
  },
  'react-4-1': {
    source: { title: 'react.dev – Referencing Values with Refs', url: LEARN + 'referencing-values-with-refs' },
  },
  'react-4-2': {
    source: { title: 'react.dev – Reusing Logic with Custom Hooks', url: LEARN + 'reusing-logic-with-custom-hooks' },
  },
} satisfies Practice;
