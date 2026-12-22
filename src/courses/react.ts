import type { Course } from '../lib/types';

// Follows the structure of "Learn React" on react.dev: describing the UI, adding interactivity, managing state,
// escape hatches. Explanations and exercises are written for this app; some short code examples are adapted
// from react.dev, whose documentation is licensed CC BY 4.0 (https://react.dev).
export default {
  id: 'react',
  title: 'React',
  tagline: 'Build interfaces from components, props and state, the way react.dev teaches it.',
  icon: 'logo-react',
  color: '#087EA4',
  order: 2,
  units: [
    {
      id: 'react-u1',
      title: 'Describing the UI',
      lessons: [
        {
          id: 'react-1-1',
          title: 'Components and JSX',
          steps: [
            {
              type: 'learn',
              title: 'Your first component',
              text: `React builds user interfaces from **components**: reusable pieces of UI, from a button to a whole page. A component is a JavaScript **function** that returns markup.

- its name **starts with a capital letter** (\`Profile\`), which is how React tells it apart from an HTML tag (\`<div>\`);
- it is used like a tag: \`<Profile />\`, as many times as needed;
- components are defined at the top level of a file, never inside another component;
- files share components with \`export default\` / \`import\`.`,
              code: `function Profile() {
  return <img src="https://i.imgur.com/MK3eW3As.jpg" alt="Katherine Johnson" />;
}

export default function Gallery() {
  return (
    <section>
      <h1>Amazing scientists</h1>
      <Profile />
      <Profile />
    </section>
  );
}`,
            },
            {
              type: 'learn',
              title: 'The rules of JSX',
              text: `**JSX** is a syntax extension that looks like HTML inside JavaScript. It is stricter than HTML:

1. **One root element**: wrap siblings in a parent, or in a **fragment** \`<>…</>\` that adds nothing to the page;
2. **Close every tag**: \`<img />\`, \`<li>…</li>\`;
3. **camelCase attributes**: \`className\` instead of \`class\`, \`onClick\`, \`strokeWidth\` (only \`aria-*\` and \`data-*\` keep their dashes).

Multi-line JSX after \`return\` goes between parentheses.`,
              code: `function TodoList() {
  return (
    <>
      <h1 className="title">Hedy Lamarr's Todos</h1>
      <ul>
        <li>Invent new traffic lights</li>
        <li>Rehearse a movie scene</li>
      </ul>
    </>
  );
}`,
            },
            {
              type: 'learn',
              title: 'JavaScript in curly braces',
              text: `Curly braces \`{ }\` open a window into JavaScript inside JSX:

- as **text** between tags: \`<h1>{name}'s list</h1>\`;
- as an **attribute** value right after \`=\`: \`src={avatar}\`;
- any expression works: a variable, a call \`{formatDate(today)}\`, a calculation.

"Double curlies" are just an **object** inside braces, for example inline styles: \`style={{ backgroundColor: "black" }}\` (with camelCase property names).`,
              code: `const person = { name: "Gregorio Y. Zara", theme: { color: "pink" } };

function TodoList() {
  return (
    <div style={person.theme}>
      <h1>{person.name}'s Todos</h1>
      <p>{2 + 2} tasks today</p>
    </div>
  );
}`,
            },
            {
              type: 'choice',
              prompt: 'Why does this component fail?',
              code: `function Card() {
  return (
    <h1>Title</h1>
    <p>Text</p>
  );
}`,
              options: ['JSX needs a single root: wrap both in a parent or a fragment', 'h1 is not allowed', 'return needs a semicolon inside'],
              answer: 0,
              explanation: 'A function returns one value: two sibling tags must be wrapped, e.g. in <>…</>.',
            },
            {
              type: 'choice',
              prompt: 'Why must component names start with a capital letter?',
              options: [
                'Lowercase tags are treated as HTML elements',
                'It is only a style convention',
                'JavaScript functions require it',
              ],
              answer: 0,
              explanation: '<profile /> would create an unknown HTML tag; <Profile /> calls your function.',
            },
          ],
        },
        {
          id: 'react-1-2',
          title: 'Props',
          steps: [
            {
              type: 'learn',
              title: 'Passing props',
              text: `Components communicate through **props**: the parent passes values as attributes, and the child receives them as **one object**, its first parameter. Any value works: strings, numbers, objects, arrays, functions, JSX.

Destructure them in the signature, with **default values** if needed: \`function Avatar({ person, size = 100 })\`. The default applies when the prop is missing or \`undefined\` (not when it is \`null\` or \`0\`).

\`<Avatar {...props} />\` forwards all props at once; use it sparingly.`,
              code: `function Avatar({ person, size = 100 }) {
  return <img className="avatar" src={person.imageUrl} alt={person.name} width={size} height={size} />;
}

export default function Profile() {
  return <Avatar person={{ name: "Lin Lanying", imageUrl: "https://i.imgur.com/1bX5QH6.jpg" }} size={80} />;
}`,
            },
            {
              type: 'learn',
              title: 'children, and props are read-only',
              text: `Content nested between a component's tags arrives in a special prop, \`children\`. A \`Card\` or \`Panel\` component can then frame any content: \`<Card><Avatar /></Card>\`.

Props are **read-only snapshots**: a component never modifies its props. When something must change over time (a value typed by the user, a selection), that is **state**, covered later. The parent can pass new props at any time, and React re-renders the child with them.`,
              code: `function Card({ children }) {
  return <div className="card">{children}</div>;
}

<Card>
  <h2>Photo</h2>
  <Avatar person={person} />
</Card>`,
            },
            {
              type: 'choice',
              prompt: 'How does a component receive the props given as <Greeting name="Ada" />?',
              options: ['As one object: function Greeting({ name })', 'As separate arguments: function Greeting(name)', 'Through a global variable'],
              answer: 0,
              explanation: 'Props are a single object; destructuring { name } takes the field out.',
            },
            {
              type: 'choice',
              prompt: 'A component needs to change a value it received as a prop. What should happen?',
              options: [
                'Not change the prop: use state, or ask the parent to change it',
                'Assign the prop directly',
                'Copy it into a global variable',
              ],
              answer: 0,
              explanation: 'Props are owned by the parent. Mutating them breaks React\'s rendering model.',
            },
          ],
        },
        {
          id: 'react-1-4',
          title: 'Conditional rendering',
          steps: [
            {
              type: 'learn',
              title: 'Showing different JSX',
              text: `Components often display different things depending on conditions. Use plain JavaScript:

- \`if\` with an early \`return\` for very different outputs;
- \`return null\` to render **nothing**;
- the ternary \`cond ? <A /> : <B />\` inside JSX;
- \`cond && <A />\` to render something **or nothing**;
- or assign JSX to a variable with \`let\`, then use it.

Trap: \`{count && <p>…</p>}\` renders \`0\` when \`count\` is 0, because \`0\` is a value React displays. Write \`{count > 0 && …}\`.`,
              code: `function Item({ name, isPacked }) {
  return (
    <li className="item">
      {name} {isPacked && "✅"}
    </li>
  );
}

function Status({ online }) {
  if (online === undefined) return null;
  return online ? <b>Online</b> : <i>Offline</i>;
}`,
            },
            {
              type: 'choice',
              prompt: 'messageCount is 0. What does {messageCount && <p>New messages</p>} render?',
              options: ['0', 'Nothing', 'New messages'],
              answer: 0,
              explanation: '&& returns its left side when it is falsy, and React renders the number 0.',
            },
          ],
        },
        {
          id: 'react-1-3',
          title: 'Rendering lists',
          steps: [
            {
              type: 'learn',
              title: 'map and filter',
              text: `To display a collection, transform the data array into an array of JSX elements with \`map\`, after an optional \`filter\`:

\`people.filter((p) => p.profession === "chemist").map((p) => <li key={p.id}>{p.name}</li>)\`

An arrow function with braces needs an explicit \`return\`; with parentheses it returns the JSX directly.`,
              code: `const people = [
  { id: 0, name: "Creola Katherine Johnson", profession: "mathematician" },
  { id: 1, name: "Mario José Molina-Pasquel Henríquez", profession: "chemist" },
];

export default function List() {
  const chemists = people.filter((p) => p.profession === "chemist");
  return <ul>{chemists.map((p) => <li key={p.id}>{p.name}</li>)}</ul>;
}`,
            },
            {
              type: 'learn',
              title: 'Keys',
              text: `Each element of a list needs a **key**: a string or number that identifies it **among its siblings**. When items are inserted, removed or reordered, React uses keys to match old and new elements, keeping their state attached to the right item.

- take keys from your data (database IDs), or generate them **once** when creating items;
- keys must be **stable** and **unique among siblings** (the same key can appear in another list);
- avoid the array index (wrong when the order changes) and never generate keys during rendering (\`Math.random()\` would recreate everything each time).

To give a key to a group of elements without a wrapper, use \`<Fragment key={id}>\`.`,
            },
            {
              type: 'choice',
              prompt: 'Why is key={Math.random()} a bad key?',
              options: [
                'It changes on every render, so React recreates every item and loses their state',
                'Keys must be strings',
                'Random numbers are not allowed in JSX',
              ],
              answer: 0,
              explanation: 'Keys must stay the same between renders for the same item.',
            },
          ],
        },
        {
          id: 'react-1-5',
          title: 'Keeping components pure',
          steps: [
            {
              type: 'learn',
              title: 'Pure functions',
              text: `React assumes every component is a **pure function**:

- it **minds its own business**: it does not change objects or variables that existed before it was called;
- **same inputs, same output**: given the same props, state and context, it always returns the same JSX.

Like a recipe: same ingredients, same dish. A component that changes an outside variable while rendering gives different results each time it renders, and React may render it more than once (in development, **Strict Mode** calls components twice on purpose to reveal such bugs).

Changing variables you **create during this render** is fine: building a local array with \`push\` is local mutation, invisible outside.`,
              code: `// impure: changes a variable outside the component
let guest = 0;
function Cup() {
  guest = guest + 1;
  return <h2>Tea cup for guest #{guest}</h2>;
}

// pure: depends only on its props
function PureCup({ guest }) {
  return <h2>Tea cup for guest #{guest}</h2>;
}`,
            },
            {
              type: 'learn',
              title: 'Where side effects go',
              text: `Changing the screen, starting an animation, fetching data: these **side effects** must not happen during rendering. They belong:

1. in **event handlers** (\`onClick\`…), which run when the user acts, not when rendering;
2. as a last resort, in an **Effect** (\`useEffect\`), which runs after the screen is updated.

Keeping rendering pure lets React skip, pause or repeat renders safely, and makes components easy to test: same props in, same JSX out.`,
            },
            {
              type: 'choice',
              prompt: 'Which code is allowed while rendering a component?',
              options: [
                'Creating a local array and pushing items into it',
                'Changing a global counter',
                'Modifying the props object',
              ],
              answer: 0,
              explanation: 'Local mutation of values created during this render is invisible outside, so the component stays pure.',
            },
          ],
        },
      ],
    },
    {
      id: 'react-u2',
      title: 'Adding interactivity',
      lessons: [
        {
          id: 'react-2-3',
          title: 'Responding to events',
          steps: [
            {
              type: 'learn',
              title: 'Event handlers',
              text: `An **event handler** is a function you pass to a JSX element, run when the user interacts: \`onClick\`, \`onChange\`, \`onSubmit\`, \`onPointerMove\`…

- pass the function, **do not call it**: \`onClick={handleClick}\` or \`onClick={() => alert("hi")}\`, not \`onClick={handleClick()}\` (which would run during rendering);
- by convention, handlers are named \`handleSomething\`, and props that receive them \`onSomething\`;
- handlers can read props, so a parent can pass the behavior down: \`<Button onClick={onPlayMovie}>\`.`,
              code: `function Button({ onClick, children }) {
  return <button onClick={onClick}>{children}</button>;
}

function Toolbar() {
  return <Button onClick={() => alert("Playing!")}>Play Movie</Button>;
}`,
            },
            {
              type: 'learn',
              title: 'Propagation and default behavior',
              text: `Events **bubble** up the tree: a click on a button inside a \`div\` with an \`onClick\` also triggers the div's handler. The handler receives an **event object**:

- \`e.stopPropagation()\` stops the bubbling;
- \`e.preventDefault()\` cancels the browser's default action, like reloading the page when a form is submitted;
- in an input, \`e.target.value\` is the text typed.

Event handlers are the best place for side effects: they are not part of rendering.`,
              code: `function Signup() {
  return (
    <form onSubmit={(e) => {
      e.preventDefault();
      alert("Submitting!");
    }}>
      <input />
      <button>Send</button>
    </form>
  );
}`,
            },
            {
              type: 'choice',
              prompt: 'What is wrong with <button onClick={handleClick()}>?',
              options: [
                'handleClick runs during rendering instead of on click',
                'onClick must be written onclick',
                'Nothing',
              ],
              answer: 0,
              explanation: 'Pass the function itself: onClick={handleClick}.',
            },
          ],
        },
        {
          id: 'react-2-1',
          title: 'State: a component\'s memory',
          steps: [
            {
              type: 'learn',
              title: 'Why local variables are not enough',
              text: `Changing a local variable in a handler does nothing visible: local variables are **reset** at each render, and changing them does **not trigger** a render.

\`useState\` provides both: a **state variable** that React keeps between renders, and a **setter** that updates it and asks React to render again.

\`const [index, setIndex] = useState(0);\` (0 is the initial value). Hooks, the functions starting with \`use\`, are called only **at the top level** of a component: not in conditions, loops or nested functions. React identifies each state by its call order.`,
              code: `import { useState } from "react";

export default function Gallery() {
  const [index, setIndex] = useState(0);
  const [showMore, setShowMore] = useState(false);
  return (
    <>
      <button onClick={() => setIndex(index + 1)}>Next</button>
      <button onClick={() => setShowMore(!showMore)}>
        {showMore ? "Hide" : "Show"} details
      </button>
    </>
  );
}`,
            },
            {
              type: 'learn',
              title: 'Updating objects and arrays',
              text: `State can hold objects and arrays, but treat them as **read-only**: to change state, create a **new** value and pass it to the setter. React compares the old and new values to decide whether to re-render; changing an object in place goes unnoticed.

- objects: \`setPerson({ ...person, name: "Ada" })\`; nested: copy each level, \`{ ...person, artwork: { ...person.artwork, city: "Lyon" } }\`;
- arrays: add with \`[...arr, item]\`, remove with \`filter\`, change with \`map\`, insert with slices; sort a **copy** (\`[...arr].sort()\` or \`toSorted\`);
- avoid \`push\`, \`splice\`, \`sort\`, \`obj.x = …\` on state.

State is also **private** to each instance: two \`<Gallery />\` keep separate indexes.`,
              code: `setTodos([...todos, { id: nextId++, title }]);
setTodos(todos.filter((t) => t.id !== id));
setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));`,
            },
            {
              type: 'choice',
              prompt: 'Why does let count = 0; with count++ in onClick not update the screen?',
              options: [
                'Local variables reset each render and changing them does not trigger a render',
                'count must be const',
                'onClick cannot change numbers',
              ],
              answer: 0,
              explanation: 'useState keeps the value between renders and its setter triggers the re-render.',
            },
            {
              type: 'choice',
              prompt: 'Which update makes React re-render?',
              options: ['setItems([...items, newItem])', 'items.push(newItem); setItems(items)', 'items.push(newItem)'],
              answer: 0,
              explanation: 'The same array object, even modified, looks unchanged to React.',
            },
          ],
        },
        {
          id: 'react-2-4',
          title: 'Render, snapshots and queued updates',
          steps: [
            {
              type: 'learn',
              title: 'Trigger, render, commit',
              text: `Displaying a change on screen happens in three steps:

1. **Trigger**: the initial render, or a state update (\`setSomething\`);
2. **Render**: React calls your components to find out what the UI should be. It re-renders the component whose state changed, and its children;
3. **Commit**: React updates the DOM, changing **only** the nodes that differ.

If rendering gives the same result as last time, the DOM is not touched.`,
            },
            {
              type: 'learn',
              title: 'State as a snapshot',
              text: `During a render, a state variable is a **fixed value**: the one React gave to that render. Calling the setter does not change it in the running code; it requests a **new** render with the new value.

So after \`setNumber(number + 1)\` three times in one handler, \`number\` is still 0 in all three lines: each call asks for \`0 + 1\`, and the result is 1, not 3. Even an \`alert(number)\` in a \`setTimeout\` shows the value from the render where it was created.`,
              code: `function Counter() {
  const [number, setNumber] = useState(0);
  return (
    <button onClick={() => {
      setNumber(number + 1);
      setNumber(number + 1);
      setNumber(number + 1);   // number is 0 each time: result 1
    }}>+3?</button>
  );
}`,
            },
            {
              type: 'learn',
              title: 'Updater functions and batching',
              text: `React **batches** state updates: it waits until the event handler has finished, then processes them all, in order, in one render.

To update a value based on the **previous** one several times, pass an **updater function** instead of a value: \`setNumber((n) => n + 1)\`. React queues it and calls it with the latest pending state. Three of them give 3.

Updaters must be pure. Conventionally, the parameter is named after the state's first letter (\`n\`, \`e\`), or \`prev\`.`,
              code: `setNumber((n) => n + 1);
setNumber((n) => n + 1);
setNumber((n) => n + 1);   // 0 → 1 → 2 → 3`,
            },
            {
              type: 'choice',
              prompt: 'number is 0. After setNumber(number + 5); setNumber((n) => n + 1);, what is the next value?',
              options: ['6', '1', '5'],
              answer: 0,
              explanation: 'The first queues "replace with 5", the updater then gives 5 + 1.',
            },
            {
              type: 'choice',
              prompt: 'In a click handler, setCount(count + 1) is followed by console.log(count). What is logged?',
              options: ['The old value', 'The new value', 'undefined'],
              answer: 0,
              explanation: 'State is a snapshot: the new value appears in the next render.',
            },
          ],
        },
      ],
    },
    {
      id: 'react-u3',
      title: 'Managing state',
      lessons: [
        {
          id: 'react-3-1',
          title: 'Structuring and sharing state',
          steps: [
            {
              type: 'learn',
              title: 'Thinking declaratively',
              text: `With React you do not change the UI step by step (show this, disable that). You **describe each visual state** of a component and switch between them with state: "typing", "submitting", "success", "error".

The method: identify the visual states, find what triggers changes (user input, network responses), represent the **minimum** state in memory, remove what is not essential, then connect event handlers to set it.`,
            },
            {
              type: 'learn',
              title: 'Choosing the state structure',
              text: `Principles that prevent bugs:

- **group** related values that always change together (\`{ x, y }\` rather than two states);
- avoid **contradictions**: two booleans \`isSending\` and \`isSent\` can both be true; one \`status\` string cannot;
- avoid **redundant** state: \`fullName\` can be computed from \`firstName\` and \`lastName\` during rendering; do not store it;
- avoid **duplication**: store the \`selectedId\`, not a copy of the selected item;
- avoid deep nesting: prefer flat, normalized data (items by ID).

Do not copy props into state unless you only want their initial value.`,
              code: `// redundant
const [fullName, setFullName] = useState("");
// better: computed while rendering
const fullName = firstName + " " + lastName;`,
            },
            {
              type: 'learn',
              title: 'Lifting state up',
              text: `When two components must change together, **remove** the state from both, put it in their **closest common parent**, and pass it down as props, together with the functions to change it. This is **lifting state up**.

For each piece of state there should be **one source of truth**: one component owns it, the others receive it. A component driven by props is **controlled**; one with its own state is **uncontrolled**.`,
              code: `function Accordion() {
  const [activeIndex, setActiveIndex] = useState(0);
  return (
    <>
      <Panel isActive={activeIndex === 0} onShow={() => setActiveIndex(0)}>About</Panel>
      <Panel isActive={activeIndex === 1} onShow={() => setActiveIndex(1)}>Etymology</Panel>
    </>
  );
}`,
            },
            {
              type: 'learn',
              title: 'Preserving and resetting state',
              text: `State is not stored in the component function but in React, tied to the component's **position in the tree**. Same component at the same position: its state is kept between renders. A different component at that position, or the component removed: its state is **destroyed**.

To **reset** a component on purpose (a chat that must clear when switching contacts), give it a different \`key\`: \`<Chat key={contact.id} contact={contact} />\`.`,
            },
            {
              type: 'choice',
              prompt: 'Two sibling panels must never be open at the same time. Where should the state live?',
              options: ['In their common parent, passed down as props', 'In each panel', 'In a global variable'],
              answer: 0,
              explanation: 'One source of truth in the parent guarantees consistency.',
            },
            {
              type: 'choice',
              prompt: 'Why is const [status, setStatus] = useState("typing") better than isSending + isSent booleans?',
              options: ['Impossible states (both true) cannot happen', 'Strings are faster', 'Booleans are not allowed in state'],
              answer: 0,
              explanation: 'One status value describes exactly one visual state at a time.',
            },
          ],
        },
        {
          id: 'react-3-2',
          title: 'Reducers',
          steps: [
            {
              type: 'learn',
              title: 'Extracting state logic into a reducer',
              text: `When many event handlers update the same state in different ways, the logic gets scattered. A **reducer** gathers it in one function outside the component.

1. Handlers no longer set state: they **dispatch actions** describing what happened, \`dispatch({ type: "added", id, text })\`;
2. a **reducer function** \`(state, action) => newState\` computes the next state, often with a \`switch\` on \`action.type\`;
3. the component uses \`const [tasks, dispatch] = useReducer(tasksReducer, initialTasks)\`.

The name comes from \`array.reduce\`: a reducer takes the state so far and an action, and returns the next state.`,
              code: `function tasksReducer(tasks, action) {
  switch (action.type) {
    case "added":
      return [...tasks, { id: action.id, text: action.text, done: false }];
    case "deleted":
      return tasks.filter((t) => t.id !== action.id);
    default:
      throw Error("Unknown action: " + action.type);
  }
}`,
            },
            {
              type: 'learn',
              title: 'Writing reducers well',
              text: `- reducers must be **pure**: no requests, timers or mutations; same input, same output. They run during rendering;
- each action describes **one user interaction**, even if it changes several fields;
- return new objects and arrays, never mutate the state;
- reducers are easy to **test** on their own, since they are plain functions.

Combined with **context**, a reducer can serve a whole tree of components without passing props through every level.`,
            },
            {
              type: 'choice',
              prompt: 'What does a reducer return?',
              options: ['The next state', 'An action', 'JSX'],
              answer: 0,
              explanation: 'Actions go in (dispatched by handlers); the next state comes out.',
            },
          ],
        },
        {
          id: 'react-3-3',
          title: 'Context',
          steps: [
            {
              type: 'learn',
              title: 'Passing data deeply',
              text: `Passing a prop through many components that do not use it, only to reach a deep child, is called **prop drilling**. **Context** lets a parent provide data to every component below it, at any depth.

1. **Create** it: \`export const LevelContext = createContext(1);\` (1 is the default value);
2. **Use** it in a child: \`const level = useContext(LevelContext);\`;
3. **Provide** it from a parent: \`<LevelContext value={level + 1}>{children}</LevelContext>\`.

A component reads the value of the **closest** provider above it.`,
              code: `import { createContext, useContext } from "react";

const ThemeContext = createContext("light");

function Button() {
  const theme = useContext(ThemeContext);
  return <button className={theme}>OK</button>;
}

function App() {
  return (
    <ThemeContext value="dark">
      <Button />
    </ThemeContext>
  );
}`,
            },
            {
              type: 'learn',
              title: 'Before you use context',
              text: `Context is tempting, but try first:

1. **passing props**: explicit data flow is easier to follow, and a dozen props is fine;
2. **extracting components and passing JSX as children**: \`<Layout><Posts posts={posts} /></Layout>\` avoids passing \`posts\` through \`Layout\`.

Good uses: theming, the current account, routing, and state managed by a reducer high in the tree.`,
            },
            {
              type: 'choice',
              prompt: 'Which value does useContext(ThemeContext) return when there is no provider above?',
              options: ['The default value given to createContext', 'undefined always', 'An error'],
              answer: 0,
              explanation: 'createContext("light") defines the fallback.',
            },
          ],
        },
      ],
    },
    {
      id: 'react-u4',
      title: 'Escape hatches',
      lessons: [
        {
          id: 'react-4-1',
          title: 'Refs',
          steps: [
            {
              type: 'learn',
              title: 'Remembering without re-rendering',
              text: `\`const ref = useRef(0);\` returns an object \`{ current: 0 }\` that React keeps between renders. You can read and **change** \`ref.current\` freely, and changing it does **not** trigger a render.

Use a ref for values that do not affect the display: a timeout ID, a previous value, a DOM node. Use state for anything shown on screen.

Do not read or write \`ref.current\` during rendering (except to initialize it): that would make the component impure.`,
              code: `function Stopwatch() {
  const intervalRef = useRef(null);
  function handleStart() {
    intervalRef.current = setInterval(() => {/* … */}, 10);
  }
  function handleStop() {
    clearInterval(intervalRef.current);
  }
}`,
            },
            {
              type: 'learn',
              title: 'Manipulating the DOM',
              text: `Pass a ref to a JSX element, \`<input ref={inputRef} />\`, and React puts the DOM node in \`inputRef.current\` once it is created. Then \`inputRef.current.focus()\`, \`scrollIntoView()\`, measuring sizes…

Use this for things React has no API for (focus, scroll, measurements). Avoid changing DOM nodes that React manages (adding or removing children yourself).`,
              code: `function Form() {
  const inputRef = useRef(null);
  return (
    <>
      <input ref={inputRef} />
      <button onClick={() => inputRef.current.focus()}>Focus the input</button>
    </>
  );
}`,
            },
            {
              type: 'choice',
              prompt: 'A value must survive renders but never appears on screen (a timer ID). State or ref?',
              options: ['Ref: changing it does not re-render', 'State', 'A normal variable'],
              answer: 0,
              explanation: 'A normal variable would reset at each render; state would cause useless renders.',
            },
          ],
        },
        {
          id: 'react-2-2',
          title: 'Effects',
          steps: [
            {
              type: 'learn',
              title: 'Synchronizing with external systems',
              text: `**Effects** run **after** rendering, to synchronize a component with something outside React: a chat connection, a browser API, a non-React widget, a subscription.

\`useEffect(setup, dependencies)\`:

- the **setup** function runs after the commit;
- it can return a **cleanup** function, run before the next setup and when the component is removed;
- the **dependency array** lists the reactive values used inside. The effect re-runs only when one of them changed (compared with \`Object.is\`); \`[]\` means only once after the first render; no array means after every render.

In development, Strict Mode runs setup → cleanup → setup once more, to check that the cleanup really undoes the setup.`,
              code: `function ChatRoom({ roomId }) {
  useEffect(() => {
    const connection = createConnection(roomId);
    connection.connect();
    return () => connection.disconnect();
  }, [roomId]);
  return <h1>Welcome to {roomId}!</h1>;
}`,
            },
            {
              type: 'learn',
              title: 'You might not need an Effect',
              text: `Effects are an escape hatch; many are unnecessary and make code slower and more fragile:

- **data computed from props or state**: compute it during rendering (\`const visible = todos.filter(…)\`), with \`useMemo\` if it is expensive. No state + Effect;
- **reacting to a user action** (buy, submit): do it in the **event handler**, where you know what happened;
- **resetting state when a prop changes**: use a \`key\`;
- **chains of Effects** that set state one after the other: compute everything in the handler.

Rule of thumb: code that runs **because the component was displayed** goes in an Effect; code that runs **because of a specific interaction** goes in a handler.`,
            },
            {
              type: 'choice',
              prompt: 'fullName depends on firstName and lastName. Best approach?',
              options: [
                'Compute it during rendering: const fullName = first + " " + last',
                'useState + useEffect that updates it',
                'A ref',
              ],
              answer: 0,
              explanation: 'An Effect would cause an extra render with a stale value first.',
            },
            {
              type: 'choice',
              prompt: 'When does the cleanup function of an Effect run?',
              options: ['Before the Effect re-runs, and when the component is removed', 'Only once at startup', 'Never automatically'],
              answer: 0,
              explanation: 'It undoes what the setup did: disconnect, unsubscribe, clear a timer.',
            },
          ],
        },
        {
          id: 'react-4-2',
          title: 'Custom Hooks',
          steps: [
            {
              type: 'learn',
              title: 'Reusing logic with your own Hooks',
              text: `When several components need the same stateful logic (is the network online? the window size? a form field?), extract it into a **custom Hook**: a function whose name starts with \`use\` and that calls other Hooks.

- it shares **logic**, not state: each component calling \`useOnlineStatus()\` gets its own independent state;
- it receives the latest props and state at each render, so it can be passed reactive values;
- name it after what it does (\`useChatRoom\`, \`useFormInput\`), not after lifecycle events.

Like all Hooks, it must be called at the top level of a component or of another Hook.`,
              code: `function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(true);
  useEffect(() => {
    const on = () => setIsOnline(true);
    const off = () => setIsOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
    };
  }, []);
  return isOnline;
}`,
            },
            {
              type: 'choice',
              prompt: 'Two components call useCounter(). Do they share the same count?',
              options: ['No: each call has its own state', 'Yes: Hooks share state', 'Only if they are siblings'],
              answer: 0,
              explanation: 'Custom Hooks share logic; to share state, lift it up or use context.',
            },
            {
              type: 'choice',
              prompt: 'Why must a custom Hook\'s name start with "use"?',
              options: [
                'So React tools can check that Hook rules are respected',
                'Otherwise it cannot return values',
                'It is only decoration',
              ],
              answer: 0,
              explanation: 'The linter recognizes Hooks by the prefix and checks they are called at the top level.',
            },
          ],
        },
      ],
    },
  ],
  resources: [
    { title: 'react.dev – Learn React', url: 'https://react.dev/learn' },
    { title: 'react.dev – Thinking in React', url: 'https://react.dev/learn/thinking-in-react' },
    { title: 'react.dev – API reference', url: 'https://react.dev/reference/react' },
    { title: 'React Native docs (React on phones)', url: 'https://reactnative.dev/docs/getting-started' },
  ],
} satisfies Course;
