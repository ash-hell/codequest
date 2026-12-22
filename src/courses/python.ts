import type { Course } from '../lib/types';

// Follows the syllabus of Codecademy's original "Learn Python" course (2014–2017, Python 2),
// rewritten for Python 3, with its classic projects: Tip Calculator, PygLatin, Taking a Vacation,
// A Day at the Supermarket, Student Becomes the Teacher, Battleship, Practice Makes Perfect.
export default {
  id: 'python',
  title: 'Python for beginners',
  tagline: 'Your first programs: variables, conditions, functions, lists, loops and classes.',
  icon: 'logo-python',
  color: '#FFB000',
  order: 0,
  units: [
    {
      id: 'pyb-u1',
      title: 'Python syntax',
      lessons: [
        {
          id: 'pyb-1-1',
          title: 'Variables and math',
          steps: [
            {
              type: 'learn',
              title: 'Variables',
              text: `A **variable** is a name that stores a value. You create it with \`=\`:

- whole numbers (\`int\`): \`spam = 5\`;
- decimals (\`float\`): \`price = 4.5\`;
- booleans: \`True\` or \`False\` (capital letter);
- text (\`str\`): \`name = "Ada"\`.

A variable can be **reassigned** at any time: the new value replaces the old one. A \`#\` starts a **comment**, ignored by Python.`,
              code: `my_int = 7
my_float = 1.23
my_bool = True
my_int = 3       # reassigned: my_int is now 3
print(my_int)    # 3`,
            },
            {
              type: 'learn',
              title: 'Whitespace matters',
              text: `Python uses **indentation** (4 spaces) to group lines into blocks, where other languages use braces. A line ending with \`:\` opens a block; all its lines are indented the same way.

A wrong indentation gives an \`IndentationError\`.`,
              code: `def spam():
    eggs = 12      # indented: part of spam
    return eggs

print(spam())      # not indented: outside`,
            },
            {
              type: 'choice',
              prompt: 'Which line creates a boolean?',
              options: ['ready = True', 'ready = "True"', 'ready = true'],
              answer: 0,
              explanation: 'True and False take a capital letter. "True" in quotes is text, and true (lowercase) is an unknown name.',
            },
            {
              type: 'learn',
              title: 'Arithmetic',
              text: `Python computes with \`+\`, \`-\`, \`*\`, \`/\`, and also:

- \`**\` raises to a power: \`2 ** 3\` is \`8\`;
- \`%\` (modulo) gives the remainder of a division: \`7 % 3\` is \`1\`;
- \`//\` divides and drops the decimals: \`7 // 2\` is \`3\`.

\`/\` always gives a float: \`6 / 3\` is \`2.0\`.`,
              code: `eggs = 10 ** 2   # 100
spam = 5 % 2     # 1: 5 is odd
total = 3 + 4 * 2  # 11: * before +`,
            },
            {
              type: 'input',
              prompt: 'What does 17 % 5 give?',
              answers: ['2'],
              explanation: '17 = 3 × 5 + 2: the remainder is 2.',
            },
            {
              type: 'choice',
              prompt: 'What is the value of 2 ** 4?',
              options: ['16', '8', '6'],
              answer: 0,
              explanation: '2 ** 4 = 2 × 2 × 2 × 2 = 16.',
            },
          ],
        },
        {
          id: 'pyb-1-2',
          title: 'Strings and console output',
          steps: [
            {
              type: 'learn',
              title: 'Strings',
              text: `A **string** is text between quotes, \`"..."\` or \`'...'\`. Each character has an **index**, starting at **0**: \`"PYTHON"[1]\` is \`"Y"\`.

Useful tools:

- \`len(s)\`: the length;
- \`s.lower()\` / \`s.upper()\`: lower / upper case;
- \`str(42)\`: turns a value into text.`,
              code: `parrot = "Norwegian Blue"
print(len(parrot))      # 14
print(parrot.upper())   # NORWEGIAN BLUE
print(parrot[0])        # N
print("Pi is " + str(3.14))`,
            },
            {
              type: 'learn',
              title: 'Joining text and f-strings',
              text: `\`+\` joins (**concatenates**) strings, but only strings: \`"Age: " + 30\` is an error, write \`"Age: " + str(30)\`.

Simpler: an **f-string**, with an \`f\` before the quotes. Values between \`{ }\` are inserted. \`{price:.2f}\` shows 2 decimals.`,
              code: `name = "Ada"
age = 36
print(f"{name} is {age}")         # Ada is 36
print(f"Total: {12.5:.2f} euros") # Total: 12.50 euros`,
            },
            {
              type: 'choice',
              prompt: 'What does "cats"[2] give?',
              options: ['"t"', '"a"', '"s"'],
              answer: 0,
              explanation: 'Indexes start at 0: c=0, a=1, t=2.',
            },
            {
              type: 'choice',
              prompt: 'Why does "Score: " + 10 fail?',
              options: ['You cannot add a string and a number: use str(10)', 'The quotes should be single quotes', 'print is missing'],
              answer: 0,
              explanation: 'Python does not convert silently. Write "Score: " + str(10), or f"Score: {10}".',
            },
          ],
        },
      ],
    },
    {
      id: 'pyb-u2',
      title: 'Conditionals and functions',
      lessons: [
        {
          id: 'pyb-2-1',
          title: 'Conditionals and control flow',
          steps: [
            {
              type: 'learn',
              title: 'Comparisons and booleans',
              text: `Comparisons give \`True\` or \`False\`:

- \`==\` equal, \`!=\` different;
- \`<\`, \`<=\`, \`>\`, \`>=\`.

Combine them with \`and\`, \`or\`, \`not\`. Careful: \`=\` assigns, \`==\` compares.`,
              code: `print(17 < 328)            # True
print(2 ** 3 == 8)           # True
print(not 3 > 1)             # False
print(1 < 2 and "a" == "b")  # False`,
            },
            {
              type: 'learn',
              title: 'if, elif, else',
              text: `\`if\` runs its block only when the condition is true. \`elif\` (else if) tests another condition, \`else\` catches the rest. Only the **first** true branch runs.

Each line ends with \`:\` and the block below is indented.`,
              code: `def grade(score):
    if score >= 90:
        return "A"
    elif score >= 80:
        return "B"
    else:
        return "C"`,
            },
            {
              type: 'choice',
              prompt: 'What does grade(85) return with the function above?',
              options: ['"B"', '"A"', '"C"'],
              answer: 0,
              explanation: '85 >= 90 is false, 85 >= 80 is true: the elif branch returns "B" and the rest is skipped.',
            },
            {
              type: 'order',
              prompt: 'Put this program in order:',
              options: ['answer = 42', 'if answer > 40:', '    print("big")', 'else:', '    print("small")'],
              explanation: 'The variable is set first, then if / else, each block indented under its line ending with a colon.',
            },
          ],
        },
        {
          id: 'pyb-2-2',
          title: 'Functions',
          steps: [
            {
              type: 'learn',
              title: 'Defining a function',
              text: `A **function** is a named, reusable block of code. \`def\` defines it, its **parameters** go between parentheses, and \`return\` sends back a result.

You **call** it with its name and **arguments**: \`square(4)\`. Without \`return\`, a function returns \`None\`.`,
              code: `def square(n):
    """Returns n squared."""
    return n ** 2

print(square(10))  # 100`,
            },
            {
              type: 'learn',
              title: 'Built-in functions and imports',
              text: `Python comes with functions ready to use: \`max()\`, \`min()\`, \`abs()\`, \`type()\`, \`round()\`…

Others live in **modules** you import: \`import math\` then \`math.sqrt(25)\`, or \`from math import sqrt\` to write \`sqrt(25)\` directly.`,
              code: `import math

print(max(1, 7, 3))    # 7
print(abs(-42))        # 42
print(math.sqrt(25))   # 5.0
print(type(3.0))       # <class 'float'>`,
            },
            {
              type: 'choice',
              prompt: 'What does a function without return give back?',
              options: ['None', '0', 'An error'],
              answer: 0,
              explanation: 'Python returns None by default. Forgetting return is a classic bug: the result is lost.',
            },
            {
              type: 'input',
              prompt: 'Which keyword defines a function in Python?',
              answers: ['def'],
              explanation: 'def name(parameters): followed by an indented block.',
            },
          ],
        },
      ],
    },
    {
      id: 'pyb-u3',
      title: 'Lists and dictionaries',
      lessons: [
        {
          id: 'pyb-3-1',
          title: 'Lists and dictionaries',
          steps: [
            {
              type: 'learn',
              title: 'Lists',
              text: `A **list** stores several values in order: \`zoo = ["pangolin", "cassowary"]\`.

- \`zoo[0]\`: first item; \`zoo[-1]\`: last;
- \`zoo.append("sloth")\`: adds at the end;
- \`zoo[1:3]\`: a **slice**, items 1 and 2 (the end is excluded);
- \`len(zoo)\`: number of items.`,
              code: `letters = ["a", "b", "c", "d"]
letters.append("e")
print(letters[1:3])   # ['b', 'c']
print(len(letters))   # 5`,
            },
            {
              type: 'learn',
              title: 'Dictionaries',
              text: `A **dictionary** links **keys** to **values**: \`prices = {"banana": 4, "apple": 2}\`.

- \`prices["banana"]\`: read a value (error if the key is missing);
- \`prices["pear"] = 3\`: add or change;
- \`del prices["apple"]\`: remove;
- \`for key in prices:\` goes through the keys.`,
              code: `menu = {"spam": 2.5}
menu["eggs"] = 1.5
for dish in menu:
    print(dish, menu[dish])`,
            },
            {
              type: 'choice',
              prompt: 'With n = [3, 5, 7], what is n[1:]?',
              options: ['[5, 7]', '[3, 5]', '5'],
              answer: 0,
              explanation: 'From index 1 to the end: [5, 7].',
            },
            {
              type: 'choice',
              prompt: 'How do you read the value for the key "pear"?',
              options: ['stock["pear"]', 'stock.pear', 'stock(pear)'],
              answer: 0,
              explanation: 'Square brackets with the key. stock.get("pear", 0) returns 0 instead of an error if it is missing.',
            },
          ],
        },
        {
          id: 'pyb-3-2',
          title: 'Student becomes the teacher',
          steps: [
            {
              type: 'learn',
              title: 'Lists of dictionaries',
              text: `Real data mixes both: a **list of dictionaries**, one per student, each with lists of marks.

Go through the list with \`for\`, and read each student's keys. \`sum(list)\` adds up a list of numbers; \`sum(list) / len(list)\` gives the average.`,
              code: `lloyd = {"name": "Lloyd", "homework": [90, 97], "tests": [75, 80]}
students = [lloyd]
for student in students:
    print(student["name"], sum(student["tests"]) / len(student["tests"]))`,
            },
            {
              type: 'learn',
              title: 'Weighted average',
              text: `A **weighted average** gives each part a weight. With homework 10 %, quizzes 30 % and tests 60 %:

\`0.1 * homework + 0.3 * quizzes + 0.6 * tests\`

The weights add up to 1, so the result stays on the same scale (0 to 100).`,
            },
            {
              type: 'input',
              prompt: 'What is the average of [80, 90, 100]?',
              answers: ['90', '90.0'],
              explanation: '(80 + 90 + 100) / 3 = 270 / 3 = 90.0.',
            },
          ],
        },
      ],
    },
    {
      id: 'pyb-u4',
      title: 'Loops',
      lessons: [
        {
          id: 'pyb-4-1',
          title: 'Loops',
          steps: [
            {
              type: 'learn',
              title: 'while and for',
              text: `\`while condition:\` repeats as long as the condition is true. Change something in the loop, or it never stops.

\`for item in collection:\` goes through a list, a string, a dictionary… \`range(n)\` gives 0, 1, …, n-1.

- \`break\` leaves the loop;
- \`continue\` jumps to the next turn.`,
              code: `count = 0
while count < 3:
    count += 1

for i in range(3):
    print(i)        # 0, 1, 2

for letter in "hey":
    print(letter)`,
            },
            {
              type: 'learn',
              title: 'enumerate and zip',
              text: `\`enumerate(list)\` gives the index **and** the item. \`zip(a, b)\` goes through two lists side by side.`,
              code: `choices = ["pizza", "pasta"]
for index, item in enumerate(choices):
    print(index + 1, item)

for a, b in zip([1, 2], [10, 20]):
    print(a + b)    # 11, then 22`,
            },
            {
              type: 'choice',
              prompt: 'What does range(2, 5) produce?',
              options: ['2, 3, 4', '2, 3, 4, 5', '0, 1, 2, 3, 4'],
              answer: 0,
              explanation: 'range(start, stop): the stop value is excluded.',
            },
            {
              type: 'choice',
              prompt: 'This loop never stops. Why?',
              code: `n = 0
while n < 10:
    print(n)`,
              options: ['n never changes: add n += 1', 'while needs a for', 'print stops loops'],
              answer: 0,
              explanation: 'The condition stays true forever. Something inside the loop must move it toward false.',
            },
          ],
        },
        {
          id: 'pyb-4-2',
          title: 'Lists and functions: Battleship',
          steps: [
            {
              type: 'learn',
              title: 'A grid is a list of lists',
              text: `A game board is a **list of rows**, each row a list: \`board[row][col]\`.

Build it with a loop: \`board.append(["O"] * 5)\` adds a row of 5 \`"O"\`. \`" ".join(row)\` turns a row into text for printing.`,
              code: `board = []
for _ in range(3):
    board.append(["O"] * 3)
board[1][2] = "X"
for row in board:
    print(" ".join(row))`,
            },
            {
              type: 'choice',
              prompt: 'Why not write board = [["O"] * 5] * 5?',
              options: [
                'The 5 rows would be the same list: changing one changes all',
                'It gives a 25-item flat list',
                'It is a syntax error',
              ],
              answer: 0,
              explanation: 'Multiplying the outer list copies the reference, not the row. Build each row in a loop, or with [["O"] * 5 for _ in range(5)].',
            },
          ],
        },
        {
          id: 'pyb-4-3',
          title: 'Advanced topics',
          steps: [
            {
              type: 'learn',
              title: 'List comprehensions',
              text: `A **list comprehension** builds a list in one line:

\`[expression for item in collection if condition]\`

It replaces the loop + \`append\` pattern when the logic is simple.`,
              code: `evens = [x for x in range(10) if x % 2 == 0]   # [0, 2, 4, 6, 8]
squares = [x ** 2 for x in [1, 2, 3]]          # [1, 4, 9]`,
            },
            {
              type: 'learn',
              title: 'Lambdas',
              text: `A **lambda** is a tiny function without a name, for one expression: \`lambda x: x * 2\`.

It shines as an argument: \`sorted(words, key=lambda w: len(w))\`, \`filter(lambda x: x > 0, numbers)\`.`,
              code: `words = ["kiwi", "fig", "banana"]
print(sorted(words, key=lambda w: len(w)))  # ['fig', 'kiwi', 'banana']`,
            },
            {
              type: 'choice',
              prompt: 'What does [c.upper() for c in "abc"] give?',
              options: ['["A", "B", "C"]', '"ABC"', '["abc"]'],
              answer: 0,
              explanation: 'One uppercase item per character of the string, collected into a list.',
            },
          ],
        },
      ],
    },
    {
      id: 'pyb-u5',
      title: 'Classes',
      lessons: [
        {
          id: 'pyb-5-1',
          title: 'Introduction to classes',
          steps: [
            {
              type: 'learn',
              title: 'Classes and objects',
              text: `A **class** is a blueprint; each **object** built from it is an **instance**.

- \`__init__\` runs when an object is created and sets its **attributes**;
- \`self\` is the object itself, always the first parameter of a **method**;
- create an instance by calling the class: \`Car("red")\`.`,
              code: `class Car:
    def __init__(self, color, mpg):
        self.color = color
        self.mpg = mpg

    def describe(self):
        return f"A {self.color} car with {self.mpg} MPG"

my_car = Car("red", 30)
print(my_car.describe())`,
            },
            {
              type: 'learn',
              title: 'Inheritance',
              text: `A class can **inherit** from another: \`class ElectricCar(Car):\` gets all of Car's methods, and can **override** some of them.

\`super().__init__(...)\` calls the parent's \`__init__\`.`,
              code: `class ElectricCar(Car):
    def __init__(self, color, battery):
        super().__init__(color, 0)
        self.battery = battery

    def describe(self):
        return f"A {self.color} electric car, {self.battery} kWh"`,
            },
            {
              type: 'choice',
              prompt: 'What is self in a method?',
              options: ['The instance the method is called on', 'The class itself', 'A reserved global variable'],
              answer: 0,
              explanation: 'my_car.describe() passes my_car as self automatically.',
            },
            {
              type: 'choice',
              prompt: 'When does __init__ run?',
              options: ['When an instance is created', 'When the class is defined', 'Before each method call'],
              answer: 0,
              explanation: 'Car("red", 30) creates the object, then calls __init__ on it with "red" and 30.',
            },
          ],
        },
      ],
    },
  ],
  resources: [
    { title: 'Codecademy – Learn Python 2 (the original course)', url: 'https://www.codecademy.com/learn/learn-python' },
    { title: 'Codecademy – Learn Python 3', url: 'https://www.codecademy.com/learn/learn-python-3' },
    { title: 'The official Python tutorial', url: 'https://docs.python.org/3/tutorial/' },
    { title: 'Automate the Boring Stuff with Python (free book)', url: 'https://automatetheboringstuff.com/' },
  ],
} satisfies Course;
