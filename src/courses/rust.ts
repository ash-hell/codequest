import type { Course } from '../lib/types';

export default {
  id: 'rust',
  title: 'Rust',
  tagline: 'Memory safety without a garbage collector: ownership, borrowing, types.',
  icon: 'cog-outline',
  color: '#CE422B',
  order: 4,
  units: [
    {
      id: 'rust-u1',
      title: 'The basics',
      lessons: [
        {
          id: 'rust-1-1',
          title: 'Variables',
          steps: [
            {
              type: 'learn',
              title: 'Welcome to Rust',
              text: `Rust is **as fast as C** but guarantees memory safety at compile time. The compiler is strict, but its error messages teach you a lot.

Variables are **immutable by default**; \`mut\` makes them changeable. The type is usually inferred (\`i32\` for an integer), but you can write it.`,
              code: `fn main() {
    let x = 5;          // immutable, type i32
    let mut total = 0;  // changeable
    total += x;
    let pi: f64 = 3.14;
    println!("{total} {pi}");
}`,
            },
            {
              type: 'choice',
              prompt: 'Does this code compile?',
              code: `let x = 5;
x = 6;`,
              options: ['No: x is immutable by default', 'Yes', 'No: the type is missing'],
              answer: 0,
              explanation: 'In Rust, variables are immutable by default.',
            },
            {
              type: 'choice',
              prompt: 'Which keyword makes a variable changeable?',
              options: ['mut', 'var', 'let!', 'dyn'],
              answer: 0,
              explanation: 'let mut x = 5; then allows x = 6;.',
            },
            {
              type: 'learn',
              title: 'Shadowing',
              text: 'Declaring a variable again with `let` creates a **new** variable that hides the old one. Handy to transform a value, even into another type.',
              code: `let input = "42";
let input: i32 = input.parse().unwrap();`,
            },
            {
              type: 'choice',
              prompt: 'What does this code print?',
              code: `let x = 5;
let x = x * 2;
println!("{x}");`,
              options: ['10', '5', 'Compile error'],
              answer: 0,
              explanation: 'This is shadowing: a new let creates a new variable that hides the old one.',
            },
            {
              type: 'choice',
              prompt: 'What is the default integer type?',
              options: ['i32', 'i64', 'usize', 'u8'],
              answer: 0,
              explanation: 'Without an annotation, an integer literal is an i32.',
            },
          ],
        },
        {
          id: 'rust-1-2',
          title: 'Functions and control flow',
          steps: [
            {
              type: 'learn',
              title: 'Functions and expressions',
              text: 'Parameter and return types are required. In Rust almost everything is an **expression**: the last line of a block, **without a semicolon**, is its value. The same goes for `if`.',
              code: `fn sign(n: i32) -> &'static str {
    if n >= 0 { "positive" } else { "negative" }
}
for i in 1..=3 {   // 1, 2, 3 (..= includes the end)
    println!("{i}");
}`,
            },
            {
              type: 'choice',
              prompt: 'Why is there no return?',
              code: `fn square(n: i32) -> i32 {
    n * n
}`,
              options: ['The last expression, without ;, is the returned value', 'It is an error', 'Rust always returns 0'],
              answer: 0,
              explanation: 'A block evaluates to its last expression. return is mostly used to exit early.',
            },
            {
              type: 'choice',
              prompt: 'Why does this code not compile?',
              code: `fn five() -> i32 {
    5;
}`,
              options: ['The ; turns 5 into a statement: the function returns ()', '5 is not an i32', 'pub is missing'],
              answer: 0,
              explanation: 'The compiler expects an i32 but finds () (the unit type).',
            },
            {
              type: 'choice',
              prompt: 'What does this code print?',
              code: `let n = 7;
let s = if n % 2 == 0 { "even" } else { "odd" };
println!("{s}");`,
              options: ['odd', 'even', 'Error: if is not an expression'],
              answer: 0,
              explanation: 'if is an expression in Rust: it can produce a value.',
            },
            {
              type: 'choice',
              prompt: 'What does this code print?',
              code: `for i in 0..3 {
    print!("{i} ");
}`,
              options: ['0 1 2', '0 1 2 3', '1 2 3'],
              answer: 0,
              explanation: '0..3 excludes the end. To include it: 0..=3.',
            },
            {
              type: 'order',
              prompt: 'Print the numbers from 1 to 3.',
              options: ['fn main() {', '    for i in 1..=3 {', '        println!("{i}");', '    }', '}'],
              explanation: '1..=3 is an inclusive range.',
            },
          ],
        },
        {
          id: 'rust-1-3',
          title: 'Ownership',
          steps: [
            {
              type: 'learn',
              title: 'Ownership',
              text: `This is Rust's central idea, and it replaces the garbage collector:

- every value has **a single owner**;
- when the owner goes out of scope, the value is **freed**;
- \`let b = a;\` **moves** a \`String\`: \`a\` can no longer be used.

Simple types (integers, booleans…) implement \`Copy\`: they are copied instead of moved.`,
              code: `let a = String::from("hello");
let b = a;            // a is moved into b
// println!("{a}");   // error: a is no longer valid
let c = b.clone();    // explicit copy
let n = 5;
let m = n;            // i32 is Copy: n stays valid`,
            },
            {
              type: 'choice',
              prompt: 'Does this code compile?',
              code: `let a = String::from("hi");
let b = a;
println!("{a}");`,
              options: ['No: a was moved into b', 'Yes', 'Yes, but it prints an empty string'],
              answer: 0,
              explanation: 'The String now belongs to b: a can no longer be used.',
            },
            {
              type: 'choice',
              prompt: 'And this one?',
              code: `let a = 5;
let b = a;
println!("{a}");`,
              options: ['Yes: i32 implements Copy', 'No: a was moved', 'No: b is unused'],
              answer: 0,
              explanation: 'Simple types (integers, bool, char…) are copied instead of moved.',
            },
            {
              type: 'choice',
              prompt: 'How many owners can a value have at once?',
              options: ['Just one', 'Two', 'As many as you like'],
              answer: 0,
              explanation: 'That is the basic ownership rule. Rc and Arc allow explicit sharing.',
            },
            {
              type: 'choice',
              prompt: 'What happens when the owner goes out of scope?',
              options: ['The value is freed automatically (drop)', 'The garbage collector frees it later', 'You must call free()', 'Nothing: memory leak'],
              answer: 0,
              explanation: 'Rust has no garbage collector: memory is freed at the end of the scope.',
            },
          ],
        },
      ],
    },
    {
      id: 'rust-u2',
      title: 'Borrowing and types',
      lessons: [
        {
          id: 'rust-2-1',
          title: 'References',
          steps: [
            {
              type: 'learn',
              title: 'Borrowing with &',
              text: `To use a value without taking ownership, you **borrow** it with a reference:

- \`&T\`: read-only, as many as you like at the same time;
- \`&mut T\`: changes allowed, **only one at a time** and no \`&\` alongside it.

These rules prevent concurrency bugs at compile time.`,
              code: `fn length(s: &str) -> usize { s.len() }
fn shout(s: &mut String) { s.push('!'); }

let mut msg = String::from("hey");
println!("{}", length(&msg));
shout(&mut msg);`,
            },
            {
              type: 'choice',
              prompt: 'What does &String mean in this signature?',
              code: `fn size(s: &String) -> usize {
    s.len()
}`,
              options: ['A read-only borrow, without taking ownership', 'A copy of the String', 'A mutable pointer', 'An optional String'],
              answer: 0,
              explanation: 'The caller keeps its String. In practice, &str is preferred because it is more general.',
            },
            {
              type: 'choice',
              prompt: 'What is the borrowing rule?',
              options: [
                'Either one &mut reference, or several &, never both at once',
                'As many &mut as you like',
                'Only one reference in total',
                'No references inside a function',
              ],
              answer: 0,
              explanation: 'This rule prevents data races at compile time.',
            },
            {
              type: 'choice',
              prompt: 'Does this code compile?',
              code: `let mut s = String::from("a");
let r1 = &mut s;
let r2 = &mut s;
println!("{r1} {r2}");`,
              options: ['No: two mutable borrows at the same time', 'Yes', 'No: s is not mut'],
              answer: 0,
              explanation: 'r1 is still in use when r2 is created: that is not allowed.',
            },
            {
              type: 'choice',
              prompt: 'How do you call this function?',
              code: `fn shout(s: &mut String) {
    s.push_str("!");
}`,
              options: ['let mut s = String::new(); shout(&mut s);', 'let s = String::new(); shout(&s);', 'shout(String::new());'],
              answer: 0,
              explanation: 'You need a mut variable and must pass &mut explicitly.',
            },
          ],
        },
        {
          id: 'rust-2-2',
          title: 'Structs and enums',
          steps: [
            {
              type: 'learn',
              title: 'Structs, enums and match',
              text: `A \`struct\` groups fields; its methods go in an \`impl\` block. An \`enum\` lists variants, possibly carrying data. \`match\` handles each case, and the compiler checks that **none is forgotten**.

\`Option<T>\` (\`Some(v)\` or \`None\`) replaces \`null\`.`,
              code: `enum Shape { Circle(f64), Square(f64) }

fn area(s: &Shape) -> f64 {
    match s {
        Shape::Circle(r) => 3.14 * r * r,
        Shape::Square(c) => c * c,
    }
}`,
            },
            {
              type: 'order',
              prompt: 'Rebuild a struct with a method.',
              options: [
                'struct Point { x: i32, y: i32 }',
                'impl Point {',
                '    fn sum(&self) -> i32 {',
                '        self.x + self.y',
                '    }',
                '}',
              ],
              explanation: 'Methods are defined in an impl block; &self borrows the instance.',
            },
            {
              type: 'choice',
              prompt: 'What does Option<T> replace?',
              options: ['null: a value is Some(v) or None', 'Exceptions', 'Loops', 'Generics'],
              answer: 0,
              explanation: 'Rust has no null: the compiler forces you to handle the None case.',
            },
            {
              type: 'choice',
              prompt: 'What happens if a match does not cover every case?',
              options: ['Compile error', 'Panic at run time', 'The missing case is ignored'],
              answer: 0,
              explanation: 'match must be exhaustive. _ => … acts as the default case.',
            },
            {
              type: 'choice',
              prompt: 'What does this match return for Light::Amber?',
              code: `enum Light { Red, Amber, Green }
fn action(l: Light) -> &'static str {
    match l {
        Light::Green => "go",
        _ => "stop",
    }
}`,
              options: ['stop', 'go', 'Compile error'],
              answer: 0,
              explanation: '_ catches every case not listed (here Red and Amber).',
            },
          ],
        },
        {
          id: 'rust-2-3',
          title: 'Error handling',
          steps: [
            {
              type: 'learn',
              title: 'Result and ?',
              text: 'An operation that can fail returns `Result<T, E>`: `Ok(value)` or `Err(error)`. The `?` operator returns the error to the caller, otherwise it extracts the value. `unwrap()` makes the program **panic** on error: avoid it outside tests.',
              code: `use std::fs;

fn read_number(path: &str) -> Result<i32, Box<dyn std::error::Error>> {
    let text = fs::read_to_string(path)?;
    let n = text.trim().parse::<i32>()?;
    Ok(n)
}`,
            },
            {
              type: 'choice',
              prompt: 'What does a Result<T, E> hold?',
              options: ['Ok(value) or Err(error)', 'Some(value) or None', 'A value and an error at the same time', 'A boolean'],
              answer: 0,
              explanation: 'Result represents an operation that can fail.',
            },
            {
              type: 'choice',
              prompt: 'What does the ? operator do on a Result?',
              options: ['If Err, returns the error to the caller; otherwise extracts the value', 'Ignores the error', 'Makes the program panic', 'Converts to Option'],
              answer: 0,
              explanation: '? only works in a function that itself returns a Result (or an Option).',
            },
            {
              type: 'choice',
              prompt: 'What does parse_double("abc") return?',
              code: `fn parse_double(s: &str) -> Result<i32, std::num::ParseIntError> {
    let n = s.parse::<i32>()?;
    Ok(n * 2)
}`,
              options: ['An Err with the parsing error', 'Ok(0)', 'The program panics', 'None'],
              answer: 0,
              explanation: '"abc" is not a number: ? returns the Err right away, Ok(n * 2) is never reached.',
            },
            {
              type: 'choice',
              prompt: 'Why avoid unwrap() in production code?',
              options: ['It makes the program panic if the value is Err or None', 'It is slow', 'It copies the value', 'It is deprecated'],
              answer: 0,
              explanation: 'Prefer ?, match, or expect("clear message") when failure truly cannot happen.',
            },
          ],
        },
      ],
    },
    {
      id: 'rust-u3',
      title: 'Collections',
      lessons: [
        {
          id: 'rust-3-1',
          title: 'Vec, String and HashMap',
          steps: [
            {
              type: 'learn',
              title: 'Vectors',
              text: `\`Vec<T>\` is a growable list stored on the heap. \`v.push(x)\` appends, \`v[i]\` reads (and panics if \`i\` is out of bounds), \`v.get(i)\` returns an \`Option\` without panicking.

Loop with \`for x in &v\` (borrow) or \`for x in &mut v\` to change items.`,
              code: `let mut v = vec![1, 2, 3];
v.push(4);
for x in &mut v {
    *x *= 10;
}
println!("{:?} {:?}", v.get(1), v.get(99)); // Some(20) None`,
            },
            {
              type: 'learn',
              title: 'Hash maps',
              text: `\`HashMap<K, V>\` maps keys to values (like a JavaScript object or a Python dict). Import it with \`use std::collections::HashMap;\`.

\`entry(key).or_insert(default)\` returns a mutable reference to the value, creating it if needed: ideal for counting.`,
              code: `use std::collections::HashMap;

let mut scores = HashMap::new();
scores.insert(String::from("Blue"), 10);
*scores.entry(String::from("Red")).or_insert(0) += 5;
println!("{:?}", scores.get("Blue")); // Some(10)`,
            },
            {
              type: 'choice',
              prompt: 'What does v.get(10) return on a vector of 3 items?',
              options: ['None', 'The program panics', '0', 'A compile error'],
              answer: 0,
              explanation: 'get returns an Option: None if the index does not exist. v[10] is what would panic.',
            },
            {
              type: 'choice',
              prompt: 'Why does this code not compile?',
              code: `let mut v = vec![1, 2, 3];
let first = &v[0];
v.push(4);
println!("{first}");`,
              options: [
                'push borrows v mutably while first still borrows it',
                'first is not mutable',
                'push does not exist on Vec',
              ],
              answer: 0,
              explanation: 'push may move the vector in memory: the reference first would become invalid. The compiler forbids it.',
            },
          ],
        },
      ],
    },
  ],
  resources: [
    { title: 'The Rust Programming Language (the book)', url: 'https://doc.rust-lang.org/book/' },
    { title: 'Rustlings – small exercises', url: 'https://github.com/rust-lang/rustlings' },
    { title: 'Rust by Example', url: 'https://doc.rust-lang.org/rust-by-example/' },
  ],
} satisfies Course;
