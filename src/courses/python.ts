import type { Course } from '../lib/types';

// Follows the syllabus of Codecademy's "Learn Python 3" (hello world, control flow, lists, loops, functions,
// strings, dictionaries, modules, exceptions, files, classes), with explanations and exercises written for this app.
export default {
  id: 'python',
  title: 'Python for beginners',
  tagline: 'Your first programs: variables, conditions, lists, loops, functions, strings, dictionaries and classes.',
  icon: 'logo-python',
  color: '#FFB000',
  order: 0,
  units: [
    {
      id: 'pyb-u1',
      title: 'Hello world',
      lessons: [
        {
          id: 'pyb-1-1',
          title: 'Print, comments and variables',
          steps: [
            {
              type: 'learn',
              title: 'Your first line of Python',
              text: `A Python program is a list of instructions, run **from top to bottom**, one line after the other.

\`print()\` displays what you put between its parentheses. Text must be between quotes: \`"double"\` or \`'single'\`, as long as both ends match. A piece of text is called a **string**.`,
              code: `print("Hello, world!")
print('I am learning Python')`,
            },
            {
              type: 'learn',
              title: 'Comments',
              text: `Everything after a \`#\` on a line is a **comment**: Python ignores it. Comments are notes for humans:

- explain **why** the code does something;
- temporarily disable a line while testing.`,
              code: `# This program greets the user
print("Hi!")  # a comment can follow code
# print("this line does not run")`,
            },
            {
              type: 'learn',
              title: 'Variables',
              text: `A **variable** is a name attached to a value, created with \`=\` (the **assignment** operator):

\`message = "Hello"\`

Read it as "message **is now** Hello". Afterwards, use the name instead of the value. A variable can be **reassigned**: the new value replaces the old one.

Naming rules: letters, digits and \`_\`; no space; cannot start with a digit; case matters (\`age\` and \`Age\` are different). Python style is **snake_case**: \`meal_price\`, \`user_name\`.`,
              code: `todays_lunch = "soup"
print(todays_lunch)    # soup
todays_lunch = "salad" # reassigned
print(todays_lunch)    # salad`,
            },
            {
              type: 'learn',
              title: 'Errors are normal',
              text: `When Python cannot run your code, it stops and shows an **error**. Read its last line: it says what went wrong.

- \`SyntaxError\`: the code is not valid Python (a missing quote or parenthesis);
- \`NameError\`: a name Python does not know (often a typo, or a variable used before it is created).

Every programmer sees errors all day: they are hints, not failures.`,
              code: `print("missing quote)   # SyntaxError
print(mesage)           # NameError: name 'mesage' is not defined`,
            },
            {
              type: 'choice',
              prompt: 'What does this line display?',
              code: `# print("A")
print("B")`,
              options: ['B', 'A then B', 'Nothing'],
              answer: 0,
              explanation: 'The first line is a comment, so only print("B") runs.',
            },
            {
              type: 'choice',
              prompt: 'Which variable name is valid in Python?',
              options: ['meal_price', '2nd_price', 'meal price'],
              answer: 0,
              explanation: 'Names cannot start with a digit or contain spaces. snake_case is the Python style.',
            },
            {
              type: 'choice',
              prompt: 'print(score) raises NameError: name \'score\' is not defined. Why?',
              options: [
                'score was never assigned before this line (or is misspelled)',
                'print cannot show numbers',
                'score should be in quotes',
              ],
              answer: 0,
              explanation: 'Python reads from top to bottom: a variable must be created before it is used.',
            },
          ],
        },
        {
          id: 'pyb-1-2',
          title: 'Numbers and calculations',
          steps: [
            {
              type: 'learn',
              title: 'int and float',
              text: `Python has two kinds of numbers:

- **int** (integer): whole numbers, \`7\`, \`-3\`, \`1_000_000\` (underscores only make it readable);
- **float**: numbers with a decimal point, \`4.5\`, \`-0.25\`, \`2.0\`.

Numbers are written **without quotes**: \`"5"\` is a string, \`5\` is a number. \`type(x)\` tells you which kind a value is.`,
              code: `pies = 7          # int
price = 4.5       # float
print(type(price))  # <class 'float'>`,
            },
            {
              type: 'learn',
              title: 'Arithmetic',
              text: `- \`+\` \`-\` \`*\` \`/\`: the usual operations; \`/\` **always** gives a float (\`6 / 3\` is \`2.0\`);
- \`//\`: integer division, drops the decimals (\`7 // 2\` is \`3\`);
- \`%\` (**modulo**): the remainder of a division (\`7 % 2\` is \`1\`), useful to test even / odd or cycle;
- \`**\`: power (\`2 ** 10\` is \`1024\`).

Python follows math priorities: \`**\` first, then \`* / // %\`, then \`+ -\`. Use parentheses to be explicit.`,
              code: `print(3 + 4 * 2)    # 11
print((3 + 4) * 2)  # 14
print(17 % 5)       # 2
print(2 ** 3)       # 8`,
            },
            {
              type: 'learn',
              title: 'Updating a variable',
              text: `A variable can be computed from its own value: \`coffee = coffee - 1\`. The shortcuts do the same:

- \`+=\` adds, \`-=\` subtracts, \`*=\` multiplies, \`/=\` divides.

The right side is computed first, then stored back in the variable.`,
              code: `total = 10
total += 5     # total = total + 5 → 15
total *= 2     # 30`,
            },
            {
              type: 'input',
              prompt: 'What does 23 % 4 give?',
              answers: ['3'],
              explanation: '23 = 5 × 4 + 3: the remainder is 3.',
            },
            {
              type: 'choice',
              prompt: 'What does 9 / 3 give in Python 3?',
              options: ['3.0', '3', '0'],
              answer: 0,
              explanation: '/ always returns a float. Use // to get the integer 3.',
            },
            {
              type: 'choice',
              prompt: 'After x = 4 then x **= 2, what is x?',
              options: ['16', '8', '6'],
              answer: 0,
              explanation: 'x **= 2 means x = x ** 2: 4 squared.',
            },
          ],
        },
        {
          id: 'pyb-1-3',
          title: 'Working with text',
          steps: [
            {
              type: 'learn',
              title: 'Concatenation',
              text: `\`+\` between two strings **concatenates** them (puts them end to end). It does not add spaces: include them yourself.

\`+\` only works between strings: \`"Age: " + 30\` raises a \`TypeError\`. Convert the number with \`str(30)\`.

The reverse also exists: \`int("42")\` and \`float("4.5")\` turn text into numbers.`,
              code: `first = "Ada"
last = "Lovelace"
full = first + " " + last
print("Born in " + str(1815))`,
            },
            {
              type: 'learn',
              title: 'f-strings',
              text: `An **f-string** (an \`f\` before the quotes) inserts values between \`{ }\` directly, converting them for you. It is the modern, readable way to build text.

After a colon you can **format** the value: \`{price:.2f}\` shows 2 decimals, \`{n:,}\` adds thousands separators.`,
              code: `item = "lamp"
price = 19.5
print(f"The {item} costs {price:.2f} euros")
# The lamp costs 19.50 euros`,
            },
            {
              type: 'learn',
              title: 'Multi-line strings',
              text: `Three quotes, \`"""..."""\`, make a string that spans several lines: the line breaks are kept. Handy for long messages, and for **docstrings** (the description at the top of a function).`,
              code: `poem = """Roses are red,
Python is fun."""
print(poem)`,
            },
            {
              type: 'choice',
              prompt: 'What does "3" + "4" give?',
              options: ['"34"', '7', 'An error'],
              answer: 0,
              explanation: 'Both are strings, so + glues them. int("3") + int("4") would give 7.',
            },
            {
              type: 'choice',
              prompt: 'Which line displays: Total: 5.00?',
              options: ['print(f"Total: {5:.2f}")', 'print("Total: " + 5.00)', 'print(f"Total: {5}")'],
              answer: 0,
              explanation: ':.2f formats with 2 decimals. The second line is a TypeError, the third shows Total: 5.',
            },
          ],
        },
      ],
    },
    {
      id: 'pyb-u2',
      title: 'Control flow',
      lessons: [
        {
          id: 'pyb-2-1',
          title: 'Booleans and if',
          steps: [
            {
              type: 'learn',
              title: 'Boolean expressions',
              text: `A **boolean** is \`True\` or \`False\` (capital letter). **Comparisons** produce booleans:

- \`==\` equal, \`!=\` not equal;
- \`>\`, \`<\`, \`>=\`, \`<=\`.

Do not confuse \`=\` (assign a value) and \`==\` (compare two values).`,
              code: `print(5 > 3)          # True
print("cat" == "Cat") # False: case matters
is_raining = False`,
            },
            {
              type: 'learn',
              title: 'if, else, elif',
              text: `\`if condition:\` runs the **indented** block below only when the condition is \`True\`. The colon and the indentation (4 spaces) are required: they define the block.

- \`else:\` runs when the condition is false;
- \`elif condition:\` (else if) tests another condition.

Python checks the branches **in order** and runs only the **first** true one.`,
              code: `temperature = 18
if temperature >= 25:
    print("T-shirt")
elif temperature >= 15:
    print("Sweater")
else:
    print("Coat")`,
            },
            {
              type: 'choice',
              prompt: 'With temperature = 30, what does the code above print?',
              options: ['T-shirt', 'T-shirt then Sweater', 'Sweater'],
              answer: 0,
              explanation: '30 >= 25 is true: the first branch runs and the others are skipped, even though 30 >= 15 is also true.',
            },
            {
              type: 'order',
              prompt: 'Put this program in order:',
              options: ['age = 20', 'if age >= 18:', '    print("adult")', 'else:', '    print("minor")'],
              explanation: 'The variable first, then if with its indented block, then else with its own block.',
            },
          ],
        },
        {
          id: 'pyb-2-2',
          title: 'and, or, not',
          steps: [
            {
              type: 'learn',
              title: 'Boolean operators',
              text: `Combine conditions with:

- \`and\`: true only if **both** sides are true;
- \`or\`: true if **at least one** side is true;
- \`not\`: reverses a boolean.

Priority: \`not\` first, then \`and\`, then \`or\`. Add parentheses as soon as you mix them.`,
              code: `credits = 120
gpa = 3.4
if credits >= 120 and gpa >= 2.0:
    print("You can graduate")
if not credits >= 120 or not gpa >= 2.0:
    print("Not yet")`,
            },
            {
              type: 'learn',
              title: 'Truthy and falsy',
              text: `In a condition, values that are not booleans are converted: \`0\`, \`0.0\`, \`""\` (empty string), \`[]\` (empty list) and \`None\` count as **false**; everything else as **true**.

So \`if name:\` means "if the name is not empty".`,
              code: `name = ""
if not name:
    print("Please enter your name")`,
            },
            {
              type: 'choice',
              prompt: 'What is True and not False?',
              options: ['True', 'False', 'An error'],
              answer: 0,
              explanation: 'not False is True, and True and True is True.',
            },
            {
              type: 'choice',
              prompt: 'Which condition is true for x = 7?',
              options: ['x > 5 and x < 10', 'x < 5 or x > 10', 'not x > 5'],
              answer: 0,
              explanation: '7 is between 5 and 10. Python also accepts the chained form 5 < x < 10.',
            },
          ],
        },
      ],
    },
    {
      id: 'pyb-u3',
      title: 'Lists',
      lessons: [
        {
          id: 'pyb-3-1',
          title: 'Creating and reading lists',
          steps: [
            {
              type: 'learn',
              title: 'Lists',
              text: `A **list** stores several values **in order**, between square brackets, separated by commas:

\`heights = [161, 164, 156]\`

A list can mix types, contain other lists, or be empty: \`[]\`.

- \`len(lst)\`: the number of items;
- \`lst.append(x)\`: adds one item **at the end** (changes the list);
- \`lst1 + lst2\`: a **new** list with both.`,
              code: `orders = ["daisy", "rose"]
orders.append("tulip")
print(orders)        # ['daisy', 'rose', 'tulip']
print(len(orders))   # 3
more = orders + ["lily"]`,
            },
            {
              type: 'learn',
              title: 'Indexes',
              text: `Each item has an **index**, its position, starting at **0**: the first item is \`lst[0]\`.

Negative indexes count from the end: \`lst[-1]\` is the last item, \`lst[-2]\` the one before.

An index that does not exist raises an \`IndexError\`. You can also replace an item: \`lst[1] = "new"\`.`,
              code: `names = ["Ada", "Grace", "Linus"]
print(names[0])    # Ada
print(names[-1])   # Linus
names[1] = "Guido"`,
            },
            {
              type: 'choice',
              prompt: 'With colors = ["red", "green", "blue"], what is colors[1]?',
              options: ['"green"', '"red"', '"blue"'],
              answer: 0,
              explanation: 'Indexes start at 0: red is 0, green is 1.',
            },
            {
              type: 'choice',
              prompt: 'Which expression gives the last item of any list lst?',
              options: ['lst[-1]', 'lst[len(lst)]', 'lst[last]'],
              answer: 0,
              explanation: 'lst[len(lst)] is one past the end: IndexError. lst[len(lst) - 1] works but -1 is simpler.',
            },
          ],
        },
        {
          id: 'pyb-3-2',
          title: 'Working with lists',
          steps: [
            {
              type: 'learn',
              title: 'Slicing',
              text: `\`lst[start:end]\` returns a **new** list from \`start\` up to, but **not including**, \`end\`.

- \`lst[:3]\`: the first 3 items;
- \`lst[2:]\`: from index 2 to the end;
- \`lst[-2:]\`: the last 2 items.`,
              code: `letters = ["a", "b", "c", "d", "e"]
print(letters[1:4])   # ['b', 'c', 'd']
print(letters[:2])    # ['a', 'b']
print(letters[-2:])   # ['d', 'e']`,
            },
            {
              type: 'learn',
              title: 'Useful list tools',
              text: `- \`lst.insert(i, x)\`: inserts \`x\` at index \`i\`;
- \`lst.pop()\`: removes and **returns** the last item (\`pop(i)\` for index \`i\`);
- \`lst.remove(x)\`: removes the first \`x\`;
- \`lst.count(x)\`: how many times \`x\` appears;
- \`lst.sort()\`: sorts the list **in place** (returns \`None\`); \`sorted(lst)\` returns a **new** sorted list;
- \`range(n)\`: the numbers 0 to n-1; \`list(range(2, 10, 2))\` is \`[2, 4, 6, 8]\`;
- \`zip(a, b)\`: pairs items of two lists.`,
              code: `scores = [7, 3, 9]
scores.sort()          # [3, 7, 9]
top = sorted(scores, reverse=True)
last = scores.pop()    # 9
pairs = list(zip(["Ada", "Bob"], [12, 15]))  # [('Ada', 12), ('Bob', 15)]`,
            },
            {
              type: 'learn',
              title: 'Lists of lists',
              text: `A list can contain lists: a **two-dimensional** list, like a table. \`grid[row][column]\` reads one cell.`,
              code: `class_grades = [["Ada", 18], ["Bob", 14]]
print(class_grades[1][0])   # Bob
class_grades[0][1] = 19`,
            },
            {
              type: 'choice',
              prompt: 'What does nums = [3, 1, 2]; result = nums.sort() put in result?',
              options: ['None', '[1, 2, 3]', '[3, 1, 2]'],
              answer: 0,
              explanation: 'sort() changes nums itself and returns None. Use sorted(nums) to get a new sorted list.',
            },
            {
              type: 'input',
              prompt: 'How many items does list(range(5)) contain?',
              answers: ['5'],
              explanation: 'range(5) gives 0, 1, 2, 3, 4: five numbers.',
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
          title: 'for and while',
          steps: [
            {
              type: 'learn',
              title: 'for loops',
              text: `A \`for\` loop repeats its indented block **once per item** of a collection; the loop variable takes each value in turn.

\`for i in range(n):\` repeats n times, with i from 0 to n-1. If you do not need the value, name it \`_\`.`,
              code: `ingredients = ["milk", "sugar", "vanilla"]
for ingredient in ingredients:
    print(ingredient)

for i in range(3):
    print("Hip hip hooray!")`,
            },
            {
              type: 'learn',
              title: 'while loops',
              text: `\`while condition:\` repeats **as long as** the condition is true. Something in the loop must change, or it never ends (an **infinite loop**).

Use \`for\` when you know what to go through, \`while\` when you repeat until something happens.`,
              code: `count = 0
while count <= 3:
    print(count)
    count += 1`,
            },
            {
              type: 'learn',
              title: 'break and continue',
              text: `- \`break\` leaves the loop immediately;
- \`continue\` skips to the next turn.

Typical use: \`break\` when you found what you searched for, \`continue\` to ignore some items.`,
              code: `for item in ["shirt", "pants", "knit dress", "socks"]:
    if item == "knit dress":
        print("Found it!")
        break
for n in [1, -2, 3]:
    if n < 0:
        continue
    print(n)   # 1 then 3`,
            },
            {
              type: 'choice',
              prompt: 'How many times does this print?',
              code: `for i in range(2, 6):
    print(i)`,
              options: ['4', '5', '6'],
              answer: 0,
              explanation: 'range(2, 6) gives 2, 3, 4, 5: the end is excluded.',
            },
            {
              type: 'choice',
              prompt: 'This loop never stops. Why?',
              code: `n = 10
while n > 0:
    print(n)`,
              options: ['n never changes: add n -= 1 in the loop', 'while needs range', 'print stops loops'],
              answer: 0,
              explanation: 'The condition stays true forever. Something inside the loop must move it toward false.',
            },
          ],
        },
        {
          id: 'pyb-4-2',
          title: 'Nested loops and comprehensions',
          steps: [
            {
              type: 'learn',
              title: 'Nested loops',
              text: `A loop inside a loop: for each turn of the outer loop, the inner loop runs completely. Typical for lists of lists.`,
              code: `teams = [["Ada", "Bob"], ["Cy", "Di", "Ed"]]
for team in teams:
    for player in team:
        print(player)`,
            },
            {
              type: 'learn',
              title: 'List comprehensions',
              text: `A **list comprehension** builds a list in one line, from another collection:

\`[expression for item in collection if condition]\`

It replaces the "empty list + for + append" pattern when the logic is short. The \`if\` part is optional.`,
              code: `numbers = [2, -1, 79, 33, -45]
doubled = [n * 2 for n in numbers]
negatives = [n for n in numbers if n < 0]   # [-1, -45]`,
            },
            {
              type: 'choice',
              prompt: 'What is [x * x for x in range(4)]?',
              options: ['[0, 1, 4, 9]', '[1, 4, 9, 16]', '[0, 2, 4, 6]'],
              answer: 0,
              explanation: 'range(4) is 0, 1, 2, 3, each squared.',
            },
          ],
        },
      ],
    },
    {
      id: 'pyb-u5',
      title: 'Functions',
      lessons: [
        {
          id: 'pyb-5-1',
          title: 'Defining functions',
          steps: [
            {
              type: 'learn',
              title: 'Why functions',
              text: `A **function** is a named, reusable block of code. Write it once, **call** it as often as needed: less repetition, fewer bugs, and code that reads like a description of what it does.

\`def name(parameters):\` followed by an indented block **defines** it. Nothing runs until you **call** it: \`name(arguments)\`.`,
              code: `def greet():
    print("Welcome!")

greet()   # Welcome!
greet()   # Welcome!`,
            },
            {
              type: 'learn',
              title: 'Parameters and arguments',
              text: `**Parameters** are the names in the definition; **arguments** are the values given at the call. They are matched by position, or by name (**keyword arguments**): \`trip(origin="Paris", destination="Lyon")\`.

A parameter can have a **default value**, used when the argument is missing: \`def greet(name="friend"):\`.`,
              code: `def trip(origin, destination="Nice"):
    print(f"From {origin} to {destination}")

trip("Paris")                 # From Paris to Nice
trip("Lyon", "Lille")
trip(destination="Brest", origin="Caen")`,
            },
            {
              type: 'learn',
              title: 'return',
              text: `\`return value\` ends the function and **sends a value back** to the caller, who can store it or use it in a calculation. Without \`return\`, a function returns \`None\`.

\`print\` only **shows** a value; \`return\` **gives** it back. Tests and other code can use a returned value, not a printed one.

A function can return several values, separated by commas: they come back as a tuple you can unpack.`,
              code: `def square(n):
    return n * n

area = square(4) + square(3)   # 25

def min_max(nums):
    return min(nums), max(nums)

low, high = min_max([4, 9, 1])`,
            },
            {
              type: 'learn',
              title: 'Scope',
              text: `A variable created **inside** a function only exists there (local **scope**): the rest of the program cannot see it. Variables defined outside can be **read** inside, but pass values as parameters rather than relying on that.`,
              code: `def make_total():
    total = 10   # local
    return total

print(make_total())  # 10
# print(total)       # NameError`,
            },
            {
              type: 'choice',
              prompt: 'What is the value of result?',
              code: `def double(n):
    print(n * 2)

result = double(5)`,
              options: ['None', '10', '5'],
              answer: 0,
              explanation: 'double prints 10 but returns nothing, so result is None. Replace print with return.',
            },
            {
              type: 'choice',
              prompt: 'def f(a, b=2): return a * b. What does f(3) return?',
              options: ['6', '3', 'An error'],
              answer: 0,
              explanation: 'b takes its default value 2.',
            },
          ],
        },
      ],
    },
    {
      id: 'pyb-u6',
      title: 'Strings',
      lessons: [
        {
          id: 'pyb-6-1',
          title: 'Strings are sequences',
          steps: [
            {
              type: 'learn',
              title: 'Indexes and slices',
              text: `A string is a sequence of characters: it is indexed and sliced **like a list**. \`word[0]\` is the first character, \`word[-1]\` the last, \`word[1:4]\` a slice, \`len(word)\` its length.

You can loop over it: \`for letter in word:\`. And \`in\` tests if a piece is inside: \`"py" in "python"\` is \`True\`.`,
              code: `word = "python"
print(word[0], word[-1])   # p n
print(word[:2])            # py
print("th" in word)        # True`,
            },
            {
              type: 'learn',
              title: 'Strings are immutable',
              text: `You **cannot** change a character in place: \`word[0] = "P"\` raises a \`TypeError\`. Build a **new** string instead, and reassign it if needed.

To put a quote inside a string, **escape** it with a backslash: \`"She said \\"hi\\""\`. \`\\n\` is a line break.`,
              code: `word = "python"
word = "P" + word[1:]      # "Python"
print("Line 1\\nLine 2")`,
            },
            {
              type: 'choice',
              prompt: 'What does "banana"[1:4] give?',
              options: ['"ana"', '"ban"', '"anan"'],
              answer: 0,
              explanation: 'Indexes 1, 2, 3: a, n, a.',
            },
          ],
        },
        {
          id: 'pyb-6-2',
          title: 'String methods',
          steps: [
            {
              type: 'learn',
              title: 'Changing case and cleaning',
              text: `**Methods** are functions attached to a value, called with a dot. They return a **new** string:

- \`s.lower()\`, \`s.upper()\`, \`s.title()\` (Each Word Capitalized);
- \`s.strip()\`: removes spaces (and line breaks) at both ends;
- \`s.replace(old, new)\`: replaces every occurrence;
- \`s.find(x)\`: the index of \`x\`, or -1 if absent;
- \`s.startswith(x)\`, \`s.endswith(x)\`: booleans.`,
              code: `raw = "  Ada LOVELACE \\n"
name = raw.strip().title()   # "Ada Lovelace"
print(name.replace("Ada", "A."))`,
            },
            {
              type: 'learn',
              title: 'split and join',
              text: `- \`s.split(sep)\` cuts a string into a **list** at each separator (spaces by default);
- \`sep.join(list)\` does the opposite: glues a list of strings with \`sep\` between them.

Together they are the everyday tools to read and rebuild text data.`,
              code: `line = "Ada,36,London"
parts = line.split(",")     # ['Ada', '36', 'London']
print(" - ".join(parts))    # Ada - 36 - London`,
            },
            {
              type: 'choice',
              prompt: 'What does "a b  c".split() give?',
              options: ['["a", "b", "c"]', '["a", "b", "", "c"]', '"abc"'],
              answer: 0,
              explanation: 'Without argument, split cuts on any run of whitespace and drops empty pieces.',
            },
            {
              type: 'choice',
              prompt: 'name = "ada"; name.upper(); print(name). What is printed?',
              options: ['ada', 'ADA', 'An error'],
              answer: 0,
              explanation: 'Strings are immutable: upper() returns a new string, which was not stored. Write name = name.upper().',
            },
          ],
        },
      ],
    },
    {
      id: 'pyb-u7',
      title: 'Dictionaries',
      lessons: [
        {
          id: 'pyb-7-1',
          title: 'Dictionaries',
          steps: [
            {
              type: 'learn',
              title: 'Keys and values',
              text: `A **dictionary** stores **key → value** pairs between braces: \`{"avocado": 6, "lemon": 2}\`. You find a value by its **key**, not by a position.

- \`d[key]\` reads a value (\`KeyError\` if the key is missing);
- \`d[key] = value\` adds or replaces;
- \`d.get(key, default)\` reads without error, returning \`default\` if absent;
- \`del d[key]\` or \`d.pop(key)\` removes.

Keys are unique and must be immutable (strings, numbers, tuples).`,
              code: `menu = {"oatmeal": 3, "avocado toast": 6}
menu["cheesecake"] = 8
print(menu.get("pizza", 0))   # 0
del menu["oatmeal"]`,
            },
            {
              type: 'learn',
              title: 'Looping over a dictionary',
              text: `- \`for key in d:\` goes through the keys;
- \`d.values()\`: the values;
- \`d.items()\`: \`(key, value)\` pairs, unpacked with \`for key, value in d.items():\`;
- \`key in d\`: tests if a key exists.

A **dict comprehension** builds a dictionary in one line: \`{k: v for k, v in pairs}\`.`,
              code: `stock = {"apple": 3, "pear": 0}
for fruit, count in stock.items():
    print(f"{fruit}: {count}")
in_stock = {f: c for f, c in stock.items() if c > 0}`,
            },
            {
              type: 'choice',
              prompt: 'With d = {"a": 1}, what does d.get("b", 0) return?',
              options: ['0', 'None', 'KeyError'],
              answer: 0,
              explanation: 'get returns the default when the key is missing. d["b"] would raise a KeyError.',
            },
            {
              type: 'choice',
              prompt: 'Which loop gives both the key and the value?',
              options: ['for k, v in d.items():', 'for k, v in d:', 'for k in d.values():'],
              answer: 0,
              explanation: 'items() yields pairs. Looping over d directly gives only the keys.',
            },
          ],
        },
      ],
    },
    {
      id: 'pyb-u8',
      title: 'Modules, errors and files',
      lessons: [
        {
          id: 'pyb-8-1',
          title: 'Modules',
          steps: [
            {
              type: 'learn',
              title: 'import',
              text: `A **module** is a file of Python code you can reuse. Python's **standard library** comes with hundreds: \`math\`, \`random\`, \`datetime\`, \`json\`, \`csv\`…

- \`import math\` then \`math.sqrt(16)\`;
- \`from math import sqrt\` then \`sqrt(16)\`;
- \`import datetime as dt\`: a shorter **alias**.

Avoid \`from module import *\`: you no longer know where names come from.`,
              code: `import random
from datetime import date

print(random.randint(1, 6))      # a die roll
print(random.choice(["a", "b"]))
print(date(2026, 12, 25).weekday())`,
            },
            {
              type: 'learn',
              title: 'Random, but reproducible',
              text: `\`random\` gives pseudo-random numbers. \`random.seed(n)\` fixes the starting point, so the "random" sequence is the same every run: essential to **test** code that uses randomness.`,
              code: `import random
random.seed(42)
print(random.randint(1, 100))   # always the same number with seed 42`,
            },
            {
              type: 'choice',
              prompt: 'After from math import pi, how do you use it?',
              options: ['pi', 'math.pi', 'math(pi)'],
              answer: 0,
              explanation: 'from … import brings the name itself. With import math, you would write math.pi.',
            },
          ],
        },
        {
          id: 'pyb-8-2',
          title: 'Handling errors',
          steps: [
            {
              type: 'learn',
              title: 'try and except',
              text: `Some errors cannot be avoided: a user types "abc" where a number is expected, a file is missing. \`try\` runs risky code, \`except\` handles the error instead of crashing.

Catch the **specific** error you expect (\`ValueError\`, \`KeyError\`, \`ZeroDivisionError\`…), not everything: a bare \`except:\` hides real bugs.

- \`else:\` runs if no error happened;
- \`finally:\` always runs (cleanup).`,
              code: `text = "abc"
try:
    n = int(text)
except ValueError:
    print("Please type a number")
    n = 0`,
            },
            {
              type: 'learn',
              title: 'raise',
              text: `Your own functions can signal a problem with \`raise\`: \`raise ValueError("age must be positive")\`. The caller decides how to handle it. A clear message saves debugging time.`,
              code: `def set_age(age):
    if age < 0:
        raise ValueError("age must be positive")
    return age`,
            },
            {
              type: 'choice',
              prompt: 'Which error does int("12a") raise?',
              options: ['ValueError', 'TypeError', 'NameError'],
              answer: 0,
              explanation: 'The type is right (a string) but its value cannot become a number: ValueError.',
            },
          ],
        },
        {
          id: 'pyb-8-3',
          title: 'Files, CSV and JSON',
          steps: [
            {
              type: 'learn',
              title: 'Reading and writing files',
              text: `\`open(path)\` opens a file. Always use it with \`with\`: the file is closed automatically, even after an error.

- \`"r"\` (default) to read: \`f.read()\` gives all the text, \`for line in f:\` goes line by line;
- \`"w"\` to write (replaces the content), \`"a"\` to append: \`f.write(text)\` (add \`\\n\` yourself).`,
              code: `with open("notes.txt", "w") as f:
    f.write("first line\\n")

with open("notes.txt") as f:
    for line in f:
        print(line.strip())`,
            },
            {
              type: 'learn',
              title: 'CSV and JSON',
              text: `- **CSV** (comma-separated values) is a table in text. \`csv.DictReader(f)\` reads each row as a dictionary keyed by the header line.
- **JSON** is the format of web APIs: objects \`{}\`, lists \`[]\`, strings, numbers, true/false/null. \`json.loads(text)\` turns JSON text into Python dicts and lists; \`json.dumps(data)\` does the reverse (\`json.load(f)\` / \`json.dump(data, f)\` work with files).

Both modules also accept any text, which is handy for tests.`,
              code: `import csv, io, json

rows = list(csv.DictReader(io.StringIO("name,age\\nAda,36\\n")))
print(rows[0]["name"])          # Ada

data = json.loads('{"likes": ["tea", "cats"]}')
print(data["likes"][1])         # cats`,
            },
            {
              type: 'choice',
              prompt: 'Why open files with with open(...) as f?',
              options: ['The file is closed automatically, even if an error happens', 'It reads faster', 'It is required to write'],
              answer: 0,
              explanation: 'Forgotten open files leak resources and can lose written data.',
            },
            {
              type: 'choice',
              prompt: 'What does csv.DictReader give for each row?',
              options: ['A dictionary keyed by the column names', 'A single string', 'A list of numbers'],
              answer: 0,
              explanation: 'Values stay strings: convert numbers with int() or float().',
            },
          ],
        },
      ],
    },
    {
      id: 'pyb-u9',
      title: 'Classes',
      lessons: [
        {
          id: 'pyb-9-1',
          title: 'Classes and objects',
          steps: [
            {
              type: 'learn',
              title: 'A blueprint',
              text: `A **class** is a blueprint for a kind of object; each object built from it is an **instance**. You already use classes: \`str\`, \`list\` and \`dict\` are classes, and \`"hi"\` is an instance of \`str\`.

\`class Name:\` defines one (names in **CamelCase**). Call it like a function to create an instance: \`Name()\`.`,
              code: `class Facade:
    pass

facade_1 = Facade()
print(type(facade_1))`,
            },
            {
              type: 'learn',
              title: '__init__, self and attributes',
              text: `- \`__init__\` (the **constructor**) runs automatically when an instance is created;
- \`self\` is the instance being worked on: always the **first parameter** of a method, passed by Python for you;
- \`self.name = value\` stores an **attribute** on the instance; each instance has its own values.

A **method** is a function defined in the class; call it on an instance: \`obj.method()\`.`,
              code: `class Circle:
    def __init__(self, radius):
        self.radius = radius

    def area(self):
        return 3.14 * self.radius ** 2

pizza = Circle(12)
print(pizza.area())`,
            },
            {
              type: 'learn',
              title: 'String representation',
              text: `\`print(obj)\` shows something like \`<__main__.Circle object at 0x…>\`. Define \`__repr__\` to return a readable description: it is used by \`print\`, the console and debuggers.`,
              code: `class Circle:
    def __init__(self, radius):
        self.radius = radius

    def __repr__(self):
        return f"Circle with radius {self.radius}"`,
            },
            {
              type: 'choice',
              prompt: 'What is self in a method?',
              options: ['The instance the method is called on', 'The class itself', 'A reserved global variable'],
              answer: 0,
              explanation: 'pizza.area() passes pizza as self automatically.',
            },
            {
              type: 'choice',
              prompt: 'When does __init__ run?',
              options: ['When an instance is created', 'When the class is defined', 'Before each method call'],
              answer: 0,
              explanation: 'Circle(12) creates the object, then calls __init__ on it with 12.',
            },
          ],
        },
        {
          id: 'pyb-9-2',
          title: 'Inheritance',
          steps: [
            {
              type: 'learn',
              title: 'Inheriting from a class',
              text: `\`class Child(Parent):\` creates a class that **inherits** every attribute and method of \`Parent\`. The child can add new methods, or **override** existing ones by redefining them.

\`super().method(...)\` calls the parent's version, typically in \`__init__\` to reuse its setup.`,
              code: `class Bin:
    def __init__(self, capacity):
        self.capacity = capacity

class RecyclingBin(Bin):
    def __init__(self, capacity, material):
        super().__init__(capacity)
        self.material = material`,
            },
            {
              type: 'learn',
              title: 'Dunder methods',
              text: `Methods named with double underscores (**dunder**) let your objects work with Python's syntax:

- \`__len__\`: used by \`len(obj)\`;
- \`__eq__\`: used by \`==\`;
- \`__add__\`: used by \`+\`;
- \`__contains__\`: used by \`in\`.`,
              code: `class Playlist:
    def __init__(self, songs):
        self.songs = songs

    def __len__(self):
        return len(self.songs)

print(len(Playlist(["a", "b"])))   # 2`,
            },
            {
              type: 'choice',
              prompt: 'class Dog(Animal): defines a speak method that Animal already has. Which one runs for a Dog?',
              options: ['Dog.speak: the child overrides the parent', 'Animal.speak', 'Both, one after the other'],
              answer: 0,
              explanation: 'Python looks in the class of the object first, then in its parents.',
            },
          ],
        },
      ],
    },
  ],
  resources: [
    { title: 'Codecademy – Learn Python 3', url: 'https://www.codecademy.com/learn/learn-python-3' },
    { title: 'The official Python tutorial', url: 'https://docs.python.org/3/tutorial/' },
    { title: 'Automate the Boring Stuff with Python (free book)', url: 'https://automatetheboringstuff.com/' },
    { title: 'Python Tutor – see your code run step by step', url: 'https://pythontutor.com/python-compiler.html' },
  ],
} satisfies Course;
