import type { Course } from '../lib/types';

// Follows the chapters of "The Rust Programming Language" (the Rust Book), in its order and with its classic
// examples (guessing game, Rectangle, Coin, IpAddr, cons list…); explanations written for this app.
export default {
  id: 'rust',
  title: 'Rust',
  tagline: 'Memory safety without a garbage collector: ownership, borrowing, traits, iterators, threads.',
  icon: 'cog-outline',
  color: '#CE422B',
  order: 4,
  units: [
    {
      id: 'rust-u1',
      title: 'Common programming concepts',
      lessons: [
        {
          id: 'rust-1-1',
          title: 'Variables and mutability',
          steps: [
            {
              type: 'learn',
              title: 'Why Rust',
              text: `Rust is a systems language: as fast as C and C++, with no garbage collector, yet it guarantees **memory safety** and **no data races**. The trick is that the compiler checks, before the program ever runs, rules about who owns each piece of memory.

The price is a strict compiler. The reward: whole families of bugs (use after free, null pointers, races between threads) cannot happen in safe Rust, and the error messages are written to teach you how to fix your code.

A Rust program starts in \`fn main()\`. \`println!\` (with a \`!\`: it is a **macro**) prints a line; \`{}\` or \`{name}\` in the text are placeholders.`,
              code: `fn main() {
    let name = "Ferris";
    println!("Hello, {name}!");
    println!("1 + 2 = {}", 1 + 2);
}`,
            },
            {
              type: 'learn',
              title: 'Immutable by default',
              text: `\`let\` creates a variable, and it is **immutable**: once a value is bound to the name, it cannot change. Trying to assign again is a compile error (\`cannot assign twice to immutable variable\`).

This default makes code easier to reason about: if a value should not change, the compiler guarantees it never does. When it must change, say so with \`mut\`: it also tells readers "watch this one".`,
              code: `fn main() {
    let x = 5;
    // x = 6;        // error: cannot assign twice
    let mut y = 5;
    y = 6;           // fine: y is mutable
    println!("{x} {y}");
}`,
            },
            {
              type: 'learn',
              title: 'Constants',
              text: `A **constant** is declared with \`const\`, in UPPER_SNAKE_CASE, and its **type must be written**. Unlike variables:

- it can never be \`mut\`;
- it must be computable at compile time;
- it can be declared anywhere, including outside functions, and is valid for the whole program.

Use constants for values with a meaning in your domain, like \`const MAX_POINTS: u32 = 100_000;\`.`,
              code: `const THREE_HOURS_IN_SECONDS: u32 = 60 * 60 * 3;`,
            },
            {
              type: 'learn',
              title: 'Shadowing',
              text: `Declaring a **new** variable with the same name, with \`let\` again, **shadows** the first one: from then on, the name refers to the new value. Shadowing in an inner block \`{ }\` ends with the block.

It differs from \`mut\`: each \`let\` creates a fresh variable, which can even have a **different type**. Typical use: transform a value step by step and keep one good name, like \`spaces\` (a string) becoming \`spaces\` (a number).`,
              code: `fn main() {
    let x = 5;
    let x = x + 1;       // 6
    {
        let x = x * 2;   // 12, only in this block
        println!("inner: {x}");
    }
    println!("outer: {x}");  // 6

    let spaces = "   ";
    let spaces = spaces.len();  // now a usize
}`,
            },
            {
              type: 'choice',
              prompt: 'Does this code compile?',
              code: `let x = 5;
x = 6;`,
              options: ['No: x is immutable by default', 'Yes', 'No: the type is missing'],
              answer: 0,
              explanation: 'Variables are immutable unless declared with let mut.',
            },
            {
              type: 'choice',
              prompt: 'What does this code print?',
              code: `let x = 5;
let x = x * 2;
{
    let x = 0;
}
println!("{x}");`,
              options: ['10', '0', '5'],
              answer: 0,
              explanation: 'The inner x = 0 only exists in its block; outside, x is the shadowed value 10.',
            },
            {
              type: 'choice',
              prompt: 'Why does this fail, while shadowing would work?',
              code: `let mut spaces = "   ";
spaces = spaces.len();`,
              options: [
                'mut lets the value change but not its type',
                'len() does not exist on strings',
                'spaces must be a constant',
              ],
              answer: 0,
              explanation: 'A mutable variable keeps its type (&str here). let spaces = spaces.len(); creates a new variable of type usize.',
            },
          ],
        },
        {
          id: 'rust-1-4',
          title: 'Data types',
          steps: [
            {
              type: 'learn',
              title: 'Statically typed',
              text: `Every value in Rust has a type known at **compile time**. The compiler usually **infers** it, but when several types are possible you must write it, as in \`let guess: u32 = "42".parse().expect("Not a number!");\`.

Types come in two groups: **scalar** (one value: integers, floats, booleans, characters) and **compound** (several values: tuples, arrays).`,
            },
            {
              type: 'learn',
              title: 'Integers',
              text: `Integer types say their size in bits and whether they are signed:

- \`i8 i16 i32 i64 i128\`: signed (negative allowed);
- \`u8 u16 u32 u64 u128\`: unsigned (0 and up);
- \`isize\` / \`usize\`: the size of a pointer, used for indexes and lengths.

The default is \`i32\`. Literals can be written \`98_222\`, \`0xff\`, \`0o77\`, \`0b1111_0000\` or \`b'A'\` (a byte).

**Overflow**: a \`u8\` holds 0 to 255. In debug builds, going past it **panics**; in release builds it wraps around silently. To choose the behavior explicitly, use \`wrapping_add\`, \`checked_add\` (returns an \`Option\`), \`overflowing_add\` or \`saturating_add\`.`,
              code: `let big: u8 = 250;
assert_eq!(big.checked_add(10), None);       // would overflow
assert_eq!(big.saturating_add(10), 255);     // stops at the max
assert_eq!(big.wrapping_add(10), 4);         // wraps around`,
            },
            {
              type: 'learn',
              title: 'Floats, booleans and characters',
              text: `- **floats**: \`f64\` (default, double precision) and \`f32\`;
- arithmetic: \`+ - * / %\`; integer division **truncates** toward zero (\`-5 / 3\` is \`-1\`);
- **bool**: \`true\` / \`false\`, one byte;
- **char**: single quotes, \`'z'\`, \`'ℤ'\`, \`'😻'\`. A \`char\` is 4 bytes and holds any Unicode scalar value, not just ASCII. Strings use double quotes.`,
              code: `let x = 2.0;          // f64
let quotient = 56.7 / 32.2;
let truncated = -5 / 3;  // -1
let heart_eyed_cat = '😻';`,
            },
            {
              type: 'learn',
              title: 'Tuples and arrays',
              text: `A **tuple** groups values of **different types**, with a fixed length: \`let tup: (i32, f64, u8) = (500, 6.4, 1);\`. Read it by **destructuring** (\`let (x, y, z) = tup;\`) or by index (\`tup.0\`). The empty tuple \`()\` is called **unit**: the value of expressions that return nothing.

An **array** holds values of the **same type**, with a fixed length known at compile time: \`[1, 2, 3, 4, 5]\`, typed \`[i32; 5]\`. \`[3; 5]\` is five 3s. Read with \`a[0]\`. An index past the end makes the program **panic** at run time instead of reading random memory: that is memory safety in action.

Need a list that grows? That is a \`Vec\` (chapter 8).`,
              code: `let tup = (500, 6.4, 1);
let (x, y, z) = tup;
let five_hundred = tup.0;

let months = ["January", "February", "March"];
let first = months[0];
let zeros = [0; 10];   // ten zeros`,
            },
            {
              type: 'choice',
              prompt: 'What is the type of let t = (1, 2.0, \'a\');?',
              options: ['(i32, f64, char)', '[i32; 3]', '(i64, f32, &str)'],
              answer: 0,
              explanation: 'Defaults: i32 for integers, f64 for floats; single quotes make a char.',
            },
            {
              type: 'choice',
              prompt: 'A program reads a[10] on an array of 5 items. What happens?',
              options: ['It panics with "index out of bounds" at run time', 'It reads whatever is in memory', 'It returns 0'],
              answer: 0,
              explanation: 'Rust checks every index: invalid memory access is turned into a clean, immediate crash.',
            },
            {
              type: 'input',
              prompt: 'What is the largest value a u8 can hold?',
              answers: ['255'],
              explanation: '8 bits: 2⁸ − 1 = 255. An i8 goes from −128 to 127.',
            },
          ],
        },
        {
          id: 'rust-1-2',
          title: 'Functions and control flow',
          steps: [
            {
              type: 'learn',
              title: 'Functions and parameters',
              text: `Functions are declared with \`fn\`, named in snake_case, and can be defined in any order. Each **parameter must have its type**: it is a deliberate choice, so the compiler never has to guess and can give precise errors.

The return type comes after \`->\`.`,
              code: `fn main() {
    print_labeled_measurement(5, 'h');
}

fn print_labeled_measurement(value: i32, unit_label: char) {
    println!("The measurement is: {value}{unit_label}");
}`,
            },
            {
              type: 'learn',
              title: 'Statements and expressions',
              text: `This distinction is central in Rust:

- a **statement** performs an action and returns no value: \`let y = 6;\`, a function definition;
- an **expression** evaluates to a value: \`5 + 6\`, a function call, a block \`{ }\`, \`if\`, \`match\`.

A block's value is its **last expression, without a semicolon**. Adding \`;\` turns it into a statement, and the block then returns \`()\`.

So a function returns the value of its last expression; \`return\` is only needed to leave early.`,
              code: `fn plus_one(x: i32) -> i32 {
    x + 1          // no semicolon: this is the return value
}

let y = {
    let x = 3;
    x + 1          // the block evaluates to 4
};`,
            },
            {
              type: 'choice',
              prompt: 'This function fails with "mismatched types: expected i32, found ()". Why?',
              code: `fn plus_one(x: i32) -> i32 {
    x + 1;
}`,
              options: [
                'The semicolon makes x + 1 a statement, so the function returns ()',
                'i32 cannot be added to 1',
                'return is mandatory in Rust',
              ],
              answer: 0,
              explanation: 'Remove the semicolon and the expression becomes the return value. The compiler even suggests it.',
            },
            {
              type: 'learn',
              title: 'if is an expression',
              text: `The condition of \`if\` must be a **bool**: Rust never converts numbers to booleans (\`if number\` is an error, write \`if number != 0\`). Chain with \`else if\`; many branches usually read better as a \`match\`.

Since \`if\` is an expression, it can produce a value: \`let number = if condition { 5 } else { 6 };\`. Both branches must then have the **same type**.

Comments start with \`//\`; Rust also has documentation comments \`///\`.`,
              code: `let number = 6;
if number % 4 == 0 {
    println!("divisible by 4");
} else if number % 3 == 0 {
    println!("divisible by 3");
} else {
    println!("not divisible by 4 or 3");
}
let parity = if number % 2 == 0 { "even" } else { "odd" };`,
            },
            {
              type: 'learn',
              title: 'Loops: loop, while, for',
              text: `- \`loop\` repeats forever until \`break\`. \`break value\` makes the loop return a value, handy to retry an operation;
- **loop labels** like \`'outer: loop\` let \`break 'outer\` leave an outer loop from an inner one;
- \`while condition\` loops while the condition holds;
- \`for element in collection\` is the safest and most common: no index to get wrong. \`for n in (1..4).rev()\` counts down 3, 2, 1.`,
              code: `let mut counter = 0;
let result = loop {
    counter += 1;
    if counter == 10 {
        break counter * 2;   // the loop evaluates to 20
    }
};

let a = [10, 20, 30];
for element in a {
    println!("{element}");
}
for number in (1..4).rev() {
    println!("{number}!");
}
println!("LIFTOFF!");`,
            },
            {
              type: 'choice',
              prompt: 'Why prefer for over while with an index to go through an array?',
              options: [
                'No index to get wrong (no panic from a bad bound) and no bound check each turn',
                'while does not exist in Rust',
                'for is the only loop that can break',
              ],
              answer: 0,
              explanation: 'If the array length changes, a for loop stays correct automatically.',
            },
          ],
        },
        {
          id: 'rust-1-5',
          title: 'Project: guessing game',
          steps: [
            {
              type: 'learn',
              title: 'The program',
              text: `The book's first project: the program picks a secret number between 1 and 100, the player types guesses, and the program says "Too small!", "Too big!" or "You win!".

It shows the everyday tools of Rust together: \`let mut\`, reading input into a \`String\`, \`Result\` for operations that can fail, an external **crate** (\`rand\`, added in \`Cargo.toml\`), \`match\` and a \`loop\`.`,
              code: `use rand::Rng;
use std::cmp::Ordering;
use std::io;

fn main() {
    let secret_number = rand::thread_rng().gen_range(1..=100);
    loop {
        println!("Please input your guess.");
        let mut guess = String::new();
        io::stdin().read_line(&mut guess).expect("Failed to read line");

        let guess: u32 = match guess.trim().parse() {
            Ok(num) => num,
            Err(_) => continue,
        };

        match guess.cmp(&secret_number) {
            Ordering::Less => println!("Too small!"),
            Ordering::Greater => println!("Too big!"),
            Ordering::Equal => {
                println!("You win!");
                break;
            }
        }
    }
}`,
            },
            {
              type: 'learn',
              title: 'Reading the code',
              text: `- \`String::new()\` creates an empty, growable string; \`read_line(&mut guess)\` appends the typed line to it, through a **mutable reference**;
- \`read_line\` returns a \`Result\`: \`Ok\` or \`Err\`. \`.expect("…")\` crashes with that message on \`Err\`; ignoring a \`Result\` gives a compiler warning;
- the typed line ends with a newline: \`trim()\` removes it before \`parse()\`;
- \`let guess: u32 = …\` **shadows** the string with a number; the annotation tells \`parse\` which type to produce;
- \`cmp\` compares two values and returns an \`Ordering\`: \`Less\`, \`Greater\` or \`Equal\`, which \`match\` handles one by one;
- \`match\` on the \`parse\` result turns invalid input into \`continue\` (ask again) instead of a crash.

Cargo, Rust's build tool, creates the project (\`cargo new guessing_game\`), downloads crates, and builds and runs it (\`cargo run\`). \`Cargo.lock\` records the exact versions for reproducible builds.`,
            },
            {
              type: 'choice',
              prompt: 'Why call trim() before parse()?',
              options: [
                'The line read includes the newline from Enter, which is not a digit',
                'parse only accepts upper case',
                'trim converts the String into a number',
              ],
              answer: 0,
              explanation: '"5\\n".parse::<u32>() fails; "5".parse::<u32>() gives Ok(5).',
            },
            {
              type: 'order',
              prompt: 'Put the steps of one turn of the game in order:',
              options: [
                'let mut guess = String::new();',
                'io::stdin().read_line(&mut guess)',
                'let guess: u32 = guess.trim().parse()',
                'match guess.cmp(&secret_number)',
              ],
              explanation: 'Create the buffer, read into it, convert, compare.',
            },
          ],
        },
      ],
    },
    {
      id: 'rust-u2',
      title: 'Understanding ownership',
      lessons: [
        {
          id: 'rust-1-3',
          title: 'What is ownership?',
          steps: [
            {
              type: 'learn',
              title: 'Stack and heap',
              text: `Every program has to manage memory. Some languages use a **garbage collector** that looks for unused memory while the program runs; others make the programmer allocate and free memory by hand. Rust takes a third way: **ownership**, a set of rules checked by the compiler, at no run-time cost.

Two areas of memory matter:

- the **stack** stores values of known, fixed size, last in first out: very fast;
- the **heap** stores data whose size is unknown at compile time or can change: you ask for space, the allocator returns a **pointer**. Slower, and someone must free it exactly once.

Ownership exists to manage heap data: track who uses it, avoid duplicates, free it when nobody needs it.`,
            },
            {
              type: 'learn',
              title: 'The three rules',
              text: `1. Each value in Rust has an **owner** (a variable).
2. There can be only **one owner at a time**.
3. When the owner goes **out of scope**, the value is **dropped** (its memory is freed).

A **scope** is the range in which a variable is valid: from its declaration to the end of its block \`}\`. At that closing brace, Rust automatically calls \`drop\`, which frees the heap memory.`,
              code: `{
    let s = String::from("hello");   // s is valid from here
    // use s
}                                    // scope over: s is dropped`,
            },
            {
              type: 'learn',
              title: 'Move',
              text: `A \`String\` is three values on the stack (a pointer to the heap text, a length, a capacity) plus the text on the heap.

\`let s2 = s1;\` copies the three stack values, **not** the heap text. Two owners of the same heap memory would both try to free it (a **double free**). So Rust considers \`s1\` **no longer valid**: the value has **moved** into \`s2\`. Using \`s1\` afterwards is a compile error: \`borrow of moved value\`.

Rust never makes deep copies automatically, so assignments are always cheap.`,
              code: `let s1 = String::from("hello");
let s2 = s1;
// println!("{s1}");  // error: value borrowed here after move
println!("{s2}");`,
            },
            {
              type: 'learn',
              title: 'Clone and Copy',
              text: `To really duplicate heap data, ask for it: \`let s2 = s1.clone();\`. The visible \`clone\` reminds you that something possibly expensive happens.

Types stored entirely on the stack are cheap to copy, so they implement the **Copy** trait: assigning them copies the value and the original stays valid. That covers integers, floats, \`bool\`, \`char\`, and tuples or arrays made only of Copy types. A type that needs cleanup (like \`String\`) can never be Copy.`,
              code: `let x = 5;
let y = x;            // copy: x is still valid
let s1 = String::from("hi");
let s2 = s1.clone();  // deep copy: both valid
println!("{x} {y} {s1} {s2}");`,
            },
            {
              type: 'learn',
              title: 'Ownership and functions',
              text: `Passing a value to a function works like assignment: a \`String\` is **moved** into the function (and dropped at its end), while an \`i32\` is copied.

Returning a value moves ownership **out** to the caller. A function could take ownership and give it back in a tuple, but that is tedious: the next lesson's **references** let a function use a value without taking it.`,
              code: `fn main() {
    let s = String::from("hello");
    takes_ownership(s);         // s moves in
    // println!("{s}");         // error: s was moved
    let x = 5;
    makes_copy(x);              // x is copied
    println!("{x}");            // fine
}

fn takes_ownership(text: String) {
    println!("{text}");
}                               // text dropped here

fn makes_copy(n: i32) {
    println!("{n}");
}`,
            },
            {
              type: 'choice',
              prompt: 'What happens at let b = a; when a is a String?',
              options: ['Ownership moves to b; a can no longer be used', 'The heap text is copied', 'a and b share the value and both stay usable'],
              answer: 0,
              explanation: 'Only the pointer, length and capacity are copied, and a is invalidated to prevent a double free.',
            },
            {
              type: 'choice',
              prompt: 'Which type is Copy?',
              options: ['(i32, bool)', 'String', 'Vec<i32>'],
              answer: 0,
              explanation: 'A tuple of Copy types is Copy. String and Vec own heap memory.',
            },
          ],
        },
        {
          id: 'rust-2-1',
          title: 'References, borrowing and slices',
          steps: [
            {
              type: 'learn',
              title: 'References',
              text: `A **reference** \`&s\` points to a value **without owning it**. Creating one is called **borrowing**: like borrowing a book, you use it and give it back; the owner keeps it, and the value is not dropped when the reference goes away.

A function that only needs to read takes a reference: \`fn calculate_length(s: &String) -> usize\`, called with \`calculate_length(&s1)\`. \`s1\` remains usable after the call.

References are immutable by default: you cannot modify something you borrowed with \`&\`.`,
              code: `fn main() {
    let s1 = String::from("hello");
    let len = calculate_length(&s1);
    println!("The length of '{s1}' is {len}.");
}

fn calculate_length(s: &String) -> usize {
    s.len()
}`,
            },
            {
              type: 'learn',
              title: 'Mutable references',
              text: `To modify a borrowed value, the variable must be \`mut\`, and you pass \`&mut s\`.

The big restriction: while a **mutable reference** exists, there can be **no other reference** to that value, mutable or not. This prevents **data races** (two pointers using the same data at once, one of them writing, with no synchronization) at compile time.

A reference's scope ends at its **last use**, not at the end of the block, so this works: read with \`&\`, finish using those references, then take a \`&mut\`.`,
              code: `fn main() {
    let mut s = String::from("hello");
    change(&mut s);

    let r1 = &s;
    let r2 = &s;
    println!("{r1} and {r2}");   // last use of r1 and r2
    let r3 = &mut s;             // fine now
    r3.push('!');
}

fn change(some_string: &mut String) {
    some_string.push_str(", world");
}`,
            },
            {
              type: 'learn',
              title: 'No dangling references',
              text: `A **dangling pointer** points to memory that has been freed. Rust makes them impossible: a function cannot return a reference to a value it created, because that value is dropped at the end of the function. The compiler refuses (\`missing lifetime specifier\`), and the fix is to return the owned value itself (\`String\`, not \`&String\`).

**The rules of references:**

- at any time, either **one mutable** reference **or any number of immutable** ones;
- references must always be **valid**.`,
              code: `// fn dangle() -> &String {      // error
//     let s = String::from("hi");
//     &s                          // s is dropped here
// }
fn no_dangle() -> String {
    String::from("hi")             // ownership moves out
}`,
            },
            {
              type: 'learn',
              title: 'Slices',
              text: `A **slice** is a reference to a contiguous **part** of a collection. \`&s[0..5]\` is a **string slice** (\`&str\`) of the first five bytes; \`&s[..2]\`, \`&s[3..]\` and \`&s[..]\` are shortcuts.

The book's example: \`first_word\` returning an index would get out of sync if the string changed. Returning a slice ties the result to the string: while the slice is used, the borrow rules forbid clearing the string, and the compiler catches the bug.

String **literals** are slices (\`&str\`) pointing into the program binary. Write functions that take \`&str\` rather than \`&String\`: they then accept both. Arrays have slices too: \`&a[1..3]\` is a \`&[i32]\`.`,
              code: `fn first_word(s: &str) -> &str {
    let bytes = s.as_bytes();
    for (i, &item) in bytes.iter().enumerate() {
        if item == b' ' {
            return &s[0..i];
        }
    }
    &s[..]
}`,
            },
            {
              type: 'choice',
              prompt: 'Does this compile?',
              code: `let mut s = String::from("hi");
let r1 = &mut s;
let r2 = &mut s;
println!("{r1} {r2}");`,
              options: ['No: two mutable references used at the same time', 'Yes', 'No: s must not be mut'],
              answer: 0,
              explanation: 'Only one mutable borrow can be active at a time: that rule is what prevents data races.',
            },
            {
              type: 'choice',
              prompt: 'Why write fn f(s: &str) rather than fn f(s: &String)?',
              options: [
                '&str accepts String references and literals alike',
                '&str is faster to type',
                '&String cannot be read',
              ],
              answer: 0,
              explanation: 'A &String converts automatically to &str (deref coercion), so the more general signature costs nothing.',
            },
          ],
        },
      ],
    },
    {
      id: 'rust-u3',
      title: 'Structs and enums',
      lessons: [
        {
          id: 'rust-2-2',
          title: 'Structs and methods',
          steps: [
            {
              type: 'learn',
              title: 'Defining structs',
              text: `A **struct** groups related values under named **fields**: unlike a tuple, you do not depend on the order to know what each value means.

Create an **instance** by giving a value to every field, read with dot notation (\`user1.email\`). To change a field, the **whole** instance must be \`mut\`: Rust does not allow marking single fields as mutable.

Shortcuts:

- **field init shorthand**: when a variable has the field's name, write \`email\` instead of \`email: email\`;
- **struct update syntax**: \`..user1\` takes the remaining fields from another instance (this **moves** its non-Copy fields).`,
              code: `struct User {
    active: bool,
    username: String,
    email: String,
    sign_in_count: u64,
}

fn build_user(email: String, username: String) -> User {
    User { active: true, username, email, sign_in_count: 1 }
}

let user2 = User {
    email: String::from("another@example.com"),
    ..user1
};`,
            },
            {
              type: 'learn',
              title: 'Tuple structs and unit structs',
              text: `- A **tuple struct** has a name but unnamed fields: \`struct Color(i32, i32, i32);\` and \`struct Point(i32, i32, i32);\` are **different types**, even with the same fields, so you cannot pass a Color where a Point is expected.
- A **unit-like struct** has no field at all (\`struct AlwaysEqual;\`): useful to implement a trait on a type that holds no data.`,
              code: `struct Color(i32, i32, i32);
let black = Color(0, 0, 0);
let red_part = black.0;`,
            },
            {
              type: 'learn',
              title: 'An example: Rectangle',
              text: `The book refactors an area calculation three times:

1. two loose variables \`width\` and \`height\`: nothing says they belong together;
2. a tuple \`(30, 50)\`: grouped, but \`.0\` and \`.1\` do not say which is which;
3. a \`Rectangle\` struct with \`width\` and \`height\` fields: grouped **and** named.

To print a struct with \`{:?}\`, add \`#[derive(Debug)]\` above it. \`{:#?}\` pretty-prints, and the \`dbg!\` macro prints a value with its file and line, then returns it.`,
              code: `#[derive(Debug)]
struct Rectangle {
    width: u32,
    height: u32,
}

fn area(rectangle: &Rectangle) -> u32 {
    rectangle.width * rectangle.height
}

let rect1 = Rectangle { width: 30, height: 50 };
println!("{rect1:?} has area {}", area(&rect1));`,
            },
            {
              type: 'learn',
              title: 'Methods and associated functions',
              text: `**Methods** are functions defined in an \`impl\` block of the struct. Their first parameter is \`self\`:

- \`&self\`: reads the instance (the most common);
- \`&mut self\`: modifies it;
- \`self\`: takes ownership (rare: for methods that transform the value into something else).

Rust has **automatic referencing**: \`rect1.area()\` adds the \`&\` for you.

Functions in \`impl\` without \`self\` are **associated functions**, called with \`::\`: \`Rectangle::square(3)\`. \`String::from\` is one. They are often used as constructors, conventionally named \`new\`.`,
              code: `impl Rectangle {
    fn area(&self) -> u32 {
        self.width * self.height
    }

    fn can_hold(&self, other: &Rectangle) -> bool {
        self.width > other.width && self.height > other.height
    }

    fn square(size: u32) -> Self {
        Self { width: size, height: size }
    }
}`,
            },
            {
              type: 'choice',
              prompt: 'How do you call an associated function square defined in impl Rectangle?',
              options: ['Rectangle::square(3)', 'Rectangle.square(3)', 'square(Rectangle, 3)'],
              answer: 0,
              explanation: 'Associated functions belong to the type and are called with ::. Methods are called on an instance with a dot.',
            },
            {
              type: 'choice',
              prompt: 'Which first parameter lets a method change the struct\'s fields?',
              options: ['&mut self', '&self', 'self: &Self'],
              answer: 0,
              explanation: '&self only reads; &self and self: &Self are the same thing.',
            },
          ],
        },
        {
          id: 'rust-2-4',
          title: 'Enums and pattern matching',
          steps: [
            {
              type: 'learn',
              title: 'Enums',
              text: `An **enum** says a value is **one of a set of variants**. The book's example: an IP address is either V4 or V6, never both.

Each variant can **hold data**, and each a different kind: \`V4(u8, u8, u8, u8)\` and \`V6(String)\`. The variant name works like a constructor: \`IpAddr::V4(127, 0, 0, 1)\`. Enums can have methods in an \`impl\` block, like structs.`,
              code: `enum IpAddr {
    V4(u8, u8, u8, u8),
    V6(String),
}

enum Message {
    Quit,
    Move { x: i32, y: i32 },
    Write(String),
    ChangeColor(i32, i32, i32),
}

let home = IpAddr::V4(127, 0, 0, 1);
let loopback = IpAddr::V6(String::from("::1"));`,
            },
            {
              type: 'learn',
              title: 'Option instead of null',
              text: `Rust has no \`null\`. Its inventor called null his "billion-dollar mistake": using a null value as if it were a real one crashes programs everywhere.

Instead, a value that may be absent has the type \`Option<T>\`, an enum with two variants: \`Some(value)\` or \`None\`. An \`Option<i8>\` is **not** an \`i8\`: you cannot add it to a number until you have handled the \`None\` case. Everywhere a value is not an \`Option\`, you can safely assume it is present.`,
              code: `let some_number = Some(5);
let absent_number: Option<i32> = None;
// let sum = 5 + some_number;   // error: i32 + Option<i32>`,
            },
            {
              type: 'learn',
              title: 'match',
              text: `\`match\` compares a value against **patterns**, from top to bottom, and runs the code of the first one that fits. Like a coin-sorting machine: each coin falls into the first slot it fits.

- patterns can **bind** the data inside a variant: \`Coin::Quarter(state) => …\`;
- matches are **exhaustive**: forgetting a variant is a compile error (with \`Option\`, forgetting \`None\` is impossible);
- \`other =>\` catches every remaining value and names it; \`_ =>\` catches without binding; \`_ => ()\` does nothing.`,
              code: `enum Coin {
    Penny,
    Nickel,
    Dime,
    Quarter,
}

fn value_in_cents(coin: Coin) -> u8 {
    match coin {
        Coin::Penny => 1,
        Coin::Nickel => 5,
        Coin::Dime => 10,
        Coin::Quarter => 25,
    }
}`,
            },
            {
              type: 'learn',
              title: 'if let and let…else',
              text: `When only **one** pattern matters, \`match\` is verbose. \`if let Some(max) = config_max { … }\` runs the block only when the pattern matches, and can have an \`else\`.

\`let … else\` keeps the "happy path" flat: \`let Some(x) = value else { return None; };\` binds \`x\` for the rest of the function, and the \`else\` block must leave it (return, break, panic).

The trade-off: concise code, but you lose the exhaustiveness check of \`match\`.`,
              code: `let config_max = Some(3u8);
if let Some(max) = config_max {
    println!("The maximum is configured to be {max}");
}

fn describe(age: Option<u8>) -> Option<String> {
    let Some(a) = age else {
        return None;
    };
    Some(format!("{a} years old"))
}`,
            },
            {
              type: 'choice',
              prompt: 'A match on an enum with 4 variants handles only 3. What happens?',
              options: ['Compile error: non-exhaustive patterns', 'The 4th variant is ignored at run time', 'A warning only'],
              answer: 0,
              explanation: 'The compiler lists the missing variant. Add an arm or a _ catch-all.',
            },
            {
              type: 'choice',
              prompt: 'Why can\'t you write 5 + some_number when some_number is Some(5)?',
              options: [
                'Option<i32> is a different type from i32: the None case must be handled first',
                'Some values are read-only',
                'Integers cannot be added',
              ],
              answer: 0,
              explanation: 'That type difference is exactly what prevents null-pointer bugs.',
            },
          ],
        },
      ],
    },
    {
      id: 'rust-u4',
      title: 'Collections and errors',
      lessons: [
        {
          id: 'rust-3-1',
          title: 'Vectors, strings and hash maps',
          steps: [
            {
              type: 'learn',
              title: 'Vectors',
              text: `\`Vec<T>\` stores values of one type next to each other on the heap, and can grow.

- create: \`Vec::new()\` (type annotation needed if empty) or the macro \`vec![1, 2, 3]\`;
- add: \`v.push(5)\` (the vector must be \`mut\`);
- read: \`&v[2]\` **panics** if out of range; \`v.get(2)\` returns an \`Option<&T>\`, \`None\` if out of range;
- iterate: \`for i in &v\`, or \`for i in &mut v { *i += 50; }\` to modify (\`*\` dereferences).

Borrow rules apply: holding \`&v[0]\` and then calling \`v.push(6)\` fails, because pushing may **move** the whole vector to a bigger place, leaving the reference dangling. To store different types in one vector, wrap them in an enum.`,
              code: `let mut v = vec![100, 32, 57];
v.push(1);
let third: Option<&i32> = v.get(2);
for i in &mut v {
    *i += 50;
}`,
            },
            {
              type: 'learn',
              title: 'Strings are UTF-8',
              text: `\`String\` is a growable, owned, **UTF-8** text; \`&str\` is a borrowed slice of one.

- create: \`String::new()\`, \`String::from("hi")\`, \`"hi".to_string()\`;
- append: \`push_str("bar")\` (takes a \`&str\`), \`push('l')\` (one char);
- concatenate: \`s1 + &s2\` (moves \`s1\`, borrows \`s2\`), or more readable \`format!("{s1}-{s2}-{s3}")\` which takes nothing.

**No indexing**: \`s[0]\` does not compile. A character can take 1 to 4 bytes ("Здравствуйте" is 24 bytes for 12 letters), so an index into bytes might cut a letter in half, and Rust refuses to guess what you mean. Say it explicitly: \`.chars()\` for Unicode characters, \`.bytes()\` for raw bytes. Slicing \`&s[0..4]\` works, but panics if it does not fall on a character boundary.`,
              code: `let mut s = String::from("foo");
s.push_str("bar");
let s1 = String::from("tic");
let s2 = String::from("tac");
let game = format!("{s1}-{s2}-toe");
for c in "Зд".chars() {
    println!("{c}");
}`,
            },
            {
              type: 'learn',
              title: 'Hash maps',
              text: `\`HashMap<K, V>\` (import it with \`use std::collections::HashMap;\`) maps keys to values.

- insert: \`scores.insert(String::from("Blue"), 10)\` (inserting an owned \`String\` **moves** it into the map);
- read: \`scores.get("Blue")\` returns an \`Option<&V>\`; \`.copied().unwrap_or(0)\` gives a plain value with a default;
- iterate: \`for (key, value) in &scores\` (in no particular order);
- update: inserting again **overwrites**; \`entry(key).or_insert(0)\` inserts only if absent and returns a \`&mut V\` to update in place.

The default hashing function (SipHash) resists denial-of-service attacks; you can swap it for a faster one if needed.`,
              code: `use std::collections::HashMap;

let text = "hello world wonderful world";
let mut map = HashMap::new();
for word in text.split_whitespace() {
    let count = map.entry(word).or_insert(0);
    *count += 1;
}`,
            },
            {
              type: 'choice',
              prompt: 'Why doesn\'t let c = s[0]; compile for a String s?',
              options: [
                'Characters take a variable number of bytes in UTF-8, so a byte index is ambiguous',
                'Strings are always empty at first',
                'Indexing exists only for &str',
              ],
              answer: 0,
              explanation: 'Use s.chars().next() for the first character, or s.as_bytes()[0] for the first byte.',
            },
            {
              type: 'choice',
              prompt: 'v.get(10) on a vector of 3 elements returns…',
              options: ['None', 'A panic', '0'],
              answer: 0,
              explanation: '&v[10] would panic; get returns an Option so you can handle the missing value.',
            },
          ],
        },
        {
          id: 'rust-2-3',
          title: 'Error handling',
          steps: [
            {
              type: 'learn',
              title: 'Two kinds of errors',
              text: `Rust separates errors in two:

- **recoverable**: a file not found, bad user input. The caller should be told and decide: \`Result<T, E>\`;
- **unrecoverable**: a bug, like an index past the end. The program stops: \`panic!\`.

A panic prints a message, unwinds the stack (cleaning up each function's data) and quits. Set \`RUST_BACKTRACE=1\` to see the list of calls that led there: read it from the top until you reach your own files.`,
              code: `fn main() {
    let v = vec![1, 2, 3];
    v[99];   // panics: index out of bounds
}`,
            },
            {
              type: 'learn',
              title: 'Result',
              text: `\`Result<T, E>\` is an enum: \`Ok(T)\` with the value, or \`Err(E)\` with the error. \`File::open\` returns \`Result<File, std::io::Error>\`; you \`match\` on it, and can even match on \`error.kind()\` to react differently to "not found" and "permission denied".

Shortcuts when crashing is acceptable:

- \`.unwrap()\`: the value, or panic;
- \`.expect("why this should work")\`: the same with your message. In real code, prefer \`expect\` and explain the assumption.`,
              code: `use std::fs::File;

let greeting_file = match File::open("hello.txt") {
    Ok(file) => file,
    Err(error) => panic!("Problem opening the file: {error:?}"),
};`,
            },
            {
              type: 'learn',
              title: 'Propagating errors with ?',
              text: `Often a function should not decide what to do with an error, but pass it to its caller: **propagating**.

The \`?\` operator does that in one character: on \`Ok\`, it gives the value; on \`Err\`, it returns the error from the function immediately (converting it with \`From\` if the types differ).

\`?\` can only be used in a function whose return type fits: \`Result\` (or \`Option\` for \`?\` on Options). \`main\` itself may return \`Result<(), Box<dyn Error>>\`.`,
              code: `use std::fs::File;
use std::io::{self, Read};

fn read_username_from_file() -> Result<String, io::Error> {
    let mut username = String::new();
    File::open("hello.txt")?.read_to_string(&mut username)?;
    Ok(username)
}`,
            },
            {
              type: 'learn',
              title: 'To panic or not to panic',
              text: `Return \`Result\` by default: it leaves the choice to the caller. \`panic!\` is right when:

- in examples, prototypes and tests;
- you know more than the compiler (an input you have just validated, a hard-coded IP address);
- the program would otherwise be in a **bad state**: a broken assumption, invalid values that the rest of the code cannot handle.

A good pattern is to make invalid values **impossible to construct**: the book's \`Guess\` type has a \`Guess::new(value)\` that panics outside 1 to 100. Every function receiving a \`Guess\` can then rely on its range without checking again.`,
              code: `pub struct Guess {
    value: i32,
}

impl Guess {
    pub fn new(value: i32) -> Guess {
        if value < 1 || value > 100 {
            panic!("Guess value must be between 1 and 100, got {value}.");
        }
        Guess { value }
    }

    pub fn value(&self) -> i32 {
        self.value
    }
}`,
            },
            {
              type: 'choice',
              prompt: 'What does ? do on an Err value?',
              options: ['Returns the error from the current function immediately', 'Panics', 'Replaces it with a default value'],
              answer: 0,
              explanation: 'That is why ? only works in functions that return a Result (or an Option).',
            },
            {
              type: 'choice',
              prompt: 'A library function receives a file name typed by the user. Panic or Result?',
              options: ['Result: a missing file is expected and the caller decides', 'panic!: files should always exist', 'Neither: ignore the error'],
              answer: 0,
              explanation: 'Panics are for bugs and broken invariants, not for situations that can normally happen.',
            },
          ],
        },
      ],
    },
    {
      id: 'rust-u5',
      title: 'Generics, traits and lifetimes',
      lessons: [
        {
          id: 'rust-4-1',
          title: 'Generics and traits',
          steps: [
            {
              type: 'learn',
              title: 'Removing duplication with generics',
              text: `The book starts from two functions that find the largest item, one for \`i32\` and one for \`char\`, with identical bodies. A **generic** type parameter replaces the concrete type: \`fn largest<T>(list: &[T]) -> &T\`.

But this does not compile yet: comparing with \`>\` is not possible for **every** type T. You must restrict T to types that can be compared: \`T: PartialOrd\`. That restriction is a **trait bound**.

Generics also work in structs (\`struct Point<T> { x: T, y: T }\`), enums (\`Option<T>\`, \`Result<T, E>\`) and methods (\`impl<T> Point<T>\`).

No run-time cost: the compiler generates a specialized copy for each concrete type used (**monomorphization**).`,
              code: `fn largest<T: PartialOrd>(list: &[T]) -> &T {
    let mut largest = &list[0];
    for item in list {
        if item > largest {
            largest = item;
        }
    }
    largest
}

struct Point<T> {
    x: T,
    y: T,
}`,
            },
            {
              type: 'learn',
              title: 'Traits: shared behavior',
              text: `A **trait** defines behavior that several types can share, like an interface. The book's example: a \`Summary\` trait with a \`summarize\` method, implemented by a \`NewsArticle\` and a \`SocialPost\`.

- define: \`trait Summary { fn summarize(&self) -> String; }\`;
- implement: \`impl Summary for SocialPost { … }\`;
- a trait method can have a **default implementation**, used unless the type overrides it, and it can call other methods of the trait.

The **orphan rule**: you can implement a trait on a type only if the trait or the type is defined in your crate. You cannot implement \`Display\` for \`Vec<T>\` in your code: neither is yours.`,
              code: `pub trait Summary {
    fn summarize_author(&self) -> String;

    fn summarize(&self) -> String {
        format!("(Read more from {}...)", self.summarize_author())
    }
}

pub struct SocialPost {
    pub username: String,
    pub content: String,
}

impl Summary for SocialPost {
    fn summarize_author(&self) -> String {
        format!("@{}", self.username)
    }
}`,
            },
            {
              type: 'learn',
              title: 'Traits as parameters',
              text: `To accept "any type that implements Summary":

- \`fn notify(item: &impl Summary)\`: short form;
- \`fn notify<T: Summary>(item: &T)\`: trait bound syntax, needed when two parameters must have the **same** type;
- several bounds: \`T: Summary + Display\`;
- long bounds read better in a \`where\` clause after the signature.

\`-> impl Summary\` returns some type implementing the trait without naming it (it must still be a single concrete type). With bounds on an \`impl\` block, methods can exist only for types with certain traits: \`impl<T: Display + PartialOrd> Pair<T> { fn cmp_display(&self) … }\`.`,
              code: `use std::fmt::Display;

fn notify(item: &impl Summary) {
    println!("Breaking news! {}", item.summarize());
}

fn some_function<T, U>(t: &T, u: &U) -> i32
where
    T: Display + Clone,
    U: Clone + std::fmt::Debug,
{
    0
}`,
            },
            {
              type: 'choice',
              prompt: 'Why does fn largest<T>(list: &[T]) -> &T fail when it compares items with >?',
              options: [
                'Not every T can be compared: add the bound T: PartialOrd',
                'Generics cannot take slices',
                'The function must return T, not &T',
              ],
              answer: 0,
              explanation: 'The compiler checks the generic body once, for all possible T: you must promise the operations you use.',
            },
            {
              type: 'choice',
              prompt: 'Do generics slow down the program at run time?',
              options: [
                'No: the compiler generates a specialized version for each type used',
                'Yes: types are checked while running',
                'Only for structs',
              ],
              answer: 0,
              explanation: 'Monomorphization: the generated code is as fast as if you had written each version by hand.',
            },
          ],
        },
        {
          id: 'rust-4-2',
          title: 'Lifetimes',
          steps: [
            {
              type: 'learn',
              title: 'What lifetimes are for',
              text: `Every reference has a **lifetime**: the scope during which it is valid. The **borrow checker** compares lifetimes to make sure no reference outlives the data it points to. Most of the time they are inferred, like types.

They must be written when the compiler cannot tell how the lifetimes of parameters and result relate. The book's example: \`longest(x: &str, y: &str) -> &str\` returns one of its two arguments, but which one depends on the values at run time, so the compiler cannot know which input the result borrows from.`,
              code: `fn longest<'a>(x: &'a str, y: &'a str) -> &'a str {
    if x.len() > y.len() { x } else { y }
}`,
            },
            {
              type: 'learn',
              title: 'Annotation syntax',
              text: `Lifetime parameters start with an apostrophe, usually \`'a\`, and go after the \`&\`: \`&'a str\`, \`&'a mut i32\`.

Annotations **do not change** how long anything lives. They **describe relationships**: \`longest<'a>\` says "the result is valid as long as **both** arguments are valid", so the returned reference gets the **shorter** of the two lifetimes. Then, if you use the result after one of the strings is dropped, the compiler refuses.

A struct holding a reference needs one too: \`struct ImportantExcerpt<'a> { part: &'a str }\`: an instance cannot outlive the text it points into.`,
              code: `struct ImportantExcerpt<'a> {
    part: &'a str,
}

let novel = String::from("Call me Ishmael. Some years ago...");
let first_sentence = novel.split('.').next().unwrap();
let excerpt = ImportantExcerpt { part: first_sentence };`,
            },
            {
              type: 'learn',
              title: 'Elision rules',
              text: `Older Rust required lifetimes everywhere. Now three **elision rules** fill them in for common cases:

1. each reference parameter gets its own lifetime;
2. if there is exactly **one** input lifetime, it is given to all output references;
3. in methods, if one parameter is \`&self\` or \`&mut self\`, the output gets the lifetime of \`self\`.

That is why \`fn first_word(s: &str) -> &str\` needs no annotation, but \`longest\` (two inputs, no self) does.

The special lifetime \`'static\` means "valid for the whole program": all string literals are \`&'static str\`. When the compiler suggests \`'static\`, first check whether you are really trying to return a reference to something that will be dropped.`,
            },
            {
              type: 'choice',
              prompt: 'Why does fn first_word(s: &str) -> &str need no lifetime annotation?',
              options: [
                'One input reference: elision gives its lifetime to the output',
                'Functions never need lifetimes',
                'Because &str is always \'static',
              ],
              answer: 0,
              explanation: 'With two reference inputs and no self, the compiler cannot pick, so you annotate.',
            },
            {
              type: 'choice',
              prompt: 'What does &\'a in longest<\'a>(x: &\'a str, y: &\'a str) -> &\'a str guarantee?',
              options: [
                'The result is valid only while both x and y are valid',
                'x and y live forever',
                'The result is a copy of the longest string',
              ],
              answer: 0,
              explanation: 'The returned reference gets the shorter of the two lifetimes.',
            },
          ],
        },
      ],
    },
    {
      id: 'rust-u6',
      title: 'Closures, iterators, smart pointers and threads',
      lessons: [
        {
          id: 'rust-4-3',
          title: 'Closures and iterators',
          steps: [
            {
              type: 'learn',
              title: 'Closures',
              text: `A **closure** is an anonymous function you can store in a variable or pass as an argument: \`|x| x + 1\`. Unlike \`fn\`, it can **capture** values from the scope where it is defined.

The book's example: a T-shirt company gives away a shirt in the customer's favorite color if they have one, otherwise in the most stocked color: \`user_preference.unwrap_or_else(|| self.most_stocked())\`. The closure captures \`self\`.

Types of parameters and return are usually inferred, but fixed after the first use. A closure captures in the least demanding way it can: immutable borrow, mutable borrow, or by value. \`move\` forces taking ownership, needed when the closure outlives the scope (as with threads).`,
              code: `let list = vec![1, 2, 3];
let only_borrows = || println!("From closure: {list:?}");
only_borrows();

let mut count = 0;
let mut inc = || count += 1;   // borrows count mutably
inc();
inc();`,
            },
            {
              type: 'learn',
              title: 'Fn, FnMut, FnOnce',
              text: `Depending on what they do with captured values, closures implement one or more traits:

- \`FnOnce\`: can be called once (it may move captured values out). All closures are at least this;
- \`FnMut\`: can be called many times and may mutate what it captured;
- \`Fn\`: can be called many times without mutating anything.

Functions that take closures state what they need: \`unwrap_or_else\` takes an \`FnOnce\` (called at most once), \`sort_by_key\` an \`FnMut\` (called once per item).`,
              code: `let mut list = [
    (10, "a"),
    (3, "b"),
    (7, "c"),
];
list.sort_by_key(|item| item.0);`,
            },
            {
              type: 'learn',
              title: 'Iterators',
              text: `An **iterator** produces a sequence of items one at a time. Iterators are **lazy**: nothing happens until something consumes them.

Everything rests on the \`Iterator\` trait and its one required method, \`next\`, which returns \`Some(item)\` or \`None\` at the end.

- \`iter()\` yields references, \`into_iter()\` owned values, \`iter_mut()\` mutable references;
- **consuming adapters** use the iterator up: \`sum\`, \`collect\`, \`count\`;
- **iterator adapters** produce a new iterator: \`map\`, \`filter\`, \`zip\`, \`enumerate\`, \`rev\`, \`skip\`, \`take\`… Remember to consume them, or nothing runs.

Iterator chains compile to code as fast as hand-written loops: a **zero-cost abstraction**.`,
              code: `let v1 = vec![1, 2, 3];
let total: i32 = v1.iter().sum();
let v2: Vec<i32> = v1.iter().map(|x| x + 1).collect();

#[derive(PartialEq, Debug)]
struct Shoe {
    size: u32,
    style: String,
}

fn shoes_in_size(shoes: Vec<Shoe>, shoe_size: u32) -> Vec<Shoe> {
    shoes.into_iter().filter(|s| s.size == shoe_size).collect()
}`,
            },
            {
              type: 'choice',
              prompt: 'What does v.iter().map(|x| x * 2); do on its own?',
              options: ['Nothing: iterators are lazy until consumed', 'Doubles every item of v', 'Returns a Vec'],
              answer: 0,
              explanation: 'The compiler even warns: unused `Map` that must be used. Add .collect() or a for loop.',
            },
            {
              type: 'choice',
              prompt: 'Which method must a type implement to be an Iterator?',
              options: ['next', 'iter', 'collect'],
              answer: 0,
              explanation: 'All other methods (map, filter, sum…) have default implementations built on next.',
            },
          ],
        },
        {
          id: 'rust-5-1',
          title: 'Box and recursive types',
          steps: [
            {
              type: 'learn',
              title: 'Smart pointers',
              text: `A **smart pointer** is a struct that acts like a pointer and adds capabilities. \`String\` and \`Vec\` are smart pointers: they own heap memory and free it. They implement:

- \`Deref\`: so \`*p\` and method calls work through them;
- \`Drop\`: code that runs when they go out of scope.

The simplest is \`Box<T>\`: it puts a value on the **heap** and keeps a pointer on the stack. Use it when a type's size cannot be known at compile time, to move large data without copying, or to own a value through a trait (\`Box<dyn Trait>\`).`,
              code: `let b = Box::new(5);
println!("b = {b}");   // works like the value it points to`,
            },
            {
              type: 'learn',
              title: 'The cons list',
              text: `A **recursive type** contains a value of its own type. The book's example is the **cons list** from Lisp: each item holds a value and the rest of the list, ending with \`Nil\`.

\`enum List { Cons(i32, List), Nil }\` does not compile: to compute its size, Rust would need the size of a List, which contains a List, which contains a List… infinite.

A \`Box<List>\` has a known size (one pointer), so \`Cons(i32, Box<List>)\` works: the next item lives on the heap.`,
              code: `enum List {
    Cons(i32, Box<List>),
    Nil,
}

use List::{Cons, Nil};

let list = Cons(1, Box::new(Cons(2, Box::new(Cons(3, Box::new(Nil))))));`,
            },
            {
              type: 'choice',
              prompt: 'Why does enum List { Cons(i32, List), Nil } fail to compile?',
              options: [
                'Its size would be infinite: a List contains a List directly',
                'Enums cannot hold integers',
                'Nil is a reserved word',
              ],
              answer: 0,
              explanation: 'Box<List> breaks the cycle: the inner list is behind a fixed-size pointer.',
            },
          ],
        },
        {
          id: 'rust-5-2',
          title: 'Fearless concurrency',
          steps: [
            {
              type: 'learn',
              title: 'Threads',
              text: `\`thread::spawn\` runs a closure in a new **thread**, at the same time as the main one. It returns a \`JoinHandle\`; \`handle.join().unwrap()\` waits for the thread to finish (and gives its return value). If \`main\` ends, all threads stop, finished or not.

A spawned thread may outlive the variables of the function that created it, so its closure must own what it uses: \`thread::spawn(move || { … })\`. The ownership rules then stop you from using those values in the main thread too. Problems that would be hard-to-reproduce bugs elsewhere become compile errors here: the book calls this **fearless concurrency**.`,
              code: `use std::thread;

let v = vec![1, 2, 3];
let handle = thread::spawn(move || {
    println!("Here's a vector: {v:?}");
});
handle.join().unwrap();`,
            },
            {
              type: 'learn',
              title: 'Message passing',
              text: `"Do not communicate by sharing memory; share memory by communicating." A **channel** has a transmitter and a receiver: \`let (tx, rx) = mpsc::channel();\` (mpsc: multiple producer, single consumer).

- \`tx.send(value)\` moves the value into the channel: the sender cannot use it any more;
- \`rx.recv()\` waits for the next value; the receiver can also be used as an iterator, ending when all transmitters are dropped;
- \`tx.clone()\` gives another transmitter for another thread.`,
              code: `use std::sync::mpsc;
use std::thread;

let (tx, rx) = mpsc::channel();
thread::spawn(move || {
    tx.send(String::from("hi")).unwrap();
});
let received = rx.recv().unwrap();`,
            },
            {
              type: 'learn',
              title: 'Shared state: Mutex and Arc',
              text: `A \`Mutex<T>\` (mutual exclusion) lets only one thread access the data at a time. \`lock()\` waits for the lock and returns a guard; the lock is released automatically when the guard is dropped.

To share the mutex between threads, it needs several owners. \`Rc<T>\` is not thread-safe; its atomic version \`Arc<T>\` is. The pattern is \`Arc<Mutex<T>>\`: clone the \`Arc\` for each thread, lock the mutex to change the value.

The \`Send\` and \`Sync\` traits mark which types can move or be shared between threads, and the compiler checks them for you.`,
              code: `use std::sync::{Arc, Mutex};
use std::thread;

let counter = Arc::new(Mutex::new(0));
let mut handles = vec![];
for _ in 0..10 {
    let counter = Arc::clone(&counter);
    handles.push(thread::spawn(move || {
        *counter.lock().unwrap() += 1;
    }));
}
for handle in handles {
    handle.join().unwrap();
}`,
            },
            {
              type: 'choice',
              prompt: 'Why is move needed in thread::spawn(move || println!("{v:?}"))?',
              options: [
                'The thread may outlive v\'s scope, so it must own v',
                'Threads cannot read variables',
                'move makes the thread start faster',
              ],
              answer: 0,
              explanation: 'Without move, the closure would borrow v, and Rust cannot prove v lives long enough.',
            },
            {
              type: 'choice',
              prompt: 'Which combination shares a counter that several threads modify?',
              options: ['Arc<Mutex<i32>>', 'Rc<i32>', 'Box<i32>'],
              answer: 0,
              explanation: 'Arc for several owners across threads, Mutex for exclusive access when writing.',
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
    { title: 'The standard library documentation', url: 'https://doc.rust-lang.org/std/' },
  ],
} satisfies Course;
