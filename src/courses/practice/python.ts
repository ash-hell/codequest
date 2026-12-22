import type { Practice } from './index';

// Exercises after the projects of Codecademy's original "Learn Python" (2017), in Python 3.
const CC = 'https://www.codecademy.com/learn/learn-python';
const unit = (title: string) => ({ title: `Codecademy Learn Python – ${title}`, url: CC });
const NOTE = `

Python runs inside the app: the first run downloads Python (needs a connection).`;

export default {
  'pyb-1-1': {
    source: unit('Python Syntax · Tip Calculator'),
    practice: [
      {
        type: 'code', lang: 'python',
        prompt: `Create three variables:

- \`my_int\` set to \`7\`;
- \`my_float\` set to \`1.23\`;
- \`my_bool\` set to \`True\`.

Then **reassign** \`my_int\` to \`3\`.${NOTE}`,
        starter: `# my_int = ...
`,
        tests: `expect(my_int, 3, "my_int was reassigned to 3")
expect(my_float, 1.23, "my_float is 1.23")
expect(my_bool, True, "my_bool is True")`,
        concept: { title: 'Creating and reassigning', text: 'A variable is created the first time you write `name = value`. Writing `name = other_value` later **replaces** the value. Booleans are `True` / `False`, with a capital letter.', code: 'lives = 5\nlives = 4      # reassigned\nhappy = True' },
        hint: 'Four lines: my_int = 7, my_float = 1.23, my_bool = True, then my_int = 3.',
        solution: `my_int = 7
my_float = 1.23
my_bool = True
my_int = 3`,
        explanation: 'Python keeps only the last value: my_int is 3 at the end.',
      },
      {
        type: 'code', lang: 'python',
        prompt: `**Tip Calculator.** A meal costs \`44.50\`. Compute:

- \`meal\` with the tax added: tax is **6.75 %**;
- \`total\`: \`meal\` plus a **15 %** tip on it.

Print \`total\` with 2 decimals: \`print(f"{total:.2f}")\`.${NOTE}`,
        starter: `meal = 44.50
tax = 0.0675
tip = 0.15

# meal = ...
# total = ...
`,
        tests: `expect(round(meal, 2), 47.5, "meal includes the tax")
expect(round(total, 2), 54.63, "total includes the tip")`,
        concept: { title: 'Percentages', text: 'Adding **x %** to a value means multiplying it by `1 + x / 100`. A variable can be used in its own new value: `meal = meal + meal * tax`.', code: 'price = 20\nprice = price + price * 0.10   # +10 % → 22.0' },
        hint: 'meal = meal + meal * tax, then total = meal + meal * tip.',
        solution: `meal = 44.50
tax = 0.0675
tip = 0.15

meal = meal + meal * tax
total = meal + meal * tip
print(f"{total:.2f}")`,
        explanation: 'The tip is computed on the price with tax, like in the original project: 44.50 → 47.50 → 54.63.',
      },
    ],
  },
  'pyb-1-2': {
    source: unit('Strings & Console Output · Date and Time'),
    practice: [
      {
        type: 'code', lang: 'python',
        prompt: `With \`parrot = "Norwegian Blue"\`, create:

- \`length\`: its number of characters;
- \`shout\`: the text in upper case;
- \`first\`: its first letter.${NOTE}`,
        starter: `parrot = "Norwegian Blue"

`,
        tests: `expect(length, 14, "length")
expect(shout, "NORWEGIAN BLUE", "shout")
expect(first, "N", "first")`,
        concept: { title: 'String tools', text: '`len(s)` counts characters (spaces too). `s.upper()` returns a new string in capitals: methods are called with a dot. `s[0]` is the first character.', code: 'word = "spam"\nlen(word)      # 4\nword.upper()   # "SPAM"\nword[0]        # "s"' },
        hint: 'length = len(parrot), shout = parrot.upper(), first = parrot[0].',
        solution: `parrot = "Norwegian Blue"

length = len(parrot)
shout = parrot.upper()
first = parrot[0]`,
        explanation: 'upper() does not change parrot: strings are immutable, it returns a new string.',
      },
      {
        type: 'code', lang: 'python',
        prompt: `Write a function \`receipt(name, price)\` that returns a line like:

\`Ada paid 12.50 euros\`

The price always has **2 decimals**. Use an f-string.${NOTE}`,
        starter: `def receipt(name, price):
    return name + " paid " + price + " euros"
`,
        tests: `expect(receipt("Ada", 12.5), "Ada paid 12.50 euros", "receipt('Ada', 12.5)")
expect(receipt("Linus", 3), "Linus paid 3.00 euros", "receipt('Linus', 3)")`,
        concept: { title: 'f-strings', text: 'Put an `f` before the quotes and the values between `{ }`. After a colon comes the **format**: `.2f` means a float with 2 decimals.', code: 'item = "tea"\ncost = 2.5\nprint(f"{item}: {cost:.2f}")   # tea: 2.50' },
        hint: 'return f"{name} paid {price:.2f} euros"',
        solution: `def receipt(name, price):
    return f"{name} paid {price:.2f} euros"`,
        explanation: 'The starter fails because + cannot join a string and a number. The f-string converts and formats in one go.',
      },
    ],
  },
  'pyb-2-1': {
    source: unit('Conditionals & Control Flow · PygLatin'),
    practice: [
      {
        type: 'code', lang: 'python',
        prompt: `Write \`grade(score)\` that returns:

- \`"A"\` from 90;
- \`"B"\` from 80;
- \`"C"\` from 70;
- \`"F"\` below.${NOTE}`,
        starter: `def grade(score):
    if score > 90:
        return "A"
`,
        tests: `expect(grade(95), "A", "grade(95)")
expect(grade(90), "A", "grade(90): 90 is an A")
expect(grade(85), "B", "grade(85)")
expect(grade(70), "C", "grade(70)")
expect(grade(12), "F", "grade(12)")`,
        concept: { title: 'Chained conditions', text: 'Test from the highest to the lowest with `if` / `elif`: the first true branch wins, so `elif score >= 80` only runs for scores under 90. `>=` includes the limit, `>` excludes it.', code: 'if temp >= 30:\n    label = "hot"\nelif temp >= 15:\n    label = "mild"\nelse:\n    label = "cold"' },
        hint: 'if score >= 90 … elif score >= 80 … elif score >= 70 … else: return "F".',
        solution: `def grade(score):
    if score >= 90:
        return "A"
    elif score >= 80:
        return "B"
    elif score >= 70:
        return "C"
    else:
        return "F"`,
        explanation: 'Order matters: testing >= 70 first would give "C" to everyone above 70.',
      },
      {
        type: 'code', lang: 'python',
        prompt: `**PygLatin.** Write \`pyg_latin(word)\`:

- if \`word\` is empty or not only letters (\`word.isalpha()\`), return \`"empty"\`;
- otherwise move the **first letter** to the end, add \`"ay"\`, all in **lower case**.

\`"Python"\` → \`"ythonpay"\`.${NOTE}`,
        starter: `pyg = "ay"

def pyg_latin(word):
    return word
`,
        tests: `expect(pyg_latin("Python"), "ythonpay", "Python")
expect(pyg_latin("dog"), "ogday", "dog")
expect(pyg_latin(""), "empty", "empty word")
expect(pyg_latin("42"), "empty", "not letters")`,
        concept: { title: 'Slices', text: '`s[1:]` is the string **from index 1 to the end**, so everything but the first letter. `s.isalpha()` is `True` only if the string has letters and nothing else (an empty string gives `False`).', code: 'word = "spam"\nword[0]     # "s"\nword[1:]    # "pam"\n"abc".isalpha()   # True\n"".isalpha()      # False' },
        hint: 'if not word.isalpha(): return "empty". Then word = word.lower() and return word[1:] + word[0] + pyg.',
        solution: `pyg = "ay"

def pyg_latin(word):
    if not word.isalpha():
        return "empty"
    word = word.lower()
    return word[1:] + word[0] + pyg`,
        explanation: 'isalpha() handles both cases (empty and digits) in one test, a guard clause before the real work.',
      },
    ],
  },
  'pyb-2-2': {
    source: unit('Functions · Taking a Vacation'),
    practice: [
      {
        type: 'code', lang: 'python',
        prompt: `Write \`hotel_cost(nights)\`: a night costs **140**.

Then \`plane_ride_cost(city)\`:

- \`"Charlotte"\`: 183;
- \`"Tampa"\`: 220;
- \`"Pittsburgh"\`: 222;
- \`"Los Angeles"\`: 475.${NOTE}`,
        starter: `def hotel_cost(nights):
    pass

def plane_ride_cost(city):
    pass
`,
        tests: `expect(hotel_cost(3), 420, "hotel_cost(3)")
expect(plane_ride_cost("Tampa"), 220, "Tampa")
expect(plane_ride_cost("Los Angeles"), 475, "Los Angeles")
expect(plane_ride_cost("Charlotte"), 183, "Charlotte")`,
        concept: { title: 'Returning a value', text: 'A function sends its result back with `return`. With several cases, return from each branch of an `if` / `elif`, or look the value up in a dictionary.', code: 'def ticket(age):\n    if age < 12:\n        return 5\n    return 9' },
        hint: 'return 140 * nights. For the plane, if city == "Charlotte": return 183, and so on.',
        solution: `def hotel_cost(nights):
    return 140 * nights

def plane_ride_cost(city):
    if city == "Charlotte":
        return 183
    elif city == "Tampa":
        return 220
    elif city == "Pittsburgh":
        return 222
    elif city == "Los Angeles":
        return 475`,
        explanation: 'pass does nothing, so the starter returned None. A dictionary {"Tampa": 220, …} would also work.',
      },
      {
        type: 'code', lang: 'python',
        prompt: `Write \`rental_car_cost(days)\`: **40** a day, minus **50** for 7 days or more, or minus **20** for 3 days or more.

Then \`trip_cost(city, days)\`: the sum of the hotel (\`days\` nights), the plane and the car. The two functions from the previous exercise are given.${NOTE}`,
        starter: `def hotel_cost(nights):
    return 140 * nights

def plane_ride_cost(city):
    return {"Charlotte": 183, "Tampa": 220, "Pittsburgh": 222, "Los Angeles": 475}[city]

def rental_car_cost(days):
    return 40 * days

def trip_cost(city, days):
    pass
`,
        tests: `expect(rental_car_cost(2), 80, "2 days: no discount")
expect(rental_car_cost(3), 100, "3 days: -20")
expect(rental_car_cost(7), 230, "7 days: -50 only")
expect(trip_cost("Los Angeles", 5), 1355, "trip_cost('Los Angeles', 5)")`,
        concept: { title: 'Functions calling functions', text: 'A function can use other functions: `trip_cost` just adds the results of the three others. Test the **biggest** discount first, so a 7-day rental does not get the 3-day one.', code: 'def total(n):\n    return price(n) + shipping(n)' },
        hint: 'cost = 40 * days; if days >= 7: cost -= 50; elif days >= 3: cost -= 20. trip_cost returns the sum of the three calls.',
        solution: `def hotel_cost(nights):
    return 140 * nights

def plane_ride_cost(city):
    return {"Charlotte": 183, "Tampa": 220, "Pittsburgh": 222, "Los Angeles": 475}[city]

def rental_car_cost(days):
    cost = 40 * days
    if days >= 7:
        cost -= 50
    elif days >= 3:
        cost -= 20
    return cost

def trip_cost(city, days):
    return hotel_cost(days) + plane_ride_cost(city) + rental_car_cost(days)`,
        explanation: '700 (hotel) + 475 (plane) + 180 (car: 200 - 20) = 1355. Small functions, each easy to test, combined at the end.',
      },
    ],
  },
  'pyb-3-1': {
    source: unit('Lists & Dictionaries · A Day at the Supermarket'),
    practice: [
      {
        type: 'code', lang: 'python',
        prompt: `Starting from \`zoo\`:

1. add \`"sloth"\` at the end;
2. create \`first_two\`: a slice with the first two animals;
3. create \`count\`: the number of animals.${NOTE}`,
        starter: `zoo = ["pangolin", "cassowary", "tiger"]

`,
        tests: `expect(zoo, ["pangolin", "cassowary", "tiger", "sloth"], "sloth was appended")
expect(first_two, ["pangolin", "cassowary"], "first_two")
expect(count, 4, "count")`,
        concept: { title: 'List basics', text: '`lst.append(x)` adds at the end (it changes the list itself). `lst[:2]` is a slice of the items 0 and 1. `len(lst)` counts the items.', code: 'pets = ["cat"]\npets.append("dog")\npets[:1]     # ["cat"]\nlen(pets)    # 2' },
        hint: 'zoo.append("sloth"); first_two = zoo[:2]; count = len(zoo)',
        solution: `zoo = ["pangolin", "cassowary", "tiger"]

zoo.append("sloth")
first_two = zoo[:2]
count = len(zoo)`,
        explanation: 'append changes the list in place and returns None: do not write zoo = zoo.append(...).',
      },
      {
        type: 'code', lang: 'python',
        prompt: `**A Day at the Supermarket.** Write \`compute_bill(food)\`: for each item of the list \`food\`, if it is **in stock**, add its price to the total and remove one from \`stock\`. Return the total.${NOTE}`,
        starter: `prices = {"banana": 4, "apple": 2, "orange": 1.5, "pear": 3}
stock = {"banana": 6, "apple": 0, "orange": 32, "pear": 15}

def compute_bill(food):
    total = 0
    return total
`,
        tests: `expect(compute_bill(["banana", "orange", "apple"]), 5.5, "apples are out of stock")
expect(stock["banana"], 5, "one banana left the stock")
expect(compute_bill(["pear", "pear"]), 6, "two pears")
expect(stock["pear"], 13, "the pear stock went down by 2")`,
        concept: { title: 'Looping and updating a dictionary', text: 'Go through the list with `for item in food:`. Read `prices[item]` and `stock[item]`; `stock[item] -= 1` changes the stored value. `total += x` is short for `total = total + x`.', code: 'counts = {"a": 2}\nfor key in ["a", "a"]:\n    if counts[key] > 0:\n        counts[key] -= 1' },
        hint: 'for item in food: if stock[item] > 0: total += prices[item]; stock[item] -= 1',
        solution: `prices = {"banana": 4, "apple": 2, "orange": 1.5, "pear": 3}
stock = {"banana": 6, "apple": 0, "orange": 32, "pear": 15}

def compute_bill(food):
    total = 0
    for item in food:
        if stock[item] > 0:
            total += prices[item]
            stock[item] -= 1
    return total`,
        explanation: 'The function changes the global stock dictionary: dictionaries are shared, not copied, when you use them in a function.',
      },
    ],
  },
  'pyb-3-2': {
    source: unit('Student Becomes the Teacher'),
    practice: [
      {
        type: 'code', lang: 'python',
        prompt: `Write \`average(numbers)\`: the average of a list of numbers, as a float.${NOTE}`,
        starter: `def average(numbers):
    return sum(numbers)
`,
        tests: `expect(average([80, 90, 100]), 90.0, "average([80, 90, 100])")
expect(average([1, 2]), 1.5, "average([1, 2])")`,
        concept: { title: 'Sum and length', text: '`sum(lst)` adds up a list of numbers and `len(lst)` counts it: the average is their division. `/` always returns a float.', code: 'marks = [10, 20]\nsum(marks) / len(marks)   # 15.0' },
        hint: 'return sum(numbers) / len(numbers)',
        solution: `def average(numbers):
    return sum(numbers) / len(numbers)`,
        explanation: 'With an empty list this would divide by zero: in real code, decide what to return in that case.',
      },
      {
        type: 'code', lang: 'python',
        prompt: `Write \`get_average(student)\`: the weighted average of a student dictionary: **10 %** homework, **30 %** quizzes, **60 %** tests (each is a list: use \`average\`).

Then \`letter(score)\`: \`"A"\` from 90, \`"B"\` from 80, \`"C"\` from 70, \`"D"\` from 60, otherwise \`"F"\`.${NOTE}`,
        starter: `lloyd = {"name": "Lloyd", "homework": [90.0, 97.0, 75.0, 92.0], "quizzes": [88.0, 40.0, 94.0], "tests": [75.0, 90.0]}

def average(numbers):
    return sum(numbers) / len(numbers)

def get_average(student):
    pass

def letter(score):
    pass
`,
        tests: `check(abs(get_average(lloyd) - 80.55) < 0.01, "Lloyd's weighted average is 80.55")
expect(letter(80.55), "B", "letter(80.55)")
expect(letter(59.9), "F", "letter(59.9)")
expect(letter(60), "D", "letter(60)")`,
        concept: { title: 'Weights', text: 'Compute each part with `average(student["homework"])`, multiply it by its weight, and add the three. The weights 0.1 + 0.3 + 0.6 make 1.', code: 'score = 0.5 * average(a) + 0.5 * average(b)' },
        hint: 'return 0.1 * average(student["homework"]) + 0.3 * average(student["quizzes"]) + 0.6 * average(student["tests"])',
        solution: `lloyd = {"name": "Lloyd", "homework": [90.0, 97.0, 75.0, 92.0], "quizzes": [88.0, 40.0, 94.0], "tests": [75.0, 90.0]}

def average(numbers):
    return sum(numbers) / len(numbers)

def get_average(student):
    return (0.1 * average(student["homework"])
            + 0.3 * average(student["quizzes"])
            + 0.6 * average(student["tests"]))

def letter(score):
    if score >= 90:
        return "A"
    elif score >= 80:
        return "B"
    elif score >= 70:
        return "C"
    elif score >= 60:
        return "D"
    return "F"`,
        explanation: 'Homework 88.5, quizzes 74, tests 82.5: 8.85 + 22.2 + 49.5 = 80.55, a B.',
      },
    ],
  },
  'pyb-4-1': {
    source: unit('Loops · Practice Makes Perfect'),
    practice: [
      {
        type: 'code', lang: 'python',
        prompt: `**Practice makes perfect.** Write \`is_prime(n)\`: \`True\` if \`n\` is a prime number (only divisible by 1 and itself), else \`False\`. Numbers below 2 are not prime.${NOTE}`,
        starter: `def is_prime(n):
    return True
`,
        tests: `expect(is_prime(2), True, "2 is prime")
expect(is_prime(13), True, "13 is prime")
expect(is_prime(15), False, "15 = 3 × 5")
expect(is_prime(1), False, "1 is not prime")`,
        concept: { title: 'A loop that stops early', text: 'Try every divisor with `for d in range(2, n):`. If `n % d == 0`, you found a divisor: `return False` stops the function at once. If the loop ends without finding one, return `True` after it.', code: 'def has_vowel(word):\n    for c in word:\n        if c in "aeiou":\n            return True\n    return False' },
        hint: 'if n < 2: return False. for d in range(2, n): if n % d == 0: return False. After the loop: return True.',
        solution: `def is_prime(n):
    if n < 2:
        return False
    for d in range(2, n):
        if n % d == 0:
            return False
    return True`,
        explanation: 'Testing divisors up to the square root of n (int(n ** 0.5) + 1) is enough and much faster for big numbers.',
      },
      {
        type: 'code', lang: 'python',
        prompt: `Write \`anti_vowel(text)\`: the same text **without vowels** (a, e, i, o, u, in upper or lower case). Use a loop.

\`"Hey You!"\` → \`"Hy Y!"\`${NOTE}`,
        starter: `def anti_vowel(text):
    result = ""
    return text
`,
        tests: `expect(anti_vowel("Hey You!"), "Hy Y!", "Hey You!")
expect(anti_vowel("AEIOUaeiou"), "", "only vowels")
expect(anti_vowel("rhythm"), "rhythm", "no vowels")`,
        concept: { title: 'Building a string in a loop', text: 'Start from an empty string and add the characters you keep: `result += c`. `c.lower() in "aeiou"` tests a vowel whatever its case.', code: 'digits = ""\nfor c in "a1b2":\n    if c.isdigit():\n        digits += c\n# digits == "12"' },
        hint: 'for c in text: if c.lower() not in "aeiou": result += c. Then return result.',
        solution: `def anti_vowel(text):
    result = ""
    for c in text:
        if c.lower() not in "aeiou":
            result += c
    return result`,
        explanation: 'In one line: "".join(c for c in text if c.lower() not in "aeiou").',
      },
    ],
  },
  'pyb-4-2': {
    source: unit('Lists and Functions · Battleship!'),
    practice: [
      {
        type: 'code', lang: 'python',
        prompt: `Write \`make_board(size)\`: a list of \`size\` rows, each a list of \`size\` \`"O"\`. Each row must be a **separate** list.${NOTE}`,
        starter: `def make_board(size):
    return [["O"] * size] * size
`,
        tests: `board = make_board(5)
expect(len(board), 5, "5 rows")
expect(board[0], ["O"] * 5, "rows of 5 O")
board[0][0] = "X"
expect(board[1][0], "O", "changing one row leaves the others alone")`,
        concept: { title: 'Separate rows', text: '`[row] * 5` repeats the **same** list 5 times. Build a new row at each turn of a loop (or a list comprehension) so the rows are independent.', code: 'grid = []\nfor _ in range(3):\n    grid.append([0] * 3)\n# or: grid = [[0] * 3 for _ in range(3)]' },
        hint: 'return [["O"] * size for _ in range(size)]',
        solution: `def make_board(size):
    return [["O"] * size for _ in range(size)]`,
        explanation: 'The starter looks right when printed, but all its rows are one list: a hit on one row would appear on all of them.',
      },
      {
        type: 'code', lang: 'python',
        prompt: `Write \`guess(board, ship_row, ship_col, row, col)\` that returns:

- \`"hit"\` if \`(row, col)\` is the ship;
- \`"off"\` if it is outside the board;
- \`"again"\` if that cell is already \`"X"\`;
- otherwise \`"miss"\`, after marking the cell \`"X"\`.${NOTE}`,
        starter: `def guess(board, ship_row, ship_col, row, col):
    return "miss"
`,
        tests: `board = [["O"] * 5 for _ in range(5)]
expect(guess(board, 1, 2, 1, 2), "hit", "hit")
expect(guess(board, 1, 2, 7, 0), "off", "outside the board")
expect(guess(board, 1, 2, 0, 0), "miss", "miss")
expect(board[0][0], "X", "the missed cell is marked")
expect(guess(board, 1, 2, 0, 0), "again", "same cell twice")`,
        concept: { title: 'Checking in the right order', text: 'Check the cases that would break the next ones first: a cell **outside** the board would make `board[row][col]` raise an `IndexError`. `0 <= row < len(board)` tests a range in one expression.', code: 'if not (0 <= i < len(items)):\n    return "out of range"\nvalue = items[i]' },
        hint: 'Order: hit, then off (not (0 <= row < len(board)) or not (0 <= col < len(board[0]))), then again, then mark and return "miss".',
        solution: `def guess(board, ship_row, ship_col, row, col):
    if row == ship_row and col == ship_col:
        return "hit"
    if not (0 <= row < len(board)) or not (0 <= col < len(board[0])):
        return "off"
    if board[row][col] == "X":
        return "again"
    board[row][col] = "X"
    return "miss"`,
        explanation: 'Each guard returns early, so the last lines only run on a valid, new cell. In Python, a negative index like -1 would not raise an error, which is why the range is tested explicitly.',
      },
    ],
  },
  'pyb-4-3': {
    source: unit('Advanced Topics in Python'),
    practice: [
      {
        type: 'code', lang: 'python',
        prompt: `With list comprehensions, create:

- \`evens\`: the even numbers from 0 to 20 included;
- \`cubes\`: the cubes (\`x ** 3\`) of 1 to 5.${NOTE}`,
        starter: `evens = []
cubes = []
`,
        tests: `expect(evens, [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20], "evens")
expect(cubes, [1, 8, 27, 64, 125], "cubes")`,
        concept: { title: 'Comprehensions', text: '`[expr for x in collection if condition]`: for each `x` that passes the condition, `expr` goes into the new list. `range(21)` stops at 20.', code: 'odds = [x for x in range(10) if x % 2 == 1]\ndoubles = [x * 2 for x in [1, 2, 3]]' },
        hint: 'evens = [x for x in range(21) if x % 2 == 0]; cubes = [x ** 3 for x in range(1, 6)]',
        solution: `evens = [x for x in range(21) if x % 2 == 0]
cubes = [x ** 3 for x in range(1, 6)]`,
        explanation: 'range(0, 21, 2) also gives the even numbers: list(range(0, 21, 2)).',
      },
      {
        type: 'code', lang: 'python',
        prompt: `Sort \`languages\` by **length**, shortest first, with \`sorted\` and a \`lambda\`: store it in \`by_length\`.

Then keep only the languages that contain an \`"a"\` in \`with_a\`, using \`filter\` and a \`lambda\` (turn the result into a list).${NOTE}`,
        starter: `languages = ["Python", "Go", "Rust", "JavaScript", "C"]

by_length = languages
with_a = languages
`,
        tests: `expect(by_length, ["C", "Go", "Rust", "Python", "JavaScript"], "by_length")
expect(with_a, ["JavaScript"], "with_a")`,
        concept: { title: 'key= and filter', text: '`sorted(lst, key=f)` sorts by the value `f(item)`. `filter(f, lst)` keeps the items where `f(item)` is true; wrap it in `list()` to get a list.', code: 'sorted(words, key=lambda w: w[-1])        # by last letter\nlist(filter(lambda n: n > 0, [-1, 2, 3]))  # [2, 3]' },
        hint: 'by_length = sorted(languages, key=lambda s: len(s)); with_a = list(filter(lambda s: "a" in s, languages))',
        solution: `languages = ["Python", "Go", "Rust", "JavaScript", "C"]

by_length = sorted(languages, key=lambda s: len(s))
with_a = list(filter(lambda s: "a" in s, languages))`,
        explanation: 'key=len works too: any function taking one item fits. "a" in s is case sensitive, so "Rust" and "Go" are left out.',
      },
    ],
  },
  'pyb-5-1': {
    source: unit('Introduction to Classes'),
    practice: [
      {
        type: 'code', lang: 'python',
        prompt: `Write a class \`Car\`:

- \`__init__(self, model, color, mpg)\` stores the three values as attributes;
- \`describe(self)\` returns \`"This is a red DeLorean with 88 MPG."\` (with the car's own values).${NOTE}`,
        starter: `class Car:
    pass
`,
        tests: `car = Car("DeLorean", "silver", 88)
expect(car.model, "DeLorean", "model attribute")
expect(car.mpg, 88, "mpg attribute")
expect(car.describe(), "This is a silver DeLorean with 88 MPG.", "describe()")`,
        concept: { title: 'Attributes and methods', text: 'In `__init__`, `self.name = name` stores a value on the object. Every method takes `self` first and reads the attributes through it.', code: 'class Dog:\n    def __init__(self, name):\n        self.name = name\n\n    def bark(self):\n        return f"{self.name} says woof"' },
        hint: 'self.model = model (same for color and mpg), and describe returns f"This is a {self.color} {self.model} with {self.mpg} MPG."',
        solution: `class Car:
    def __init__(self, model, color, mpg):
        self.model = model
        self.color = color
        self.mpg = mpg

    def describe(self):
        return f"This is a {self.color} {self.model} with {self.mpg} MPG."`,
        explanation: 'Each Car keeps its own attributes: two cars do not share their color.',
      },
      {
        type: 'code', lang: 'python',
        prompt: `Write \`ShoppingCart\`:

- \`__init__(self, owner)\`: stores \`owner\` and an empty dict \`items\`;
- \`add(self, product, price)\`: adds the product, unless it is already there;
- \`total(self)\`: the sum of the prices.

Then \`ElectricCart(ShoppingCart)\`, whose \`total\` adds **10** for delivery.${NOTE}`,
        starter: `class ShoppingCart:
    items = {}

    def __init__(self, owner):
        self.owner = owner
`,
        tests: `a = ShoppingCart("Ada")
a.add("book", 12)
a.add("book", 99)
a.add("pen", 3)
expect(a.total(), 15, "a product is only added once")
b = ShoppingCart("Bob")
expect(b.total(), 0, "each cart has its own items")
e = ElectricCart("Eve")
e.add("lamp", 20)
expect(e.total(), 30, "ElectricCart adds delivery")`,
        concept: { title: 'Instance attributes and super()', text: 'An attribute written in the class body (`items = {}`) is **shared** by all instances. Create it in `__init__` with `self.items = {}` so each object gets its own. In a child class, `super().total()` calls the parent version.', code: 'class Child(Parent):\n    def total(self):\n        return super().total() + 1' },
        hint: 'self.items = {} in __init__; add: if product not in self.items: self.items[product] = price; total: return sum(self.items.values()). ElectricCart.total returns super().total() + 10.',
        solution: `class ShoppingCart:
    def __init__(self, owner):
        self.owner = owner
        self.items = {}

    def add(self, product, price):
        if product not in self.items:
            self.items[product] = price

    def total(self):
        return sum(self.items.values())


class ElectricCart(ShoppingCart):
    def total(self):
        return super().total() + 10`,
        explanation: 'The class-level items = {} in the starter is a classic trap: every cart would share one dictionary.',
      },
    ],
  },
} satisfies Practice;
