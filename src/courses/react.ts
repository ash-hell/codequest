import type { Course } from '../lib/types';

export default {
  id: 'react',
  title: 'React',
  tagline: 'Build interfaces from components, props and state.',
  icon: 'logo-react',
  color: '#087EA4',
  order: 2,
  units: [
    {
      id: 'react-u1',
      title: 'Components and JSX',
      lessons: [
        {
          id: 'react-1-1',
          title: 'JSX',
          steps: [
            {
              type: 'learn',
              title: 'Components',
              text: `React splits an interface into **components**: functions whose name starts with a capital letter and that return **JSX**, a syntax close to HTML.

In JSX, curly braces \`{ }\` insert JavaScript, \`class\` becomes \`className\`, and a component returns **a single root** (a fragment \`<>…</>\` if needed).`,
              code: `function Hello({ name }) {
  return (
    <>
      <h1 className="title">Hello {name}</h1>
      <p>{2 + 2} messages</p>
    </>
  );
}`,
            },
            {
              type: 'choice',
              prompt: 'What is a (modern) React component?',
              options: ['A function that returns JSX', 'An HTML file', 'A CSS class', 'A JSON object'],
              answer: 0,
              explanation: 'A component is a function whose name starts with a capital letter and that returns the interface to display.',
            },
            {
              type: 'choice',
              prompt: 'Which attribute replaces class in JSX?',
              options: ['className', 'cssClass', 'class', 'styleName'],
              answer: 0,
              explanation: 'class is a reserved word in JavaScript, so JSX uses className.',
            },
            {
              type: 'choice',
              prompt: 'What does <Greeting name="Ada" /> display?',
              code: `function Greeting({ name }) {
  return <h1>Hello {name}</h1>;
}`,
              options: ['Hello Ada', 'Hello {name}', 'Hello name'],
              answer: 0,
              explanation: 'Curly braces in JSX insert a JavaScript expression.',
            },
            {
              type: 'choice',
              prompt: 'Why is this code invalid?',
              code: 'return <h1>Title</h1><p>Text</p>;',
              options: [
                'It needs a single root element, for example a fragment <>…</>',
                '<p> is not allowed in JSX',
                'className is missing',
                'return cannot return JSX',
              ],
              answer: 0,
              explanation: 'A component returns a single root. The fragment <>…</> groups elements without adding a div.',
            },
          ],
        },
        {
          id: 'react-1-2',
          title: 'Props',
          steps: [
            {
              type: 'learn',
              title: 'Props',
              text: `A parent passes data to a child through **props**, like HTML attributes. They are **read-only**. The special \`children\` prop holds whatever is placed between the tags.

To display something conditionally: \`{condition && <Component />}\` or a ternary.`,
              code: `function Card({ title, children }) {
  return <div><h2>{title}</h2>{children}</div>;
}
<Card title="Profile">
  {loggedIn && <Avatar />}
</Card>`,
            },
            {
              type: 'choice',
              prompt: 'What can a component do with the props it receives?',
              options: ['Only read them', 'Read and change them', 'Change them only on the first render'],
              answer: 0,
              explanation: 'Props are read-only. For a value that changes, use state (useState).',
            },
            {
              type: 'choice',
              prompt: 'In <Card><p>Hi</p></Card>, what does children hold?',
              code: `function Card({ children }) {
  return <div className="card">{children}</div>;
}`,
              options: ['<p>Hi</p>', '"Card"', 'undefined'],
              answer: 0,
              explanation: 'children holds whatever is placed between the opening and closing tags of the component.',
            },
            {
              type: 'choice',
              prompt: 'If loggedIn is false, what is displayed?',
              code: '{loggedIn && <Profile />}',
              options: ['Nothing', 'false', '<Profile />', 'An error'],
              answer: 0,
              explanation: 'React displays nothing for false. Careful: with 0 on the left of &&, React would display 0.',
            },
            {
              type: 'choice',
              prompt: 'What does <Button /> display?',
              code: `function Button({ label = "OK" }) {
  return <button>{label}</button>;
}`,
              options: ['A button labelled “OK”', 'An empty button', 'An error: label is missing'],
              answer: 0,
              explanation: 'Destructuring default values act as default props.',
            },
          ],
        },
        {
          id: 'react-1-3',
          title: 'Lists',
          steps: [
            {
              type: 'learn',
              title: 'Rendering a list',
              text: 'An array becomes elements with `map`. Each element gets a **unique and stable** `key` prop (an id from the data): React uses it to know what changed between two renders.',
              code: `<ul>
  {todos.map(t => (
    <li key={t.id}>{t.text}</li>
  ))}
</ul>`,
            },
            {
              type: 'choice',
              prompt: 'Which method turns an array into JSX elements?',
              options: ['map', 'forEach', 'reduce', 'filter'],
              answer: 0,
              explanation: 'map returns a new array of elements, which React can display. forEach returns nothing.',
            },
            {
              type: 'choice',
              prompt: 'Why does React ask for a key prop in a list?',
              options: [
                'To identify each element from one render to the next',
                'To sort the list',
                'For CSS',
                'For accessibility',
              ],
              answer: 0,
              explanation: 'The key lets React know which element was added, moved or removed.',
            },
            {
              type: 'choice',
              prompt: 'Which key is best?',
              options: ['A stable id from the data', 'The array index', 'Math.random()'],
              answer: 0,
              explanation: 'The index breaks when the list is reordered; Math.random() changes on every render.',
            },
            {
              type: 'order',
              prompt: 'Rebuild the rendering of a list of fruits.',
              options: ['<ul>', '  {fruits.map(f => (', '    <li key={f}>{f}</li>', '  ))}', '</ul>'],
              explanation: 'Each <li> gets a unique key, here the fruit name.',
            },
          ],
        },
      ],
    },
    {
      id: 'react-u2',
      title: 'State and effects',
      lessons: [
        {
          id: 'react-2-1',
          title: 'useState',
          steps: [
            {
              type: 'learn',
              title: 'State with useState',
              text: `Props come from the parent; **state** belongs to the component. \`useState(initial)\` returns the current value and a function to change it. Calling that **setter** triggers a new render.

Never change state directly. To build on the previous value, pass a function: \`setN(n => n + 1)\`.`,
              code: `function Counter() {
  const [n, setN] = useState(0);
  return <button onClick={() => setN(n + 1)}>{n}</button>;
}`,
            },
            {
              type: 'choice',
              prompt: 'What is n on the first render?',
              code: 'const [n, setN] = useState(0);',
              options: ['0', 'undefined', 'null'],
              answer: 0,
              explanation: 'The argument of useState is the initial value.',
            },
            {
              type: 'choice',
              prompt: 'Why not write n = n + 1 directly?',
              options: ['React would not know it has to render again', 'It is slower', 'n is a string', 'It is the same thing'],
              answer: 0,
              explanation: 'Only the setter (setN) triggers a new render with the new value.',
            },
            {
              type: 'choice',
              prompt: 'With n = 0, what is n after one click?',
              code: `function click() {
  setN(n + 1);
  setN(n + 1);
}`,
              options: ['1', '2', '0'],
              answer: 0,
              explanation: 'Both calls read the same n (0). To chain updates, use setN(c => c + 1).',
            },
            {
              type: 'order',
              prompt: 'Rebuild a counter.',
              options: [
                'function Counter() {',
                '  const [n, setN] = useState(0);',
                '  return (',
                '    <button onClick={() => setN(n + 1)}>',
                '      {n}',
                '    </button>',
                '  );',
                '}',
              ],
              explanation: 'State is declared at the top of the component, then used in the JSX.',
            },
          ],
        },
        {
          id: 'react-2-2',
          title: 'useEffect',
          steps: [
            {
              type: 'learn',
              title: 'Effects',
              text: `\`useEffect\` keeps the component in sync with the outside world (network, timer, subscription). The **dependency array** decides when it runs:

- \`[]\`: once, on mount;
- \`[id]\`: on mount, then every time \`id\` changes;
- missing: after every render (rarely what you want).

The function it returns is used to **clean up**.`,
              code: `useEffect(() => {
  const t = setInterval(() => setSec(s => s + 1), 1000);
  return () => clearInterval(t); // cleanup
}, []);`,
            },
            {
              type: 'choice',
              prompt: 'When does this effect run?',
              code: `useEffect(() => {
  console.log("mounted");
}, []);`,
              options: ['Once, after the first render', 'On every render', 'Never', 'Before the first render'],
              answer: 0,
              explanation: 'An empty dependency array means on mount. In development, Strict Mode runs it twice on purpose.',
            },
            {
              type: 'choice',
              prompt: 'With [id] as dependencies, when does the effect run?',
              options: ['After the first render, then whenever id changes', 'Only when id changes', 'On every render'],
              answer: 0,
              explanation: 'The effect runs again when one of its dependencies changes value.',
            },
            {
              type: 'choice',
              prompt: 'What is the function returned by an effect for?',
              options: ['Cleaning up: cancelling a timer, a subscription…', 'Returning a value to the component', 'Restarting the effect', 'Nothing'],
              answer: 0,
              explanation: 'It runs before the next run of the effect and when the component unmounts.',
            },
            {
              type: 'choice',
              prompt: 'What is wrong with this code?',
              code: `useEffect(() => {
  setN(n + 1);
});`,
              options: ['An infinite render loop', 'Nothing', 'n never changes'],
              answer: 0,
              explanation: 'Without a dependency array, the effect runs after every render, and setN causes a new render.',
            },
          ],
        },
        {
          id: 'react-2-3',
          title: 'Events and forms',
          steps: [
            {
              type: 'learn',
              title: 'Events and forms',
              text: 'You pass a **function** to `onClick`, `onChange`… (not the result of calling it). An input whose value comes from state is a **controlled component**: React stays the source of truth.',
              code: `function Search() {
  const [q, setQ] = useState("");
  function submit(e) {
    e.preventDefault(); // no page reload
    console.log(q);
  }
  return (
    <form onSubmit={submit}>
      <input value={q} onChange={e => setQ(e.target.value)} />
    </form>
  );
}`,
            },
            {
              type: 'choice',
              prompt: 'What is the bug?',
              code: '<button onClick={save()}>OK</button>',
              options: ['save is called during render, not on click', 'onClick must be lowercase', 'A key is missing', 'None'],
              answer: 0,
              explanation: 'Pass the function: onClick={save} or onClick={() => save()}.',
            },
            {
              type: 'choice',
              prompt: 'What is this input called?',
              code: `<input
  value={text}
  onChange={e => setText(e.target.value)}
/>`,
              options: ['A controlled component', 'A pure component', 'A ref', 'A portal'],
              answer: 0,
              explanation: 'Its value comes from React state, which stays the source of truth.',
            },
            {
              type: 'choice',
              prompt: 'In an onChange handler, where is the typed value?',
              options: ['e.target.value', 'e.value', 'e.input', 'e.data'],
              answer: 0,
              explanation: 'e.target is the element that fired the event.',
            },
            {
              type: 'choice',
              prompt: 'Why call e.preventDefault() in onSubmit?',
              options: ['To stop the page from reloading', 'To clear the form', 'To validate the fields', 'To block the click'],
              answer: 0,
              explanation: 'By default, the browser submits the form and reloads the page.',
            },
          ],
        },
      ],
    },
  ],
  resources: [
    { title: 'react.dev – Learn React', url: 'https://react.dev/learn' },
    { title: 'Tutorial: Tic-Tac-Toe', url: 'https://react.dev/learn/tutorial-tic-tac-toe' },
    { title: 'Thinking in React', url: 'https://react.dev/learn/thinking-in-react' },
  ],
} satisfies Course;
