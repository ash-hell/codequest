import type { Practice } from './index';

// Follows "The Rust Programming Language" (the Rust Book).
const BOOK = 'https://doc.rust-lang.org/book/';
const NOTE = `

The code is compiled on play.rust-lang.org (needs a connection). No \`main\` needed: the tests have one.`;

export default {
  'rust-1-1': {
    source: { title: 'The Rust Book – 3.1 Variables and Mutability', url: BOOK + 'ch03-01-variables-and-mutability.html' },
    practice: [
      {
        type: 'code', lang: 'rust',
        prompt: `An exercise suggested by the book: write \`to_fahrenheit(celsius: f64) -> f64\` that converts degrees Celsius to Fahrenheit (\`F = C × 9 / 5 + 32\`).${NOTE}`,
        starter: `fn to_fahrenheit(celsius: f64) -> f64 {
    0.0
}
`,
        tests: `fn main() {
    check((to_fahrenheit(100.0) - 212.0).abs() < 1e-9, "100 °C = 212 °F");
    check((to_fahrenheit(0.0) - 32.0).abs() < 1e-9, "0 °C = 32 °F");
    check((to_fahrenheit(-40.0) + 40.0).abs() < 1e-9, "-40 °C = -40 °F");
}`,
        concept: { title: 'Functions and floating-point numbers', text: 'A function declares the type of each parameter and its return type after `->`. The **last expression without `;`** is the returned value. Rust never mixes integers and floats: with an `f64`, write `2.0`, not `2`.', code: 'fn half(x: f64) -> f64 {\n    x / 2.0\n}' },
        hint: 'celsius * 9.0 / 5.0 + 32.0 as the last line, without a semicolon.',
        solution: `fn to_fahrenheit(celsius: f64) -> f64 {
    celsius * 9.0 / 5.0 + 32.0
}`,
        explanation: 'Rust does not mix integers and floats: 9 / 5 with an f64 would be a type error, hence 9.0 / 5.0.',
      },
      {
        type: 'code', lang: 'rust',
        prompt: `This code does not compile: run it and read the error (\`cannot assign twice to immutable variable\`). Fix it so that \`count_up()\` returns \`2\`.${NOTE}`,
        starter: `fn count_up() -> i32 {
    let count = 0;
    count += 1;
    count += 1;
    count
}
`,
        tests: `fn main() {
    check(count_up() == 2, "count_up() == 2");
}`,
        concept: { title: 'Immutable by default', text: 'In Rust, `let x = 0;` can never change. To allow changes, declare it with **`let mut`**. Making mutability explicit shows at a glance which values move.', code: 'let mut lives = 3;\nlives -= 1;' },
        hint: 'Declare the variable with let mut count = 0;',
        solution: `fn count_up() -> i32 {
    let mut count = 0;
    count += 1;
    count += 1;
    count
}`,
        explanation: 'The compiler even suggests the fix: “help: consider making this binding mutable: `mut count`”. Reading Rust errors to the end pays off.',
      },
    ],
  },
  'rust-1-2': {
    source: { title: 'The Rust Book – 3.5 Control Flow', url: BOOK + 'ch03-05-control-flow.html' },
    practice: [
      {
        type: 'code', lang: 'rust',
        prompt: `Another exercise from the book: write \`fibonacci(n: u32) -> u64\` that returns the n-th Fibonacci number (\`fibonacci(0) = 0\`, \`fibonacci(1) = 1\`, then each number is the sum of the previous two).${NOTE}`,
        starter: `fn fibonacci(n: u32) -> u64 {
    0
}
`,
        tests: `fn main() {
    check(fibonacci(0) == 0, "fibonacci(0) == 0");
    check(fibonacci(1) == 1, "fibonacci(1) == 1");
    check(fibonacci(10) == 55, "fibonacci(10) == 55");
    check(fibonacci(80) == 23416728348467685, "fibonacci(80) (fast: no naive recursion)");
}`,
        concept: { title: 'for loops and ranges', text: '`for i in 0..n` repeats `n` times (`0..n` excludes `n`, `0..=n` includes it). Use `_` when you don\'t need the counter. A tuple `let (mut a, mut b) = (0, 1);` declares two variables at once.', code: 'let mut total = 0;\nfor i in 1..=4 {\n    total += i; // 1 + 2 + 3 + 4\n}\nfor _ in 0..3 {\n    println!("hi");\n}' },
        hint: 'Keep two mutable variables (a = 0, b = 1) and move them forward n times in a for _ in 0..n loop; return a.',
        solution: `fn fibonacci(n: u32) -> u64 {
    let (mut a, mut b) = (0u64, 1u64);
    for _ in 0..n {
        let next = a + b;
        a = b;
        b = next;
    }
    a
}`,
        explanation: 'A loop with two variables is linear; the naive recursive version would recompute the same values billions of times for n = 80.',
      },
      {
        type: 'code', lang: 'rust',
        prompt: `Write \`classify(n: i32) -> &'static str\` that returns \`"negative"\`, \`"zero"\` or \`"positive"\`, using \`if\` **as an expression** (no \`return\`).${NOTE}`,
        starter: `fn classify(n: i32) -> &'static str {
    "zero"
}
`,
        tests: `fn main() {
    check(classify(-5) == "negative", "-5 → negative");
    check(classify(0) == "zero", "0 → zero");
    check(classify(42) == "positive", "42 → positive");
}`,
        concept: { title: 'if is an expression', text: 'In Rust, `if` produces a value: each branch ends with an expression without `;`, and all branches must have the same type. `else if` chains conditions.', code: 'let label = if score >= 50 {\n    "pass"\n} else if score >= 40 {\n    "retake"\n} else {\n    "fail"\n};' },
        hint: 'if n < 0 { "negative" } else if n == 0 { "zero" } else { "positive" } as the body of the function.',
        solution: `fn classify(n: i32) -> &'static str {
    if n < 0 {
        "negative"
    } else if n == 0 {
        "zero"
    } else {
        "positive"
    }
}`,
        explanation: "&'static str is the type of text written directly in the code: it lives as long as the program.",
      },
    ],
  },
  'rust-1-3': {
    source: { title: 'The Rust Book – 4.1 What Is Ownership?', url: BOOK + 'ch04-01-what-is-ownership.html' },
    practice: [
      {
        type: 'code', lang: 'rust',
        prompt: `This code **does not compile**: \`length(s)\` moves \`s\`, which can no longer be used afterwards. Run it to read the compiler error, then fix \`length\` so it **borrows** the string instead of taking ownership.${NOTE}`,
        starter: `fn length(s: String) -> usize {
    s.len()
}

fn demo() -> (String, usize) {
    let s = String::from("hello!!");
    let n = length(s);
    (s, n)
}
`,
        tests: `fn main() {
    let (s, n) = demo();
    check(s == "hello!!", "s can still be used");
    check(n == 7, "the length is 7");
}`,
        concept: { title: 'Passing by reference', text: 'Passing a `String` to a function **moves** it: the caller loses it. Taking a reference instead (`&str` or `&String`) only lends it. Call the function with `&s`.', code: 'fn shout(s: &str) -> String {\n    s.to_uppercase()\n}\nlet name = String::from("ada");\nlet loud = shout(&name); // name is still ours' },
        hint: 'The parameter becomes &str (or &String), and the call becomes length(&s).',
        solution: `fn length(s: &str) -> usize {
    s.len()
}

fn demo() -> (String, usize) {
    let s = String::from("hello!!");
    let n = length(&s);
    (s, n)
}`,
        explanation: '“value used here after move”: passing s by value moves it. A reference &s lends the string without transferring ownership.',
      },
      {
        type: 'code', lang: 'rust',
        prompt: `Write \`twice(s: String) -> (String, String)\` that returns **two** copies of the string. The starter does not compile because \`s\` would be moved twice.${NOTE}`,
        starter: `fn twice(s: String) -> (String, String) {
    (s, s)
}
`,
        tests: `fn main() {
    let (a, b) = twice(String::from("echo"));
    check(a == "echo" && b == "echo", "two copies of \\"echo\\"");
}`,
        concept: { title: 'clone', text: '`.clone()` makes a **deep copy** of a value: a new `String` with its own memory. It is explicit on purpose, so that expensive copies are visible in the code.', code: 'let a = String::from("hi");\nlet b = a.clone(); // a and b are both valid' },
        hint: '(s.clone(), s): clone first, then move the original.',
        solution: `fn twice(s: String) -> (String, String) {
    (s.clone(), s)
}`,
        explanation: 'The order matters: s.clone() borrows s, then s itself is moved into the tuple. (s, s.clone()) would not compile.',
      },
    ],
  },
  'rust-2-1': {
    source: { title: 'The Rust Book – 4.2 References and Borrowing', url: BOOK + 'ch04-02-references-and-borrowing.html' },
    practice: [
      {
        type: 'code', lang: 'rust',
        prompt: `Write \`shout(s: &mut String)\` that changes the string **in place**: it becomes uppercase and ends with \`!\`.

Example: \`"hello"\` becomes \`"HELLO!"\`.${NOTE}`,
        starter: `fn shout(s: &String) {
}
`,
        tests: `fn main() {
    let mut s = String::from("hello");
    shout(&mut s);
    check(s == "HELLO!", "\\"hello\\" becomes \\"HELLO!\\"");
}`,
        concept: { title: 'Mutable references', text: '`&mut T` lends a value **with permission to change it**. Inside, `*s = ...` replaces the whole value, and methods such as `push` change it. The caller must own a `mut` variable and pass `&mut`.', code: 'fn reset(s: &mut String) {\n    *s = String::from("new");\n    s.push(\'?\');\n}\nlet mut t = String::new();\nreset(&mut t);' },
        hint: 'The parameter must be &mut String. *s = s.to_uppercase(); replaces the content, then s.push(\'!\').',
        solution: `fn shout(s: &mut String) {
    *s = s.to_uppercase();
    s.push('!');
}`,
        explanation: 'A mutable reference &mut allows changes; there can be only one at a time, which rules out conflicting accesses.',
      },
      {
        type: 'code', lang: 'rust',
        prompt: `The book's classic: write \`first_word(s: &str) -> &str\` that returns the first word of a sentence (words are separated by spaces), or \`""\` for an empty string.${NOTE}`,
        starter: `fn first_word(s: &str) -> &str {
    s
}
`,
        tests: `fn main() {
    check(first_word("hello world") == "hello", "\\"hello world\\" → \\"hello\\"");
    check(first_word("rust") == "rust", "a single word");
    check(first_word("") == "", "empty string → \\"\\"");
}`,
        concept: { title: 'String slices', text: 'A `&str` is a **view** into a string, not a copy. `s.split_whitespace()` gives an iterator over the words; `.next()` takes the first one as an `Option`, and `.unwrap_or("")` provides a fallback for `None`.', code: 'let text = "red green blue";\nlet mut words = text.split_whitespace();\nlet first = words.next().unwrap_or("none"); // "red"' },
        hint: 's.split_whitespace().next().unwrap_or("")',
        solution: `fn first_word(s: &str) -> &str {
    s.split_whitespace().next().unwrap_or("")
}`,
        explanation: 'The returned slice borrows from s: the compiler makes sure the word never outlives the sentence it points into.',
      },
    ],
  },
  'rust-2-2': {
    source: { title: 'The Rust Book – 5.3 Method Syntax', url: BOOK + 'ch05-03-method-syntax.html' },
    practice: [
      {
        type: 'code', lang: 'rust',
        prompt: `The book's example: give \`Rectangle\` an \`impl\` block with two methods:

- \`area(&self) -> u32\`;
- \`can_hold(&self, other: &Rectangle) -> bool\`: true if \`other\` fits entirely inside (smaller in width **and** height).${NOTE}`,
        starter: `struct Rectangle {
    width: u32,
    height: u32,
}

// impl Rectangle { ... }
`,
        tests: `fn main() {
    let big = Rectangle { width: 30, height: 50 };
    let small = Rectangle { width: 10, height: 40 };
    let wide = Rectangle { width: 60, height: 45 };
    check(big.area() == 1500, "area 30 × 50 = 1500");
    check(big.can_hold(&small), "big holds small");
    check(!big.can_hold(&wide), "big does not hold wide");
}`,
        concept: { title: 'Methods with impl', text: 'Methods of a struct go in an `impl Name { }` block. Their first parameter `&self` borrows the instance, and `self.field` reads its fields. Call them with a dot: `rect.area()`.', code: 'struct Circle { r: f64 }\n\nimpl Circle {\n    fn diameter(&self) -> f64 {\n        self.r * 2.0\n    }\n}' },
        hint: 'impl Rectangle { fn area(&self) -> u32 { self.width * self.height } fn can_hold(&self, other: &Rectangle) -> bool { ... } }',
        solution: `struct Rectangle {
    width: u32,
    height: u32,
}

impl Rectangle {
    fn area(&self) -> u32 {
        self.width * self.height
    }

    fn can_hold(&self, other: &Rectangle) -> bool {
        self.width > other.width && self.height > other.height
    }
}`,
        explanation: '&self borrows the instance: the method reads the rectangle without consuming it, so it can be called many times.',
      },
      {
        type: 'code', lang: 'rust',
        prompt: `From the book's chapter on \`match\`: write \`plus_one(x: Option<i32>) -> Option<i32>\` that adds 1 to the value if there is one, and returns \`None\` otherwise.${NOTE}`,
        starter: `fn plus_one(x: Option<i32>) -> Option<i32> {
    x
}
`,
        tests: `fn main() {
    check(plus_one(Some(5)) == Some(6), "Some(5) → Some(6)");
    check(plus_one(None) == None, "None → None");
}`,
        concept: { title: 'match on Option', text: '`match` compares a value with **patterns**, one arm per case. For an `Option`, the arms are `Some(v)` (which names the inner value `v`) and `None`. Forgetting one is a compile error.', code: 'fn describe(age: Option<u8>) -> String {\n    match age {\n        Some(a) => format!("{a} years old"),\n        None => String::from("unknown"),\n    }\n}' },
        hint: 'match x { Some(i) => Some(i + 1), None => None }',
        solution: `fn plus_one(x: Option<i32>) -> Option<i32> {
    match x {
        Some(i) => Some(i + 1),
        None => None,
    }
}`,
        explanation: 'This pattern is so common that Option has a shortcut: x.map(|i| i + 1).',
      },
    ],
  },
  'rust-2-3': {
    source: { title: 'The Rust Book – 9.2 Recoverable Errors with Result', url: BOOK + 'ch09-02-recoverable-errors-with-result.html' },
    practice: [
      {
        type: 'code', lang: 'rust',
        prompt: `Write \`read_age(text: &str) -> Result<u8, String>\`:

- \`"36"\` (spaces around allowed) gives \`Ok(36)\`;
- text that is not a number gives \`Err("not a number")\`;
- an age above 130 gives \`Err("impossible age")\`.${NOTE}`,
        starter: `fn read_age(text: &str) -> Result<u8, String> {
    Ok(text.parse().unwrap())
}
`,
        tests: `fn main() {
    check(read_age(" 36 ") == Ok(36), "\\" 36 \\" → Ok(36)");
    check(read_age("abc") == Err("not a number".to_string()), "\\"abc\\" → Err");
    check(read_age("-1") == Err("not a number".to_string()), "\\"-1\\" → Err (u8 cannot be negative)");
    check(read_age("200") == Err("impossible age".to_string()), "\\"200\\" → impossible age");
}`,
        concept: { title: 'Building a Result', text: '`text.trim().parse::<u8>()` returns a `Result`. `.map_err(|_| ...)` replaces its error with your own message, and `?` returns early on `Err`. Return `Ok(value)` on success, `Err(message)` on failure.', code: 'fn parse_level(t: &str) -> Result<u32, String> {\n    let n: u32 = t.trim().parse().map_err(|_| "bad level".to_string())?;\n    if n == 0 {\n        return Err("level starts at 1".to_string());\n    }\n    Ok(n)\n}' },
        hint: 'let age: u8 = text.trim().parse().map_err(|_| "not a number".to_string())?; then an if for > 130, then Ok(age).',
        solution: `fn read_age(text: &str) -> Result<u8, String> {
    let age: u8 = text.trim().parse().map_err(|_| "not a number".to_string())?;
    if age > 130 {
        return Err("impossible age".to_string());
    }
    Ok(age)
}`,
        explanation: 'unwrap() crashes the program; Result forces the caller to deal with the error, and ? propagates it in one line.',
      },
      {
        type: 'code', lang: 'rust',
        prompt: `Write \`add_texts(a: &str, b: &str) -> Result<i32, std::num::ParseIntError>\` that parses both texts as numbers and returns their sum. Use \`?\` so that the first parsing error is returned as is.${NOTE}`,
        starter: `fn add_texts(a: &str, b: &str) -> Result<i32, std::num::ParseIntError> {
    Ok(0)
}
`,
        tests: `fn main() {
    check(add_texts("2", "40") == Ok(42), "\\"2\\" + \\"40\\" → Ok(42)");
    check(add_texts("2", "x").is_err(), "\\"x\\" → Err");
    check(add_texts("y", "1").is_err(), "\\"y\\" → Err");
}`,
        concept: { title: 'The ? operator', text: 'Inside a function that returns a `Result`, `expression?` gives the `Ok` value, or **returns the `Err` immediately** to the caller. Several `?` in a row read like code without errors.', code: 'fn total(a: &str, b: &str) -> Result<f64, std::num::ParseFloatError> {\n    let x: f64 = a.parse()?;\n    let y: f64 = b.parse()?;\n    Ok(x * y)\n}' },
        hint: 'let x: i32 = a.parse()?; let y: i32 = b.parse()?; Ok(x + y)',
        solution: `fn add_texts(a: &str, b: &str) -> Result<i32, std::num::ParseIntError> {
    let x: i32 = a.parse()?;
    let y: i32 = b.parse()?;
    Ok(x + y)
}`,
        explanation: 'Without ?, each parse would need its own match. ? keeps the happy path readable while still handling every error.',
      },
    ],
  },
  'rust-3-1': {
    source: { title: 'The Rust Book – 8.3 Storing Keys with Values in Hash Maps', url: BOOK + 'ch08-03-hash-maps.html' },
    practice: [
      {
        type: 'code', lang: 'rust',
        prompt: `The book's example: write \`count_words(text: &str) -> HashMap<String, usize>\` that counts how many times each word appears (words are separated by spaces).${NOTE}`,
        starter: `use std::collections::HashMap;

fn count_words(text: &str) -> HashMap<String, usize> {
    let mut counts = HashMap::new();
    counts
}
`,
        tests: `fn main() {
    let c = count_words("the cat and the dog");
    check(c.get("the") == Some(&2), "“the” appears twice");
    check(c.get("cat") == Some(&1), "“cat” appears once");
    check(c.len() == 4, "4 different words");
}`,
        concept: { title: 'Counting with entry', text: '`map.entry(key).or_insert(0)` returns a **mutable reference** to the value for `key`, creating it with `0` if it was missing. `*` in front of it lets you change that value.', code: 'use std::collections::HashMap;\n\nlet mut stock = HashMap::new();\nfor fruit in ["apple", "pear", "apple"] {\n    *stock.entry(fruit).or_insert(0) += 1;\n}' },
        hint: 'for word in text.split_whitespace() { *counts.entry(word.to_string()).or_insert(0) += 1; }',
        solution: `use std::collections::HashMap;

fn count_words(text: &str) -> HashMap<String, usize> {
    let mut counts = HashMap::new();
    for word in text.split_whitespace() {
        *counts.entry(word.to_string()).or_insert(0) += 1;
    }
    counts
}`,
        explanation: 'entry(...).or_insert(0) returns a mutable reference to the value, created at 0 if the key did not exist.',
      },
      {
        type: 'code', lang: 'rust',
        prompt: `Write \`even_squares(v: &[i32]) -> Vec<i32>\` that keeps the even numbers and returns their squares, using an **iterator chain** (\`iter\`, \`filter\`, \`map\`, \`collect\`).${NOTE}`,
        starter: `fn even_squares(v: &[i32]) -> Vec<i32> {
    Vec::new()
}
`,
        tests: `fn main() {
    check(even_squares(&[1, 2, 3, 4]) == vec![4, 16], "[1, 2, 3, 4] → [4, 16]");
    check(even_squares(&[]).is_empty(), "empty → empty");
}`,
        concept: { title: 'Iterators and closures', text: '`v.iter()` walks through a collection. `.filter(|x| ...)` keeps items and `.map(|x| ...)` transforms them (`|x|` starts a **closure**, Rust\'s arrow function). `.collect()` builds the resulting `Vec`. `filter` gives `&&i32`, hence the `**x`.', code: 'let names = vec!["ada", "bob", "alan"];\nlet a_names: Vec<String> = names\n    .iter()\n    .filter(|n| n.starts_with(\'a\'))\n    .map(|n| n.to_uppercase())\n    .collect();' },
        hint: 'v.iter().filter(|x| **x % 2 == 0).map(|x| x * x).collect()',
        solution: `fn even_squares(v: &[i32]) -> Vec<i32> {
    v.iter().filter(|x| **x % 2 == 0).map(|x| x * x).collect()
}`,
        explanation: 'Iterator chains are as fast as hand-written loops in Rust (“zero-cost abstractions”), and read like a sentence.',
      },
    ],
  },
} satisfies Practice;
