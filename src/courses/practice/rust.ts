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
    source: { title: 'The Rust Book – 5 Using Structs', url: BOOK + 'ch05-00-structs.html' },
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
  'rust-1-4': {
    source: { title: 'The Rust Book – 3.2 Data Types', url: BOOK + 'ch03-02-data-types.html' },
    practice: [
      {
        type: 'code', lang: 'rust',
        prompt: `Write \`min_max(values: [i32; 5]) -> (i32, i32)\` that returns the smallest and the largest value of the array, as a **tuple**.${NOTE}`,
        starter: `fn min_max(values: [i32; 5]) -> (i32, i32) {
    (values[0], values[0])
}
`,
        tests: `fn main() {
    check(min_max([3, 9, -2, 7, 0]) == (-2, 9), "min_max([3, 9, -2, 7, 0]) == (-2, 9)");
    check(min_max([5, 5, 5, 5, 5]) == (5, 5), "all equal");
    let (low, high) = min_max([1, 2, 3, 4, 5]);
    check(low == 1 && high == 5, "destructured: low 1, high 5");
}`,
        concept: { title: 'Arrays and tuples', text: 'An array `[i32; 5]` holds exactly 5 values of one type; `for v in values` goes through them. A tuple `(a, b)` groups two values; the caller can destructure it with `let (x, y) = …;`.', code: 'let temps = [12, 18, 9];\nlet mut total = 0;\nfor t in temps {\n    total += t;\n}\nlet pair = (total, temps.len());' },
        hint: 'Start with let mut low = values[0]; let mut high = values[0]; then for v in values { if v < low { low = v; } … } and return (low, high).',
        solution: `fn min_max(values: [i32; 5]) -> (i32, i32) {
    let mut low = values[0];
    let mut high = values[0];
    for v in values {
        if v < low {
            low = v;
        }
        if v > high {
            high = v;
        }
    }
    (low, high)
}`,
        explanation: 'The array type includes its length: the function cannot be called with 4 or 6 values. For any length, take a slice &[i32] instead.',
      },
      {
        type: 'code', lang: 'rust',
        prompt: `A game stores scores in a \`u8\` (0 to 255). Write:

- \`add_bonus(score: u8, bonus: u8) -> u8\`: adds, but **stops at 255** instead of overflowing;
- \`try_add(score: u8, bonus: u8) -> Option<u8>\`: \`Some(sum)\`, or \`None\` if it would overflow.${NOTE}`,
        starter: `fn add_bonus(score: u8, bonus: u8) -> u8 {
    score + bonus
}

fn try_add(score: u8, bonus: u8) -> Option<u8> {
    Some(score + bonus)
}
`,
        tests: `fn main() {
    check(add_bonus(100, 50) == 150, "100 + 50");
    check(add_bonus(250, 10) == 255, "250 + 10 stops at 255");
    check(try_add(200, 55) == Some(255), "200 + 55 fits");
    check(try_add(200, 56) == None, "200 + 56 overflows");
}`,
        concept: { title: 'Explicit overflow handling', text: 'Integer types have methods to choose what happens past their limit: `saturating_add` stops at the max, `checked_add` returns `None`, `wrapping_add` wraps around. A plain `+` panics in debug builds.', code: 'let x: u8 = 250;\nx.saturating_add(9);   // 255\nx.checked_add(9);      // None\nx.checked_add(1);      // Some(251)' },
        hint: 'score.saturating_add(bonus) and score.checked_add(bonus).',
        solution: `fn add_bonus(score: u8, bonus: u8) -> u8 {
    score.saturating_add(bonus)
}

fn try_add(score: u8, bonus: u8) -> Option<u8> {
    score.checked_add(bonus)
}`,
        explanation: 'The starter panics with "attempt to add with overflow": the playground compiles in debug mode, where overflow is checked.',
      },
    ],
  },
  'rust-1-5': {
    source: { title: 'The Rust Book – 2 Programming a Guessing Game', url: BOOK + 'ch02-00-guessing-game-tutorial.html' },
    practice: [
      {
        type: 'code', lang: 'rust',
        prompt: `The heart of the guessing game: write \`compare(guess: u32, secret: u32) -> &'static str\` that returns \`"Too small!"\`, \`"Too big!"\` or \`"You win!"\`, using \`cmp\` and a \`match\` on \`Ordering\`.${NOTE}`,
        starter: `use std::cmp::Ordering;

fn compare(guess: u32, secret: u32) -> &'static str {
    "You win!"
}
`,
        tests: `fn main() {
    check(compare(10, 42) == "Too small!", "10 vs 42");
    check(compare(50, 42) == "Too big!", "50 vs 42");
    check(compare(42, 42) == "You win!", "42 vs 42");
}`,
        concept: { title: 'cmp and Ordering', text: '`a.cmp(&b)` compares two values and returns `Ordering::Less`, `Ordering::Greater` or `Ordering::Equal`. A `match` with one arm per variant must cover all three.', code: 'use std::cmp::Ordering;\n\nmatch age.cmp(&18) {\n    Ordering::Less => "minor",\n    Ordering::Equal | Ordering::Greater => "adult",\n}' },
        hint: 'match guess.cmp(&secret) { Ordering::Less => "Too small!", Ordering::Greater => "Too big!", Ordering::Equal => "You win!" }',
        solution: `use std::cmp::Ordering;

fn compare(guess: u32, secret: u32) -> &'static str {
    match guess.cmp(&secret) {
        Ordering::Less => "Too small!",
        Ordering::Greater => "Too big!",
        Ordering::Equal => "You win!",
    }
}`,
        explanation: 'If a fourth case existed, the compiler would refuse the match until it is handled.',
      },
      {
        type: 'code', lang: 'rust',
        prompt: `Simulate a game from typed lines. Write:

- \`parse_guess(input: &str) -> Option<u32>\`: the number typed, ignoring spaces and the newline; \`None\` if it is not a number;
- \`tries_to_win(inputs: &[&str], secret: u32) -> Option<usize>\`: how many **valid** guesses it took to find \`secret\` (invalid lines are skipped, like \`continue\` in the book); \`None\` if it was never found.${NOTE}`,
        starter: `fn parse_guess(input: &str) -> Option<u32> {
    None
}

fn tries_to_win(inputs: &[&str], secret: u32) -> Option<usize> {
    None
}
`,
        tests: `fn main() {
    check(parse_guess(" 42\\n") == Some(42), "trims spaces and newline");
    check(parse_guess("abc") == None, "not a number");
    check(tries_to_win(&["50\\n", "oops", "25\\n", "37\\n"], 37) == Some(3), "found on the 3rd valid guess");
    check(tries_to_win(&["1", "2"], 9) == None, "never found");
}`,
        concept: { title: 'From Result to Option', text: '`text.trim().parse::<u32>()` returns a `Result`; `.ok()` turns it into an `Option`, dropping the error. In a loop, `let Some(n) = … else { continue; };` skips invalid lines.', code: 'for line in lines {\n    let Some(n) = line.trim().parse::<u32>().ok() else {\n        continue;\n    };\n    println!("{n}");\n}' },
        hint: 'parse_guess: input.trim().parse().ok(). In tries_to_win: let mut tries = 0; for each input, skip None, tries += 1, if n == secret return Some(tries).',
        solution: `fn parse_guess(input: &str) -> Option<u32> {
    input.trim().parse().ok()
}

fn tries_to_win(inputs: &[&str], secret: u32) -> Option<usize> {
    let mut tries = 0;
    for input in inputs {
        let Some(guess) = parse_guess(input) else {
            continue;
        };
        tries += 1;
        if guess == secret {
            return Some(tries);
        }
    }
    None
}`,
        explanation: 'Separating the logic (pure functions) from the input/output (read_line) is what makes it testable.',
      },
    ],
  },
  'rust-2-4': {
    source: { title: 'The Rust Book – 6 Enums and Pattern Matching', url: BOOK + 'ch06-00-enums.html' },
    practice: [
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
      {
        type: 'code', lang: 'rust',
        prompt: `The book's coin sorter, with a twist: quarters carry the state they were minted in. Write:

- \`value_in_cents(coin: &Coin) -> u32\` (penny 1, nickel 5, dime 10, quarter 25);
- \`alaska_quarters(coins: &[Coin]) -> usize\`: how many quarters come from Alaska, using \`if let\` (or \`matches!\`).${NOTE}`,
        starter: `#[derive(PartialEq)]
enum UsState {
    Alabama,
    Alaska,
}

enum Coin {
    Penny,
    Nickel,
    Dime,
    Quarter(UsState),
}

fn value_in_cents(coin: &Coin) -> u32 {
    0
}

fn alaska_quarters(coins: &[Coin]) -> usize {
    0
}
`,
        tests: `fn main() {
    let coins = [Coin::Penny, Coin::Quarter(UsState::Alaska), Coin::Dime, Coin::Quarter(UsState::Alabama), Coin::Nickel];
    let total: u32 = coins.iter().map(value_in_cents).sum();
    check(total == 66, "1 + 25 + 10 + 25 + 5 = 66 cents");
    check(alaska_quarters(&coins) == 1, "one quarter from Alaska");
}`,
        concept: { title: 'Patterns that bind', text: 'A pattern can name the data inside a variant: `Coin::Quarter(state) => …`. With `if let Coin::Quarter(UsState::Alaska) = coin { … }` you test one precise shape without listing the others.', code: 'match msg {\n    Message::Write(text) => println!("{text}"),\n    _ => (),\n}\nif let Some(x) = maybe {\n    println!("{x}");\n}' },
        hint: 'match coin { Coin::Penny => 1, Coin::Nickel => 5, Coin::Dime => 10, Coin::Quarter(_) => 25 }. For Alaska: count with a for loop and if let Coin::Quarter(UsState::Alaska) = coin.',
        solution: `#[derive(PartialEq)]
enum UsState {
    Alabama,
    Alaska,
}

enum Coin {
    Penny,
    Nickel,
    Dime,
    Quarter(UsState),
}

fn value_in_cents(coin: &Coin) -> u32 {
    match coin {
        Coin::Penny => 1,
        Coin::Nickel => 5,
        Coin::Dime => 10,
        Coin::Quarter(_) => 25,
    }
}

fn alaska_quarters(coins: &[Coin]) -> usize {
    let mut count = 0;
    for coin in coins {
        if let Coin::Quarter(UsState::Alaska) = coin {
            count += 1;
        }
    }
    count
}`,
        explanation: 'coins.iter().filter(|c| matches!(c, Coin::Quarter(UsState::Alaska))).count() is the one-line version.',
      },
    ],
  },
  'rust-4-1': {
    source: { title: 'The Rust Book – 10.2 Traits', url: BOOK + 'ch10-02-traits.html' },
    practice: [
      {
        type: 'code', lang: 'rust',
        prompt: `Make \`largest\` **generic**: it must work for a slice of numbers, of characters, of floats… Add the trait bound it needs.${NOTE}`,
        starter: `fn largest(list: &[i32]) -> &i32 {
    let mut largest = &list[0];
    for item in list {
        if item > largest {
            largest = item;
        }
    }
    largest
}
`,
        tests: `fn main() {
    check(*largest(&[34, 50, 25, 100, 65]) == 100, "numbers");
    check(*largest(&['y', 'm', 'a', 'q']) == 'y', "chars");
    check(*largest(&[1.5, -2.0, 0.25]) == 1.5, "floats");
}`,
        concept: { title: 'Generic functions', text: 'Declare the type parameter after the name: `fn name<T>(…)`, then use `T` in the signature. Every operation used on `T` must be promised by a bound: comparing with `>` needs `T: PartialOrd`.', code: 'fn first<T>(list: &[T]) -> &T {\n    &list[0]\n}\n\nfn bigger<T: PartialOrd>(a: T, b: T) -> T {\n    if a > b { a } else { b }\n}' },
        hint: 'fn largest<T: PartialOrd>(list: &[T]) -> &T — the body stays the same.',
        solution: `fn largest<T: PartialOrd>(list: &[T]) -> &T {
    let mut largest = &list[0];
    for item in list {
        if item > largest {
            largest = item;
        }
    }
    largest
}`,
        explanation: 'Returning a reference avoids requiring Copy or Clone: it works even for a slice of Strings.',
      },
      {
        type: 'code', lang: 'rust',
        prompt: `Define a trait \`Summary\` with:

- a required method \`summarize_author(&self) -> String\`;
- a method \`summarize(&self) -> String\` with a **default implementation**: \`"(Read more from <author>...)"\`.

Implement it for \`SocialPost\` (author: \`"@"\` + username) and for \`NewsArticle\`, which **overrides** \`summarize\` to return \`"<headline>, by <author>"\`.${NOTE}`,
        starter: `pub struct SocialPost {
    pub username: String,
    pub content: String,
}

pub struct NewsArticle {
    pub headline: String,
    pub author: String,
}
`,
        tests: `fn main() {
    let post = SocialPost { username: String::from("horse_ebooks"), content: String::from("of course") };
    let article = NewsArticle { headline: String::from("Penguins win the Cup"), author: String::from("Iceburgh") };
    check(post.summarize_author() == "@horse_ebooks", "post author");
    check(post.summarize() == "(Read more from @horse_ebooks...)", "default summarize");
    check(article.summarize() == "Penguins win the Cup, by Iceburgh", "overridden summarize");
}`,
        concept: { title: 'Traits with defaults', text: 'Inside `trait Name { … }`, a method with a body is a **default**; one ending with `;` must be implemented. `impl Name for Type { … }` provides the methods; a type may override a default by writing it again.', code: 'trait Greet {\n    fn name(&self) -> String;\n    fn hello(&self) -> String {\n        format!("Hello, {}!", self.name())\n    }\n}' },
        hint: 'pub trait Summary { fn summarize_author(&self) -> String; fn summarize(&self) -> String { format!("(Read more from {}...)", self.summarize_author()) } } then two impl blocks.',
        solution: `pub struct SocialPost {
    pub username: String,
    pub content: String,
}

pub struct NewsArticle {
    pub headline: String,
    pub author: String,
}

pub trait Summary {
    fn summarize_author(&self) -> String;

    fn summarize(&self) -> String {
        format!("(Read more from {}...)", self.summarize_author())
    }
}

impl Summary for SocialPost {
    fn summarize_author(&self) -> String {
        format!("@{}", self.username)
    }
}

impl Summary for NewsArticle {
    fn summarize_author(&self) -> String {
        self.author.clone()
    }

    fn summarize(&self) -> String {
        format!("{}, by {}", self.headline, self.author)
    }
}`,
        explanation: 'Any function taking &impl Summary can now accept both types.',
      },
    ],
  },
  'rust-4-2': {
    source: { title: 'The Rust Book – 10.3 Validating References with Lifetimes', url: BOOK + 'ch10-03-lifetime-syntax.html' },
    practice: [
      {
        type: 'code', lang: 'rust',
        prompt: `This version of \`longest\` does not compile: run it and read the error (\`missing lifetime specifier\`). Add the lifetime annotations so that it does.${NOTE}`,
        starter: `fn longest(x: &str, y: &str) -> &str {
    if x.len() > y.len() { x } else { y }
}
`,
        tests: `fn main() {
    check(longest("abcd", "xyz") == "abcd", "first is longer");
    check(longest("hi", "hello") == "hello", "second is longer");
    let string1 = String::from("long string is long");
    let result;
    {
        let string2 = String::from("xyz");
        result = longest(string1.as_str(), string2.as_str()).to_string();
    }
    check(result == "long string is long", "works with Strings");
}`,
        concept: { title: 'Declaring a lifetime', text: 'Like a generic type, a lifetime parameter is declared after the function name, `<\'a>`, then used on references: `&\'a str`. Giving the same `\'a` to the inputs and the output says the result borrows from them.', code: "fn pick<'a>(a: &'a str, b: &'a str, first: bool) -> &'a str {\n    if first { a } else { b }\n}" },
        hint: "fn longest<'a>(x: &'a str, y: &'a str) -> &'a str",
        solution: `fn longest<'a>(x: &'a str, y: &'a str) -> &'a str {
    if x.len() > y.len() { x } else { y }
}`,
        explanation: 'The body did not change: the annotation only tells the borrow checker how the output relates to the inputs.',
      },
      {
        type: 'code', lang: 'rust',
        prompt: `Write a struct \`Excerpt<'a>\` with one field \`part: &'a str\`, and:

- \`first_sentence(text: &str) -> Excerpt\`: the text up to the first \`.\` (or the whole text);
- a method \`word_count(&self) -> usize\`.${NOTE}`,
        starter: `struct Excerpt {
    part: &str,
}
`,
        tests: `fn main() {
    let novel = String::from("Call me Ishmael. Some years ago...");
    let e = first_sentence(&novel);
    check(e.part == "Call me Ishmael", "the first sentence");
    check(e.word_count() == 3, "three words");
    check(first_sentence("No dot here").part == "No dot here", "no dot: whole text");
}`,
        concept: { title: 'Structs holding references', text: 'A struct with a reference field needs a lifetime parameter: `struct Name<\'a> { field: &\'a str }`, and so does its impl: `impl<\'a> Name<\'a>`. The instance cannot outlive the borrowed text.', code: "struct Word<'a> {\n    text: &'a str,\n}\n\nimpl<'a> Word<'a> {\n    fn len(&self) -> usize {\n        self.text.len()\n    }\n}" },
        hint: "struct Excerpt<'a> { part: &'a str } — fn first_sentence(text: &str) -> Excerpt { Excerpt { part: text.split('.').next().unwrap() } } — impl<'a> Excerpt<'a> { fn word_count(&self) -> usize { self.part.split_whitespace().count() } }",
        solution: `struct Excerpt<'a> {
    part: &'a str,
}

fn first_sentence(text: &str) -> Excerpt {
    Excerpt { part: text.split('.').next().unwrap_or(text) }
}

impl<'a> Excerpt<'a> {
    fn word_count(&self) -> usize {
        self.part.split_whitespace().count()
    }
}`,
        explanation: 'first_sentence needs no explicit lifetime thanks to elision: one input reference, so the output Excerpt borrows from it.',
      },
    ],
  },
  'rust-4-3': {
    source: { title: 'The Rust Book – 13 Closures and Iterators', url: BOOK + 'ch13-00-functional-features.html' },
    practice: [
      {
        type: 'code', lang: 'rust',
        prompt: `The book's T-shirt giveaway. Write the method \`giveaway(&self, preference: Option<ShirtColor>) -> ShirtColor\`: the customer's favorite color if they have one, otherwise the color with the **most** shirts in stock (\`most_stocked\`). Use \`unwrap_or_else\` with a **closure**.${NOTE}`,
        starter: `#[derive(Debug, PartialEq, Copy, Clone)]
enum ShirtColor {
    Red,
    Blue,
}

struct Inventory {
    shirts: Vec<ShirtColor>,
}

impl Inventory {
    fn giveaway(&self, preference: Option<ShirtColor>) -> ShirtColor {
        ShirtColor::Red
    }

    fn most_stocked(&self) -> ShirtColor {
        ShirtColor::Red
    }
}
`,
        tests: `fn main() {
    let store = Inventory { shirts: vec![ShirtColor::Blue, ShirtColor::Red, ShirtColor::Blue] };
    check(store.giveaway(Some(ShirtColor::Red)) == ShirtColor::Red, "preference respected");
    check(store.giveaway(None) == ShirtColor::Blue, "no preference: most stocked (Blue)");
    let reds = Inventory { shirts: vec![ShirtColor::Red, ShirtColor::Red, ShirtColor::Blue] };
    check(reds.giveaway(None) == ShirtColor::Red, "most stocked (Red)");
}`,
        concept: { title: 'Closures as arguments', text: '`option.unwrap_or_else(|| …)` returns the value inside `Some`, or calls the closure to compute a fallback. The closure `|| self.most_stocked()` captures `self` from the method. Counting with an iterator: `v.iter().filter(|c| **c == x).count()`.', code: 'let name = nickname.unwrap_or_else(|| default_name());\nlet evens = numbers.iter().filter(|n| **n % 2 == 0).count();' },
        hint: 'giveaway: preference.unwrap_or_else(|| self.most_stocked()). most_stocked: count reds and blues, return the bigger.',
        solution: `#[derive(Debug, PartialEq, Copy, Clone)]
enum ShirtColor {
    Red,
    Blue,
}

struct Inventory {
    shirts: Vec<ShirtColor>,
}

impl Inventory {
    fn giveaway(&self, preference: Option<ShirtColor>) -> ShirtColor {
        preference.unwrap_or_else(|| self.most_stocked())
    }

    fn most_stocked(&self) -> ShirtColor {
        let reds = self.shirts.iter().filter(|c| **c == ShirtColor::Red).count();
        let blues = self.shirts.len() - reds;
        if reds > blues { ShirtColor::Red } else { ShirtColor::Blue }
    }
}`,
        explanation: 'The closure only runs when there is no preference: computing the stock is skipped otherwise.',
      },
      {
        type: 'code', lang: 'rust',
        prompt: `Implement the \`Iterator\` trait for \`Counter\`, which counts from **1 to 5**. Then write \`pair_products()\`: zip a counter with another one that skips its first item, multiply each pair, keep the products divisible by 3, and sum them (the book's example: the result is 18).${NOTE}`,
        starter: `struct Counter {
    count: u32,
}

impl Counter {
    fn new() -> Counter {
        Counter { count: 0 }
    }
}

fn pair_products() -> u32 {
    0
}
`,
        tests: `fn main() {
    let v: Vec<u32> = Counter::new().collect();
    check(v == vec![1, 2, 3, 4, 5], "Counter yields 1 to 5");
    check(pair_products() == 18, "pair_products() == 18");
}`,
        concept: { title: 'Implementing Iterator', text: 'Give the type of the items with `type Item = u32;` and write `next(&mut self) -> Option<Self::Item>`: return `Some(value)` while there is one, then `None`. Every other method (`zip`, `skip`, `map`, `filter`, `sum`) then works for free.', code: 'impl Iterator for Countdown {\n    type Item = u32;\n    fn next(&mut self) -> Option<u32> {\n        if self.n == 0 { return None; }\n        self.n -= 1;\n        Some(self.n + 1)\n    }\n}' },
        hint: 'next: if self.count < 5 { self.count += 1; Some(self.count) } else { None }. pair_products: Counter::new().zip(Counter::new().skip(1)).map(|(a, b)| a * b).filter(|x| x % 3 == 0).sum()',
        solution: `struct Counter {
    count: u32,
}

impl Counter {
    fn new() -> Counter {
        Counter { count: 0 }
    }
}

impl Iterator for Counter {
    type Item = u32;

    fn next(&mut self) -> Option<Self::Item> {
        if self.count < 5 {
            self.count += 1;
            Some(self.count)
        } else {
            None
        }
    }
}

fn pair_products() -> u32 {
    Counter::new()
        .zip(Counter::new().skip(1))
        .map(|(a, b)| a * b)
        .filter(|x| x % 3 == 0)
        .sum()
}`,
        explanation: 'The pairs are (1,2) (2,3) (3,4) (4,5): products 2, 6, 12, 20; 6 + 12 = 18. zip stops when the shorter iterator ends.',
      },
    ],
  },
  'rust-5-1': {
    source: { title: 'The Rust Book – 15.1 Using Box<T>', url: BOOK + 'ch15-01-box.html' },
    practice: [
      {
        type: 'code', lang: 'rust',
        prompt: `This cons list does not compile (\`recursive type has infinite size\`). Fix the type with \`Box\`, then write \`sum(list: &List) -> i32\` (recursive) and \`from_slice(values: &[i32]) -> List\`.${NOTE}`,
        starter: `enum List {
    Cons(i32, List),
    Nil,
}
`,
        tests: `use List::{Cons, Nil};
fn main() {
    let list = Cons(1, Box::new(Cons(2, Box::new(Cons(3, Box::new(Nil))))));
    check(sum(&list) == 6, "sum of 1, 2, 3");
    check(sum(&Nil) == 0, "empty list");
    check(sum(&from_slice(&[10, 20, 30, 40])) == 100, "from_slice then sum");
}`,
        concept: { title: 'Recursion through a Box', text: '`Box<List>` has a fixed size (a pointer), which breaks the infinite size. In `match`, `Cons(value, rest)` binds the box; `sum(rest)` works because a `&Box<List>` derefs to a `&List`. To build from a slice, start from `Nil` and add items from the end.', code: 'fn len(list: &List) -> usize {\n    match list {\n        Cons(_, rest) => 1 + len(rest),\n        Nil => 0,\n    }\n}' },
        hint: 'Cons(i32, Box<List>). sum: match list { List::Cons(v, rest) => v + sum(rest), List::Nil => 0 }. from_slice: let mut list = List::Nil; for v in values.iter().rev() { list = List::Cons(*v, Box::new(list)); }',
        solution: `enum List {
    Cons(i32, Box<List>),
    Nil,
}

fn sum(list: &List) -> i32 {
    match list {
        List::Cons(value, rest) => value + sum(rest),
        List::Nil => 0,
    }
}

fn from_slice(values: &[i32]) -> List {
    let mut list = List::Nil;
    for v in values.iter().rev() {
        list = List::Cons(*v, Box::new(list));
    }
    list
}`,
        explanation: 'In real code, a Vec is almost always better than a linked list; the cons list exists to show why recursive types need indirection.',
      },
    ],
  },
  'rust-5-2': {
    source: { title: 'The Rust Book – 16 Fearless Concurrency', url: BOOK + 'ch16-00-concurrency.html' },
    practice: [
      {
        type: 'code', lang: 'rust',
        prompt: `Write \`parallel_sum(data: Vec<i32>) -> i32\`: split the vector in two halves, sum each half in its **own thread** (\`thread::spawn\` with \`move\`), then add the two results obtained with \`join\`.${NOTE}`,
        starter: `use std::thread;

fn parallel_sum(data: Vec<i32>) -> i32 {
    0
}
`,
        tests: `fn main() {
    check(parallel_sum((1..=100).collect()) == 5050, "1 + 2 + … + 100");
    check(parallel_sum(vec![7]) == 7, "a single item");
    check(parallel_sum(vec![]) == 0, "empty");
}`,
        concept: { title: 'spawn and join', text: '`thread::spawn(move || …)` runs a closure in a new thread and returns a handle; the closure must own its data (`move`). `handle.join().unwrap()` waits and gives back the closure\'s return value. `v.split_off(mid)` cuts a vector in two owned halves.', code: 'let handle = thread::spawn(move || {\n    numbers.iter().sum::<i32>()\n});\nlet total = handle.join().unwrap();' },
        hint: 'let mut left = data; let right = left.split_off(left.len() / 2); spawn one thread per half returning its sum; join both and add.',
        solution: `use std::thread;

fn parallel_sum(data: Vec<i32>) -> i32 {
    let mut left = data;
    let right = left.split_off(left.len() / 2);
    let a = thread::spawn(move || left.iter().sum::<i32>());
    let b = thread::spawn(move || right.iter().sum::<i32>());
    a.join().unwrap() + b.join().unwrap()
}`,
        explanation: 'Each thread owns its half: no sharing, so nothing to synchronize. For two numbers this is slower than a loop; the pattern pays off on big work.',
      },
      {
        type: 'code', lang: 'rust',
        prompt: `Write \`count_with_threads(threads: usize, per_thread: usize) -> usize\`: start \`threads\` threads; each one adds 1 to a **shared** counter \`per_thread\` times. Return the final count. Use \`Arc<Mutex<usize>>\`.${NOTE}`,
        starter: `use std::sync::{Arc, Mutex};
use std::thread;

fn count_with_threads(threads: usize, per_thread: usize) -> usize {
    let counter = 0;
    counter
}
`,
        tests: `fn main() {
    check(count_with_threads(10, 1) == 10, "10 threads × 1");
    check(count_with_threads(8, 1000) == 8000, "8 threads × 1000");
}`,
        concept: { title: 'Arc<Mutex<T>>', text: '`Arc::new(Mutex::new(0))` creates a counter that can be shared; `Arc::clone(&counter)` gives each thread its own handle. `*counter.lock().unwrap() += 1` takes the lock, changes the value, and releases it at the end of the statement.', code: 'let shared = Arc::new(Mutex::new(Vec::new()));\nlet s = Arc::clone(&shared);\nthread::spawn(move || s.lock().unwrap().push(1));' },
        hint: 'let counter = Arc::new(Mutex::new(0)); spawn threads in a loop, each with its own Arc::clone, and keep the handles; join them all; return *counter.lock().unwrap().',
        solution: `use std::sync::{Arc, Mutex};
use std::thread;

fn count_with_threads(threads: usize, per_thread: usize) -> usize {
    let counter = Arc::new(Mutex::new(0));
    let mut handles = vec![];
    for _ in 0..threads {
        let counter = Arc::clone(&counter);
        handles.push(thread::spawn(move || {
            for _ in 0..per_thread {
                *counter.lock().unwrap() += 1;
            }
        }));
    }
    for handle in handles {
        handle.join().unwrap();
    }
    let total = *counter.lock().unwrap();
    total
}`,
        explanation: 'Try removing the Mutex: the compiler refuses to let several threads mutate the same value. That is fearless concurrency.',
      },
    ],
  },
} satisfies Practice;
