import type { Practice } from './index';

// Exercises following the modules and mini-projects of Codecademy's "Learn Python 3" (rewritten, not copied).
const CC = 'https://www.codecademy.com/learn/learn-python-3';
const module = (title: string) => ({ title: `Codecademy Learn Python 3 – ${title}`, url: CC });
const NOTE = `

Python runs inside the app: the first run downloads Python (needs a connection).`;

export default {
  'pyb-1-1': {
    source: module('Hello World'),
    practice: [
      {
        type: 'code', lang: 'python',
        prompt: `Create two variables:

- \`name\`: your first name, as a string;
- \`greeting\`: the text \`"Hello, "\` followed by \`name\`.

Then print \`greeting\`.${NOTE}`,
        starter: `# name = ...
`,
        tests: `check(isinstance(name, str) and len(name) > 0, "name is a non-empty string")
expect(greeting, "Hello, " + name, "greeting is Hello, + name")`,
        concept: { title: 'Assigning strings', text: '`=` stores a value under a name. `+` glues two strings: `"Hello, " + name` builds a new string you can store in another variable.', code: 'city = "Kyoto"\nmessage = "I live in " + city\nprint(message)' },
        hint: 'name = "Ada" then greeting = "Hello, " + name, then print(greeting).',
        solution: `name = "Ada"
greeting = "Hello, " + name
print(greeting)`,
        explanation: 'If you change name, greeting must be recomputed: a variable stores a value, not a formula.',
      },
      {
        type: 'code', lang: 'python',
        prompt: `A coffee shop tracks its stock. Start with \`coffee_bags = 12\`. Today it:

1. sells 3 bags (reassign the variable);
2. receives a delivery of 10 bags.

At the end, \`coffee_bags\` must hold the right number.${NOTE}`,
        starter: `coffee_bags = 12
`,
        tests: `expect(coffee_bags, 19, "12 - 3 + 10 bags")`,
        concept: { title: 'Reassigning from the old value', text: 'The right side is computed first with the **current** value, then stored back: `stock = stock - 1`. The shortcut `stock -= 1` does the same.', code: 'lives = 3\nlives = lives - 1   # 2\nlives += 5          # 7' },
        hint: 'coffee_bags -= 3 then coffee_bags += 10.',
        solution: `coffee_bags = 12
coffee_bags -= 3
coffee_bags += 10`,
        explanation: 'Each line updates the stored value; the variable always holds the latest one.',
      },
    ],
  },
  'pyb-1-2': {
    source: module('Hello World · Receipts project'),
    practice: [
      {
        type: 'code', lang: 'python',
        prompt: `**Furniture receipt.** A customer buys one \`sofa\` (\`349.99\`) and two \`lamp\`s (\`24.50\` each). Compute:

- \`subtotal\`: the price of the items;
- \`tax\`: \`subtotal\` times \`sales_tax\`;
- \`total\`: \`subtotal\` plus \`tax\`.${NOTE}`,
        starter: `sofa = 349.99
lamp = 24.50
sales_tax = 0.088

# subtotal = ...
`,
        tests: `expect(round(subtotal, 2), 398.99, "subtotal")
expect(round(tax, 2), 35.11, "tax")
expect(round(total, 2), 434.1, "total")`,
        concept: { title: 'Calculations with variables', text: 'Variables can be used in calculations like numbers: `2 * lamp` is the price of two lamps. Store each step in its own well-named variable: the code reads like the receipt.', code: 'price = 10.0\ndiscount = price * 0.2\nfinal = price - discount' },
        hint: 'subtotal = sofa + 2 * lamp; tax = subtotal * sales_tax; total = subtotal + tax',
        solution: `sofa = 349.99
lamp = 24.50
sales_tax = 0.088

subtotal = sofa + 2 * lamp
tax = subtotal * sales_tax
total = subtotal + tax`,
        explanation: 'Floats are approximate (0.1 + 0.2 is 0.30000000000000004): round only when displaying money, or use the decimal module for real accounting.',
      },
      {
        type: 'code', lang: 'python',
        prompt: `A film lasts \`minutes = 137\`. Compute \`hours\` (whole hours) and \`rest\` (the minutes left), using \`//\` and \`%\`.${NOTE}`,
        starter: `minutes = 137

hours = minutes / 60
rest = 0
`,
        tests: `expect(hours, 2, "hours is a whole number")
expect(rest, 17, "rest")`,
        concept: { title: 'Integer division and modulo', text: '`a // b` is how many whole times `b` fits in `a`; `a % b` is what is left over. Together they split a quantity into units: hours and minutes, boxes and loose items.', code: 'eggs = 27\nboxes = eggs // 12   # 2\nloose = eggs % 12    # 3' },
        hint: 'hours = minutes // 60 and rest = minutes % 60',
        solution: `minutes = 137

hours = minutes // 60
rest = minutes % 60`,
        explanation: '/ would give 2.2833…: a float, not the whole number of hours.',
      },
    ],
  },
  'pyb-1-3': {
    source: module('Hello World · Strings'),
    practice: [
      {
        type: 'code', lang: 'python',
        prompt: `Build \`line\`, a receipt line, from the variables: \`"3 x notebook = 7.50"\`.

The total is \`quantity * price\`, shown with **2 decimals**. Use an f-string.${NOTE}`,
        starter: `item = "notebook"
quantity = 3
price = 2.5

line = item + quantity
`,
        tests: `expect(line, "3 x notebook = 7.50", "line")`,
        concept: { title: 'Formatting numbers', text: 'Inside an f-string, any expression can go between braces, even a calculation: `{a * b}`. Add `:.2f` to show 2 decimals.', code: 'w = 1.5\nh = 2\nprint(f"Area: {w * h:.2f} m²")   # Area: 3.00 m²' },
        hint: 'line = f"{quantity} x {item} = {quantity * price:.2f}"',
        solution: `item = "notebook"
quantity = 3
price = 2.5

line = f"{quantity} x {item} = {quantity * price:.2f}"`,
        explanation: 'The starter fails with a TypeError: + cannot join a string and an int. f-strings convert for you.',
      },
      {
        type: 'code', lang: 'python',
        prompt: `A form gives \`age_text = "29"\` (a string). Create \`next_year\`: the **number** 30, and \`sentence\`: \`"Next year you will be 30"\`, using concatenation and \`str()\` (no f-string here).${NOTE}`,
        starter: `age_text = "29"

next_year = age_text + 1
`,
        tests: `expect(next_year, 30, "next_year is the number 30")
expect(sentence, "Next year you will be 30", "sentence")`,
        concept: { title: 'Converting types', text: '`int("29")` turns text into a whole number, `float("4.5")` into a decimal, `str(30)` turns a number into text. Convert before mixing types.', code: 'count = int("12") + 1     # 13\nlabel = "Count: " + str(count)' },
        hint: 'next_year = int(age_text) + 1; sentence = "Next year you will be " + str(next_year)',
        solution: `age_text = "29"

next_year = int(age_text) + 1
sentence = "Next year you will be " + str(next_year)`,
        explanation: 'Everything typed by a user arrives as text: converting it is the first step of most programs.',
      },
    ],
  },
  'pyb-2-1': {
    source: module('Control Flow · Shipping project'),
    practice: [
      {
        type: 'code', lang: 'python',
        prompt: `Write \`ground_shipping(weight)\`: the price per pound depends on the weight, plus a flat charge of **20**:

- 2 lb or less: **1.50** per lb;
- over 2 and up to 6 lb: **3.00** per lb;
- over 6 and up to 10 lb: **4.00** per lb;
- over 10 lb: **4.75** per lb.${NOTE}`,
        starter: `def ground_shipping(weight):
    if weight <= 2:
        cost = weight * 1.5
    return cost
`,
        tests: `expect(ground_shipping(2), 23.0, "2 lb")
expect(ground_shipping(8.4), 53.6, "8.4 lb")
expect(ground_shipping(10), 60.0, "10 lb")
expect(ground_shipping(12), 77.0, "12 lb")`,
        concept: { title: 'Tiers with elif', text: 'Test the tiers in **increasing** order: since `elif` only runs if the previous tests failed, `elif weight <= 6` already means "over 2 and up to 6".', code: 'if km <= 5:\n    fare = 2\nelif km <= 20:\n    fare = 5\nelse:\n    fare = 9' },
        hint: 'if weight <= 2: … elif weight <= 6: … elif weight <= 10: … else: …, then return weight * price + 20.',
        solution: `def ground_shipping(weight):
    if weight <= 2:
        price = 1.5
    elif weight <= 6:
        price = 3.0
    elif weight <= 10:
        price = 4.0
    else:
        price = 4.75
    return weight * price + 20`,
        explanation: 'Keeping only the price per pound in the branches avoids repeating the calculation four times.',
      },
      {
        type: 'code', lang: 'python',
        prompt: `Compare three methods for a package: ground (use \`ground_shipping\`), **premium ground** (flat **125**) and **drone** (the ground price per pound times 3, **no** flat charge).

Write \`cheapest(weight)\` that returns the name of the cheapest method: \`"ground"\`, \`"premium"\` or \`"drone"\`.${NOTE}`,
        starter: `def price_per_lb(weight):
    if weight <= 2:
        return 1.5
    elif weight <= 6:
        return 3.0
    elif weight <= 10:
        return 4.0
    return 4.75

def ground_shipping(weight):
    return weight * price_per_lb(weight) + 20

def cheapest(weight):
    return "ground"
`,
        tests: `expect(cheapest(1.5), "drone", "1.5 lb: drone")
expect(cheapest(41.5), "premium", "41.5 lb: premium")
expect(cheapest(10), "ground", "10 lb: ground")`,
        concept: { title: 'Comparing several values', text: 'Compute each option in its own variable, then compare them with `if` / `elif` / `else` and `<=`. Comparisons can be chained with `and`.', code: 'if a <= b and a <= c:\n    best = "a"\nelif b <= c:\n    best = "b"\nelse:\n    best = "c"' },
        hint: 'ground = ground_shipping(weight); drone = weight * price_per_lb(weight) * 3; premium = 125, then compare.',
        solution: `def price_per_lb(weight):
    if weight <= 2:
        return 1.5
    elif weight <= 6:
        return 3.0
    elif weight <= 10:
        return 4.0
    return 4.75

def ground_shipping(weight):
    return weight * price_per_lb(weight) + 20

def cheapest(weight):
    ground = ground_shipping(weight)
    drone = weight * price_per_lb(weight) * 3
    premium = 125
    if ground <= drone and ground <= premium:
        return "ground"
    elif drone <= premium:
        return "drone"
    return "premium"`,
        explanation: 'min({"ground": ground, "drone": drone, "premium": premium}.items(), key=lambda kv: kv[1])[0] is a shorter version you will understand after the dictionaries unit.',
      },
    ],
  },
  'pyb-2-2': {
    source: module('Control Flow · Magic 8-Ball project'),
    practice: [
      {
        type: 'code', lang: 'python',
        prompt: `Write \`can_graduate(credits, gpa)\`: \`True\` if the student has **at least 120** credits **and** a GPA of **at least 2.0**.

Then \`status(credits, gpa)\` returning \`"graduate"\`, \`"needs credits"\` (enough GPA only), \`"needs gpa"\` (enough credits only) or \`"needs both"\`.${NOTE}`,
        starter: `def can_graduate(credits, gpa):
    return credits >= 120 or gpa >= 2.0

def status(credits, gpa):
    return "graduate"
`,
        tests: `expect(can_graduate(120, 2.0), True, "exactly enough")
expect(can_graduate(119, 3.9), False, "not enough credits")
expect(status(130, 3.1), "graduate", "graduate")
expect(status(100, 3.1), "needs credits", "needs credits")
expect(status(130, 1.5), "needs gpa", "needs gpa")
expect(status(10, 1.0), "needs both", "needs both")`,
        concept: { title: 'and / or / not', text: '`and` needs both sides true, `or` only one. Name intermediate booleans (`enough_credits = credits >= 120`): the conditions then read like sentences.', code: 'is_weekend = day in ("sat", "sun")\nis_sunny = weather == "sun"\nif is_weekend and is_sunny:\n    print("Beach!")' },
        hint: 'enough_credits = credits >= 120; enough_gpa = gpa >= 2.0; test both, then each one alone.',
        solution: `def can_graduate(credits, gpa):
    return credits >= 120 and gpa >= 2.0

def status(credits, gpa):
    enough_credits = credits >= 120
    enough_gpa = gpa >= 2.0
    if enough_credits and enough_gpa:
        return "graduate"
    elif enough_gpa:
        return "needs credits"
    elif enough_credits:
        return "needs gpa"
    return "needs both"`,
        explanation: 'A comparison is already a boolean: return credits >= 120 and gpa >= 2.0 needs no if.',
      },
      {
        type: 'code', lang: 'python',
        prompt: `**Magic 8-Ball.** Write \`answer(question, number)\`: \`number\` is a die roll from 1 to 9.

- if \`question\` is empty, return \`"Ask a question!"\`;
- 1 → \`"Yes - definitely."\`, 2 → \`"It is decidedly so."\`, 3 → \`"Without a doubt."\`, 4 → \`"Reply hazy, try again."\`, 5 → \`"Ask again later."\`, 6 → \`"Better not tell you now."\`, 7 → \`"My sources say no."\`, 8 → \`"Outlook not so good."\`, 9 → \`"Very doubtful."\`;
- any other number: \`"Error"\`.${NOTE}`,
        starter: `def answer(question, number):
    if number == 1:
        return "Yes - definitely."
`,
        tests: `expect(answer("Will I win?", 1), "Yes - definitely.", "1")
expect(answer("Will I win?", 5), "Ask again later.", "5")
expect(answer("Will I win?", 9), "Very doubtful.", "9")
expect(answer("Will I win?", 12), "Error", "out of range")
expect(answer("", 3), "Ask a question!", "empty question")`,
        concept: { title: 'A long elif chain', text: 'Check the special case first (empty question: `if not question:`), then one `elif` per value, and an `else` for everything unexpected. In the real game, the number comes from `random.randint(1, 9)`.', code: 'if not text:\n    return "empty"\nelif n == 1:\n    return "one"\nelse:\n    return "other"' },
        hint: 'if not question: return "Ask a question!" then if number == 1 … elif number == 2 … else: return "Error".',
        solution: `def answer(question, number):
    if not question:
        return "Ask a question!"
    elif number == 1:
        return "Yes - definitely."
    elif number == 2:
        return "It is decidedly so."
    elif number == 3:
        return "Without a doubt."
    elif number == 4:
        return "Reply hazy, try again."
    elif number == 5:
        return "Ask again later."
    elif number == 6:
        return "Better not tell you now."
    elif number == 7:
        return "My sources say no."
    elif number == 8:
        return "Outlook not so good."
    elif number == 9:
        return "Very doubtful."
    else:
        return "Error"`,
        explanation: 'After the lists unit you will shorten this to a list of answers indexed by number - 1.',
      },
    ],
  },
  'pyb-3-1': {
    source: module('Lists · Pizza shop project'),
    practice: [
      {
        type: 'code', lang: 'python',
        prompt: `A pizza shop has two lists, \`toppings\` and \`prices\`, in the same order.

1. add \`"anchovies"\` at 2 to the lists (append to both);
2. \`num_pizzas\`: how many toppings there are now;
3. \`cheapest\`: the **first** topping; \`last_added\`: the **last** one (use a negative index).${NOTE}`,
        starter: `toppings = ["pepperoni", "pineapple", "cheese", "mushrooms"]
prices = [2, 6, 1, 3]

`,
        tests: `expect(toppings[-1], "anchovies", "anchovies appended")
expect(prices, [2, 6, 1, 3, 2], "price appended")
expect(num_pizzas, 5, "num_pizzas")
expect(cheapest, "pepperoni", "cheapest is the first item")
expect(last_added, "anchovies", "last_added")`,
        concept: { title: 'append, len, indexes', text: '`lst.append(x)` adds at the end. `len(lst)` counts. `lst[0]` is the first item, `lst[-1]` the last.', code: 'queue = ["Ada"]\nqueue.append("Bob")\nprint(len(queue), queue[0], queue[-1])' },
        hint: 'toppings.append("anchovies"); prices.append(2); num_pizzas = len(toppings); cheapest = toppings[0]; last_added = toppings[-1]',
        solution: `toppings = ["pepperoni", "pineapple", "cheese", "mushrooms"]
prices = [2, 6, 1, 3]

toppings.append("anchovies")
prices.append(2)
num_pizzas = len(toppings)
cheapest = toppings[0]
last_added = toppings[-1]`,
        explanation: 'Two parallel lists must be changed together. zip (next lesson) pairs them so they cannot drift apart.',
      },
      {
        type: 'code', lang: 'python',
        prompt: `With the same lists, build \`pizza_and_prices\`: a list of \`[price, topping]\` lists, **sorted by price** (use \`zip\`, then sort).

Then \`cheapest_three\`: the first three items of that sorted list (a slice).${NOTE}`,
        starter: `toppings = ["pepperoni", "pineapple", "cheese", "mushrooms", "anchovies"]
prices = [2, 6, 1, 3, 2]

pizza_and_prices = []
cheapest_three = []
`,
        tests: `expect(pizza_and_prices[0], [1, "cheese"], "cheese is the cheapest")
expect(pizza_and_prices[-1], [6, "pineapple"], "pineapple is the most expensive")
expect(len(pizza_and_prices), 5, "five pizzas")
expect(cheapest_three, [[1, "cheese"], [2, "anchovies"], [2, "pepperoni"]], "cheapest_three")`,
        concept: { title: 'zip, sort and slices', text: '`zip(a, b)` pairs the items of two lists: `(a[0], b[0])`, `(a[1], b[1])`… Turn each pair into a list, then `sort()` orders lists by their first item, then the second. `lst[:3]` keeps the first three.', code: 'pairs = [[p, n] for p, n in zip(prices, names)]\npairs.sort()\nfirst_two = pairs[:2]' },
        hint: 'pizza_and_prices = [[p, t] for p, t in zip(prices, toppings)]; pizza_and_prices.sort(); cheapest_three = pizza_and_prices[:3]',
        solution: `toppings = ["pepperoni", "pineapple", "cheese", "mushrooms", "anchovies"]
prices = [2, 6, 1, 3, 2]

pizza_and_prices = [[price, topping] for price, topping in zip(prices, toppings)]
pizza_and_prices.sort()
cheapest_three = pizza_and_prices[:3]`,
        explanation: 'Putting the price first makes sort order by price; ties are broken alphabetically by topping.',
      },
    ],
  },
  'pyb-3-2': {
    source: module('Lists · Gradebook project'),
    practice: [
      {
        type: 'code', lang: 'python',
        prompt: `**Gradebook.** \`subjects\` and \`grades\` are given.

1. \`gradebook\`: a list of \`[subject, grade]\` pairs (use \`zip\`);
2. append \`["computer science", 100]\` and \`["visual arts", 93]\`;
3. the visual arts grade gets 5 bonus points: change it **in the 2D list**;
4. \`last_semester\`: the old gradebook \`[["politics", 80], ["latin", 96]]\` followed by the new one (\`+\`).${NOTE}`,
        starter: `subjects = ["physics", "calculus", "poetry", "history"]
grades = [98, 97, 85, 88]

gradebook = []
`,
        tests: `expect(gradebook[0], ["physics", 98], "first pair")
expect(gradebook[-1], ["visual arts", 98], "visual arts with the bonus")
expect(len(gradebook), 6, "six subjects")
expect(last_semester[:2], [["politics", 80], ["latin", 96]], "old grades first")
expect(len(last_semester), 8, "full history")`,
        concept: { title: 'Changing a nested item', text: '`book[-1]` is the last pair, `book[-1][1]` its grade: change it with `book[-1][1] += 5`. `old + new` creates a new list with both.', code: 'table = [["a", 1], ["b", 2]]\ntable[1][1] += 10   # [["a", 1], ["b", 12]]' },
        hint: 'gradebook = [[s, g] for s, g in zip(subjects, grades)]; two appends; gradebook[-1][1] += 5; last_semester = [["politics", 80], ["latin", 96]] + gradebook',
        solution: `subjects = ["physics", "calculus", "poetry", "history"]
grades = [98, 97, 85, 88]

gradebook = [[subject, grade] for subject, grade in zip(subjects, grades)]
gradebook.append(["computer science", 100])
gradebook.append(["visual arts", 93])
gradebook[-1][1] += 5
last_semester = [["politics", 80], ["latin", 96]] + gradebook`,
        explanation: 'zip gives tuples, which cannot be changed: building lists [subject, grade] is what makes the bonus possible.',
      },
      {
        type: 'code', lang: 'python',
        prompt: `From \`scores\`, compute without changing it:

- \`ranked\`: the scores sorted from highest to lowest (\`sorted\`);
- \`podium\`: the top 3 of \`ranked\`;
- \`perfect\`: how many times \`100\` appears.${NOTE}`,
        starter: `scores = [72, 100, 85, 91, 100, 64]

ranked = scores
`,
        tests: `expect(ranked, [100, 100, 91, 85, 72, 64], "ranked")
expect(podium, [100, 100, 91], "podium")
expect(perfect, 2, "perfect")
expect(scores, [72, 100, 85, 91, 100, 64], "scores is unchanged")`,
        concept: { title: 'sorted vs sort', text: '`sorted(lst, reverse=True)` returns a **new** list, highest first, and leaves `lst` alone. `lst.sort()` would change `lst` itself. `lst.count(x)` counts occurrences.', code: 'ages = [30, 12, 45]\noldest_first = sorted(ages, reverse=True)\nprint(ages.count(12))' },
        hint: 'ranked = sorted(scores, reverse=True); podium = ranked[:3]; perfect = scores.count(100)',
        solution: `scores = [72, 100, 85, 91, 100, 64]

ranked = sorted(scores, reverse=True)
podium = ranked[:3]
perfect = scores.count(100)`,
        explanation: 'ranked = scores does not copy: both names would point to the same list.',
      },
    ],
  },
  'pyb-4-1': {
    source: module('Loops'),
    practice: [
      {
        type: 'code', lang: 'python',
        prompt: `Write \`total_sales(sales)\`: the sum of a list of numbers, with a **for loop** (do not use \`sum\`).

Then \`first_big_sale(sales, limit)\`: the first sale **greater than** \`limit\`, found with a loop and \`break\` (or \`return\`); \`None\` if there is none.${NOTE}`,
        starter: `def total_sales(sales):
    return 0

def first_big_sale(sales, limit):
    return None
`,
        tests: `expect(total_sales([12, 30, 8]), 50, "total_sales")
expect(total_sales([]), 0, "no sales")
expect(first_big_sale([5, 40, 60], 30), 40, "first above 30")
expect(first_big_sale([5, 10], 30), None, "none above 30")`,
        concept: { title: 'Accumulating in a loop', text: 'Start a variable at 0 **before** the loop, add each item **inside** it, return it **after** it. To stop at the first match, `return` from inside the loop.', code: 'count = 0\nfor word in words:\n    count += len(word)\n\nfor n in numbers:\n    if n < 0:\n        return n' },
        hint: 'total = 0; for s in sales: total += s; return total. For the second: for s in sales: if s > limit: return s; then return None after the loop.',
        solution: `def total_sales(sales):
    total = 0
    for sale in sales:
        total += sale
    return total

def first_big_sale(sales, limit):
    for sale in sales:
        if sale > limit:
            return sale
    return None`,
        explanation: 'return inside a loop stops both the loop and the function: no break needed.',
      },
      {
        type: 'code', lang: 'python',
        prompt: `Write \`countdown(start)\`: returns the list \`[start, start - 1, …, 1, "Liftoff!"]\`, built with a **while** loop.

Then \`even_only(numbers)\`: the even numbers, using \`continue\` to skip the odd ones.${NOTE}`,
        starter: `def countdown(start):
    result = []
    while start > 0:
        result.append(start)
    return result

def even_only(numbers):
    return numbers
`,
        tests: `expect(countdown(3), [3, 2, 1, "Liftoff!"], "countdown(3)")
expect(countdown(0), ["Liftoff!"], "countdown(0)")
expect(even_only([1, 2, 3, 4, 10]), [2, 4, 10], "even_only")`,
        concept: { title: 'Ending a while loop', text: 'The variable tested by `while` must change inside the loop (`start -= 1`), or the loop never ends. `continue` jumps straight to the next turn.', code: 'n = 3\nwhile n > 0:\n    print(n)\n    n -= 1\n\nfor x in data:\n    if x is None:\n        continue\n    print(x)' },
        hint: 'Add start -= 1 in the loop and append "Liftoff!" after it. For even_only: if n % 2 == 1: continue, else append.',
        solution: `def countdown(start):
    result = []
    while start > 0:
        result.append(start)
        start -= 1
    result.append("Liftoff!")
    return result

def even_only(numbers):
    evens = []
    for n in numbers:
        if n % 2 == 1:
            continue
        evens.append(n)
    return evens`,
        explanation: 'The starter loops forever: the app stops it after a few seconds. That is what "no answer in time" means.',
      },
    ],
  },
  'pyb-4-2': {
    source: module('Loops · Hair salon project'),
    practice: [
      {
        type: 'code', lang: 'python',
        prompt: `**Hair salon.** \`prices\` is too high: with a list comprehension, create \`new_prices\`, each price minus 5.

Then \`cuts_under_30\`: the **names** of the styles whose **new** price is under 30 (use \`zip\` in a comprehension).${NOTE}`,
        starter: `hairstyles = ["bouffant", "pixie", "crew", "bowl", "bob", "mohawk"]
prices = [30, 25, 40, 20, 35, 33]

new_prices = prices
cuts_under_30 = []
`,
        tests: `expect(new_prices, [25, 20, 35, 15, 30, 28], "new_prices")
expect(cuts_under_30, ["bouffant", "pixie", "bowl", "mohawk"], "cuts_under_30")`,
        concept: { title: 'Comprehensions with a filter', text: '`[expr for x in lst]` transforms every item; add `if condition` at the end to keep only some. With `zip`, unpack two values per item.', code: 'names = ["a", "b"]\nages = [12, 30]\nadults = [n for n, a in zip(names, ages) if a >= 18]' },
        hint: 'new_prices = [p - 5 for p in prices]; cuts_under_30 = [h for h, p in zip(hairstyles, new_prices) if p < 30]',
        solution: `hairstyles = ["bouffant", "pixie", "crew", "bowl", "bob", "mohawk"]
prices = [30, 25, 40, 20, 35, 33]

new_prices = [price - 5 for price in prices]
cuts_under_30 = [style for style, price in zip(hairstyles, new_prices) if price < 30]`,
        explanation: 'bob costs exactly 30 after the discount: "under 30" means < 30, so it is left out.',
      },
      {
        type: 'code', lang: 'python',
        prompt: `\`weekly_sales\` holds one list of daily sales per shop. With **nested loops**, compute \`grand_total\` (all sales) and \`best_day\` (the biggest single day).${NOTE}`,
        starter: `weekly_sales = [
    [120, 80, 95],
    [60, 210, 40],
    [90, 100, 130],
]

grand_total = 0
best_day = 0
`,
        tests: `expect(grand_total, 925, "grand_total")
expect(best_day, 210, "best_day")`,
        concept: { title: 'A loop in a loop', text: 'The outer loop takes each inner list; the inner loop goes through its numbers. Update the totals in the inner loop.', code: 'for row in grid:\n    for cell in row:\n        print(cell)' },
        hint: 'for shop in weekly_sales: for day in shop: grand_total += day; if day > best_day: best_day = day',
        solution: `weekly_sales = [
    [120, 80, 95],
    [60, 210, 40],
    [90, 100, 130],
]

grand_total = 0
best_day = 0
for shop in weekly_sales:
    for day in shop:
        grand_total += day
        if day > best_day:
            best_day = day`,
        explanation: 'Shorter with built-ins: sum(sum(s) for s in weekly_sales) and max(max(s) for s in weekly_sales).',
      },
    ],
  },
  'pyb-5-1': {
    source: module('Functions · Physics class project'),
    practice: [
      {
        type: 'code', lang: 'python',
        prompt: `Physics helpers:

- \`f_to_c(f_temp)\`: Fahrenheit to Celsius, \`(f - 32) * 5 / 9\`;
- \`get_force(mass, acceleration)\`: \`mass * acceleration\`;
- \`get_energy(mass, c=3 * 10**8)\`: \`mass * c ** 2\`, with \`c\` as a **default** parameter.${NOTE}`,
        starter: `def f_to_c(f_temp):
    print((f_temp - 32) * 5 / 9)
`,
        tests: `expect(f_to_c(212), 100.0, "f_to_c(212)")
expect(get_force(10, 9.8), 98.0, "get_force")
expect(get_energy(1), 9 * 10**16, "get_energy with the default c")
expect(get_energy(2, c=10), 200, "get_energy with c given")`,
        concept: { title: 'return and default values', text: '`return` sends the result back so it can be tested and reused; `print` only shows it. A parameter written `c=3 * 10**8` takes that value when the caller does not give one.', code: 'def area(width, height=1):\n    return width * height\n\narea(5)        # 5\narea(5, 3)     # 15' },
        hint: 'Replace print with return. def get_energy(mass, c=3 * 10**8): return mass * c ** 2',
        solution: `def f_to_c(f_temp):
    return (f_temp - 32) * 5 / 9

def get_force(mass, acceleration):
    return mass * acceleration

def get_energy(mass, c=3 * 10**8):
    return mass * c ** 2`,
        explanation: 'The starter printed 100.0 but returned None: the test only sees what is returned.',
      },
      {
        type: 'code', lang: 'python',
        prompt: `Write \`stats(numbers)\` that returns **three values**: the smallest, the largest and the average.

Then use it on \`temperatures\` and unpack the result into \`low\`, \`high\` and \`avg\`.${NOTE}`,
        starter: `temperatures = [18, 24, 21, 15, 27]

def stats(numbers):
    return min(numbers)
`,
        tests: `expect(stats([1, 2, 3]), (1, 3, 2.0), "stats returns a tuple")
expect((low, high, avg), (15, 27, 21.0), "low, high, avg")`,
        concept: { title: 'Returning several values', text: '`return a, b, c` returns a **tuple**. The caller unpacks it in one line: `x, y, z = f()`, as many names as values.', code: 'def split_name(full):\n    first, last = full.split(" ")\n    return first, last\n\nfirst, last = split_name("Ada Lovelace")' },
        hint: 'return min(numbers), max(numbers), sum(numbers) / len(numbers); then low, high, avg = stats(temperatures)',
        solution: `temperatures = [18, 24, 21, 15, 27]

def stats(numbers):
    return min(numbers), max(numbers), sum(numbers) / len(numbers)

low, high, avg = stats(temperatures)`,
        explanation: 'The function is defined once and could be reused on any list of numbers.',
      },
    ],
  },
  'pyb-6-1': {
    source: module('Strings'),
    practice: [
      {
        type: 'code', lang: 'python',
        prompt: `Write \`username(first, last)\`: the first **3** letters of \`first\` followed by the first **4** of \`last\`, all **lower case**.

\`username("Ada", "Lovelace")\` → \`"adalove"\`. Then \`initials(name)\`: \`"Ada Lovelace"\` → \`"AL"\`.${NOTE}`,
        starter: `def username(first, last):
    return first + last

def initials(name):
    return name
`,
        tests: `expect(username("Ada", "Lovelace"), "adalove", "username")
expect(username("Grace", "Hopper"), "grahopp", "another username")
expect(initials("Ada Lovelace"), "AL", "initials")
expect(initials("Guido van Rossum"), "GVR", "three words")`,
        concept: { title: 'Slices and loops on strings', text: '`s[:3]` keeps the first 3 characters (fewer if the string is shorter). To build initials, loop over the words of `name.split()` and keep each `word[0]`.', code: 'word = "Python"\nprint(word[:2].lower())    # py\nfor w in "hello big world".split():\n    print(w[0])' },
        hint: 'return (first[:3] + last[:4]).lower(); for initials: "".join(word[0] for word in name.split()).upper()',
        solution: `def username(first, last):
    return (first[:3] + last[:4]).lower()

def initials(name):
    letters = ""
    for word in name.split():
        letters += word[0]
    return letters.upper()`,
        explanation: 'upper() turns the v of "van" into V: initials are usually all capitals.',
      },
      {
        type: 'code', lang: 'python',
        prompt: `Write \`common_letters(a, b)\`: the letters that appear in **both** words, in the order of \`a\`, without duplicates.

\`common_letters("banana", "cream")\` → \`["a"]\`.${NOTE}`,
        starter: `def common_letters(a, b):
    return []
`,
        tests: `expect(common_letters("banana", "cream"), ["a"], "banana / cream")
expect(common_letters("python", "phone"), ["p", "h", "o", "n"], "python / phone")
expect(common_letters("abc", "xyz"), [], "nothing in common")`,
        concept: { title: 'in', text: '`x in s` is `True` when `x` appears in the string (or list) `s`. Combine two tests: in the other word **and** not yet in the result.', code: 'vowels = []\nfor c in "education":\n    if c in "aeiou" and c not in vowels:\n        vowels.append(c)' },
        hint: 'for letter in a: if letter in b and letter not in result: result.append(letter)',
        solution: `def common_letters(a, b):
    result = []
    for letter in a:
        if letter in b and letter not in result:
            result.append(letter)
    return result`,
        explanation: 'Sets (set(a) & set(b)) do this faster but lose the order.',
      },
    ],
  },
  'pyb-6-2': {
    source: module('Strings · Coded correspondence project'),
    practice: [
      {
        type: 'code', lang: 'python',
        prompt: `**Caesar cipher.** Each letter is shifted by \`shift\` positions in the alphabet (wrapping after z); other characters stay as they are. Write \`encode(message, shift)\` and \`decode(message, shift)\`, for **lower-case** messages.

\`encode("hello world!", 3)\` → \`"khoor zruog!"\`${NOTE}`,
        starter: `alphabet = "abcdefghijklmnopqrstuvwxyz"

def encode(message, shift):
    return message

def decode(message, shift):
    return message
`,
        tests: `expect(encode("hello world!", 3), "khoor zruog!", "encode")
expect(encode("xyz", 3), "abc", "wraps around")
expect(decode("khoor zruog!", 3), "hello world!", "decode")`,
        concept: { title: 'find and modulo', text: '`alphabet.find(c)` gives the position of a letter (-1 if it is not a letter). `(position + shift) % 26` wraps around the end of the alphabet. Decoding is encoding with `-shift`.', code: 'i = alphabet.find("y")          # 24\nprint(alphabet[(i + 3) % 26])   # b' },
        hint: 'For each c: i = alphabet.find(c); if i == -1 keep c, else add alphabet[(i + shift) % 26]. decode returns encode(message, -shift).',
        solution: `alphabet = "abcdefghijklmnopqrstuvwxyz"

def encode(message, shift):
    result = ""
    for c in message:
        i = alphabet.find(c)
        result += c if i == -1 else alphabet[(i + shift) % 26]
    return result

def decode(message, shift):
    return encode(message, -shift)`,
        explanation: 'In Python, % always returns a positive result here: (0 - 3) % 26 is 23, so decoding wraps correctly too.',
      },
      {
        type: 'code', lang: 'python',
        prompt: `**Shop records.** \`daily_sales\` is one long string: transactions are separated by \`,\`, and the fields of a transaction by \`;\` (customer, price, color). Fields may have extra spaces.

Create \`customers\` (names) and \`total\` (the sum of the prices, as a float, prices look like \`"$1.50"\`).${NOTE}`,
        starter: `daily_sales = " Edith Mcbride ;$1.21;white , Herbert Tran; $7.29;white&blue,Paul Clarke ;$12.52; white"

customers = []
total = 0
`,
        tests: `expect(customers, ["Edith Mcbride", "Herbert Tran", "Paul Clarke"], "customers")
expect(round(total, 2), 21.02, "total")`,
        concept: { title: 'split, strip, replace', text: 'Split twice: first on `,` to get transactions, then each one on `;` to get its fields. `strip()` removes the spaces around a field, `replace("$", "")` the dollar sign, and `float()` converts the price.', code: 'for record in "a;1 , b;2".split(","):\n    name, value = record.split(";")\n    print(name.strip(), float(value))' },
        hint: 'for sale in daily_sales.split(","): fields = [f.strip() for f in sale.split(";")]; customers.append(fields[0]); total += float(fields[1].replace("$", ""))',
        solution: `daily_sales = " Edith Mcbride ;$1.21;white , Herbert Tran; $7.29;white&blue,Paul Clarke ;$12.52; white"

customers = []
total = 0
for sale in daily_sales.split(","):
    fields = [field.strip() for field in sale.split(";")]
    customers.append(fields[0])
    total += float(fields[1].replace("$", ""))`,
        explanation: 'Clean data at the edges (strip, replace), then work with clean values: the core of most data scripts.',
      },
    ],
  },
  'pyb-7-1': {
    source: module('Dictionaries · Scrabble project'),
    practice: [
      {
        type: 'code', lang: 'python',
        prompt: `**Scrabble.** Build \`letter_to_points\`, a dictionary from each letter of \`letters\` to its value in \`points\` (use \`zip\`, or a dict comprehension).

Then \`score_word(word)\`: the sum of the points of its letters, upper or lower case (unknown characters count 0).${NOTE}`,
        starter: `letters = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"]
points = [1, 3, 3, 2, 1, 4, 2, 4, 1, 8, 5, 1, 3, 1, 1, 3, 10, 1, 1, 1, 1, 4, 4, 8, 4, 10]

letter_to_points = {}

def score_word(word):
    return 0
`,
        tests: `expect(letter_to_points["Q"], 10, "Q is worth 10")
expect(len(letter_to_points), 26, "26 letters")
expect(score_word("BROWNIE"), 12, "BROWNIE")
expect(score_word("pizza"), 25, "lower case works")
expect(score_word("hi!"), 5, "unknown characters count 0")`,
        concept: { title: 'Dict comprehensions and get', text: '`{k: v for k, v in zip(keys, values)}` builds a dictionary from two lists. `d.get(key, 0)` reads a value, or 0 when the key is missing.', code: 'prices = {name: p for name, p in zip(["tea", "cake"], [2, 4])}\nprint(prices.get("coffee", 0))   # 0' },
        hint: 'letter_to_points = {l: p for l, p in zip(letters, points)}; in score_word: total += letter_to_points.get(c.upper(), 0) for each c.',
        solution: `letters = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"]
points = [1, 3, 3, 2, 1, 4, 2, 4, 1, 8, 5, 1, 3, 1, 1, 3, 10, 1, 1, 1, 1, 4, 4, 8, 4, 10]

letter_to_points = {letter: point for letter, point in zip(letters, points)}

def score_word(word):
    total = 0
    for c in word:
        total += letter_to_points.get(c.upper(), 0)
    return total`,
        explanation: 'A dictionary lookup is instant whatever its size: far faster than searching a list.',
      },
      {
        type: 'code', lang: 'python',
        prompt: `Write \`word_counts(text)\`: a dictionary counting how many times each word appears, ignoring case.

Then \`most_common(text)\`: the most frequent word.${NOTE}`,
        starter: `def word_counts(text):
    counts = {}
    return counts

def most_common(text):
    return ""
`,
        tests: `expect(word_counts("the cat and The dog"), {"the": 2, "cat": 1, "and": 1, "dog": 1}, "word_counts")
expect(most_common("a b b c b a"), "b", "most_common")`,
        concept: { title: 'Counting with a dictionary', text: 'For each word: `counts[word] = counts.get(word, 0) + 1`. To find the key with the biggest value, `max(d, key=d.get)` compares the keys by their values.', code: 'counts = {}\nfor fruit in ["kiwi", "fig", "kiwi"]:\n    counts[fruit] = counts.get(fruit, 0) + 1\nprint(max(counts, key=counts.get))   # kiwi' },
        hint: 'for w in text.lower().split(): counts[w] = counts.get(w, 0) + 1. most_common: c = word_counts(text); return max(c, key=c.get)',
        solution: `def word_counts(text):
    counts = {}
    for word in text.lower().split():
        counts[word] = counts.get(word, 0) + 1
    return counts

def most_common(text):
    counts = word_counts(text)
    return max(counts, key=counts.get)`,
        explanation: 'The standard library has this ready made: collections.Counter(text.lower().split()).most_common(1).',
      },
    ],
  },
  'pyb-8-1': {
    source: module('Modules'),
    practice: [
      {
        type: 'code', lang: 'python',
        prompt: `Import \`random\`. Write \`roll_dice(count, seed)\`: call \`random.seed(seed)\`, then return a list of \`count\` die rolls (\`random.randint(1, 6)\`).

The same seed must always give the same rolls.${NOTE}`,
        starter: `def roll_dice(count, seed):
    return [6] * count
`,
        tests: `import random as _r
_r.seed(7)
expected = [_r.randint(1, 6) for _ in range(5)]
expect(roll_dice(5, 7), expected, "same rolls as random with seed 7")
expect(roll_dice(5, 7), roll_dice(5, 7), "reproducible")
check(all(1 <= r <= 6 for r in roll_dice(50, 1)), "rolls between 1 and 6")`,
        concept: { title: 'Using a module', text: '`import random` at the top of the file, then `random.randint(a, b)` (both ends included). `random.seed(n)` makes the sequence repeatable.', code: 'import random\nrandom.seed(1)\ncards = [random.choice("♠♥♦♣") for _ in range(3)]' },
        hint: 'import random; def roll_dice(count, seed): random.seed(seed); return [random.randint(1, 6) for _ in range(count)]',
        solution: `import random

def roll_dice(count, seed):
    random.seed(seed)
    return [random.randint(1, 6) for _ in range(count)]`,
        explanation: 'Games use a seed to replay a match, scientists to reproduce an experiment.',
      },
      {
        type: 'code', lang: 'python',
        prompt: `With \`from datetime import date\`, write \`days_until(today, event)\`: the number of days between two \`date\`s (subtracting dates gives a \`timedelta\`, which has \`.days\`).

Then \`weekday_name(d)\`: the English name of the day, using \`d.weekday()\` (0 = Monday) and a list.${NOTE}`,
        starter: `def days_until(today, event):
    return 0

def weekday_name(d):
    return ""
`,
        tests: `from datetime import date
expect(days_until(date(2026, 12, 22), date(2026, 12, 25)), 3, "3 days to Christmas")
expect(days_until(date(2026, 12, 22), date(2027, 1, 1)), 10, "across the new year")
expect(weekday_name(date(2026, 12, 25)), "Friday", "Christmas 2026 is a Friday")`,
        concept: { title: 'from … import', text: '`from datetime import date` brings the `date` class itself. `date(2026, 1, 31)` builds a date; `b - a` gives a duration whose `.days` is a whole number.', code: 'from datetime import date\nspan = date(2027, 3, 1) - date(2027, 2, 1)\nprint(span.days)   # 28' },
        hint: 'return (event - today).days; DAYS = ["Monday", "Tuesday", …, "Sunday"]; return DAYS[d.weekday()]',
        solution: `from datetime import date

DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

def days_until(today, event):
    return (event - today).days

def weekday_name(d):
    return DAYS[d.weekday()]`,
        explanation: 'Never compute dates by hand: months, leap years and time zones are already handled by datetime.',
      },
    ],
  },
  'pyb-8-2': {
    source: module('Exceptions'),
    practice: [
      {
        type: 'code', lang: 'python',
        prompt: `Write \`parse_quantity(text)\`: converts \`text\` to an int; if it is not a number, return \`0\` instead of crashing (catch \`ValueError\`).

Then \`average(values)\`: the average, or \`None\` for an empty list (catch \`ZeroDivisionError\`).${NOTE}`,
        starter: `def parse_quantity(text):
    return int(text)

def average(values):
    return sum(values) / len(values)
`,
        tests: `expect(parse_quantity("12"), 12, "a number")
expect(parse_quantity("twelve"), 0, "not a number")
expect(average([2, 4]), 3.0, "average")
expect(average([]), None, "empty list")`,
        concept: { title: 'try / except', text: 'Put the line that may fail in `try:`. If that exact error happens, Python jumps to the matching `except` block instead of stopping.', code: 'try:\n    ratio = a / b\nexcept ZeroDivisionError:\n    ratio = 0' },
        hint: 'try: return int(text) except ValueError: return 0. Same shape for average with ZeroDivisionError and None.',
        solution: `def parse_quantity(text):
    try:
        return int(text)
    except ValueError:
        return 0

def average(values):
    try:
        return sum(values) / len(values)
    except ZeroDivisionError:
        return None`,
        explanation: 'Catching only the expected error keeps real bugs visible: a typo would still raise NameError.',
      },
      {
        type: 'code', lang: 'python',
        prompt: `Write \`withdraw(balance, amount)\`: returns the new balance. It must **raise**:

- \`ValueError("amount must be positive")\` if \`amount <= 0\`;
- \`ValueError("insufficient funds")\` if \`amount > balance\`.${NOTE}`,
        starter: `def withdraw(balance, amount):
    return balance - amount
`,
        tests: `expect(withdraw(100, 30), 70, "normal withdrawal")
def error_of(f):
    try:
        f()
    except ValueError as e:
        return str(e)
    return "no error"
expect(error_of(lambda: withdraw(100, -5)), "amount must be positive", "negative amount")
expect(error_of(lambda: withdraw(100, 500)), "insufficient funds", "too much")`,
        concept: { title: 'raise', text: '`raise ValueError("message")` stops the function and signals the problem to the caller, who can catch it. Check the invalid cases at the start (guard clauses).', code: 'def set_volume(level):\n    if not 0 <= level <= 10:\n        raise ValueError("level must be between 0 and 10")\n    return level' },
        hint: 'if amount <= 0: raise ValueError("amount must be positive"); if amount > balance: raise ValueError("insufficient funds"); return balance - amount',
        solution: `def withdraw(balance, amount):
    if amount <= 0:
        raise ValueError("amount must be positive")
    if amount > balance:
        raise ValueError("insufficient funds")
    return balance - amount`,
        explanation: 'Returning a special value like -1 is easy to ignore; an exception cannot be ignored silently.',
      },
    ],
  },
  'pyb-8-3': {
    source: module('Files'),
    practice: [
      {
        type: 'code', lang: 'python',
        prompt: `\`log\` is the content of a CSV file (with a header line). Use \`csv.DictReader\` on \`io.StringIO(log)\` to compute:

- \`users\`: the list of user names, in order;
- \`total_minutes\`: the sum of the \`minutes\` column (convert to int).${NOTE}`,
        starter: `import csv, io

log = """user,minutes
ada,35
grace,50
linus,15
"""

users = []
total_minutes = 0
`,
        tests: `expect(users, ["ada", "grace", "linus"], "users")
expect(total_minutes, 100, "total_minutes")`,
        concept: { title: 'Reading CSV rows', text: '`csv.DictReader(f)` reads the header, then gives each row as a dictionary: `row["minutes"]`. With a real file: `with open("log.csv") as f:`; here `io.StringIO(text)` makes a string behave like a file.', code: 'for row in csv.DictReader(io.StringIO("a,b\\n1,2\\n")):\n    print(row["a"], int(row["b"]))' },
        hint: 'for row in csv.DictReader(io.StringIO(log)): users.append(row["user"]); total_minutes += int(row["minutes"])',
        solution: `import csv, io

log = """user,minutes
ada,35
grace,50
linus,15
"""

users = []
total_minutes = 0
for row in csv.DictReader(io.StringIO(log)):
    users.append(row["user"])
    total_minutes += int(row["minutes"])`,
        explanation: 'csv also handles quoted fields with commas inside, which a plain split(",") would break.',
      },
      {
        type: 'code', lang: 'python',
        prompt: `\`response\` is JSON text from a web API. With the \`json\` module:

1. \`data\`: the parsed Python value;
2. \`titles\`: the titles of the **done** tasks;
3. \`summary\`: a JSON **string** of \`{"done": <count>, "total": <count>}\` (use \`json.dumps\`).${NOTE}`,
        starter: `import json

response = '{"tasks": [{"title": "Buy milk", "done": true}, {"title": "Learn Python", "done": false}, {"title": "Call mum", "done": true}]}'

data = response
`,
        tests: `expect(type(data), dict, "data is a dictionary")
expect(titles, ["Buy milk", "Call mum"], "titles")
expect(json.loads(summary), {"done": 2, "total": 3}, "summary")
check(isinstance(summary, str), "summary is a string")`,
        concept: { title: 'loads and dumps', text: '`json.loads(text)` parses JSON into dicts, lists, strings, numbers and booleans (`true` becomes `True`). `json.dumps(value)` turns Python values back into JSON text.', code: 'import json\nuser = json.loads(\'{"name": "Ada", "admin": false}\')\nprint(user["admin"])          # False\nprint(json.dumps({"ok": True}))  # {"ok": true}' },
        hint: 'data = json.loads(response); titles = [t["title"] for t in data["tasks"] if t["done"]]; summary = json.dumps({"done": len(titles), "total": len(data["tasks"])})',
        solution: `import json

response = '{"tasks": [{"title": "Buy milk", "done": true}, {"title": "Learn Python", "done": false}, {"title": "Call mum", "done": true}]}'

data = json.loads(response)
titles = [task["title"] for task in data["tasks"] if task["done"]]
summary = json.dumps({"done": len(titles), "total": len(data["tasks"])})`,
        explanation: 'JSON is the language of web APIs: almost every app you use exchanges data this way.',
      },
    ],
  },
  'pyb-9-1': {
    source: module('Classes · Restaurant project'),
    practice: [
      {
        type: 'code', lang: 'python',
        prompt: `Write a class \`Menu\`:

- \`__init__(self, name, items, start_time, end_time)\`: stores the four values (\`items\` is a dict name → price);
- \`__repr__\`: returns \`"brunch menu available from 11 to 16"\`;
- \`calculate_bill(self, purchased)\`: the total price of a list of item names.${NOTE}`,
        starter: `class Menu:
    pass
`,
        tests: `brunch = Menu("brunch", {"pancakes": 7.5, "waffles": 9.0, "coffee": 1.5}, 11, 16)
expect(repr(brunch), "brunch menu available from 11 to 16", "repr")
expect(brunch.calculate_bill(["pancakes", "coffee", "coffee"]), 10.5, "calculate_bill")
expect(brunch.name, "brunch", "name attribute")`,
        concept: { title: 'Attributes and methods', text: 'In `__init__`, `self.items = items` stores the dict on the object. Other methods read it with `self.items`. `__repr__` must **return** a string.', code: 'class Shop:\n    def __init__(self, prices):\n        self.prices = prices\n\n    def cost(self, names):\n        return sum(self.prices[n] for n in names)' },
        hint: 'Store self.name, self.items, self.start_time, self.end_time; __repr__ returns an f-string; calculate_bill sums self.items[item] for item in purchased.',
        solution: `class Menu:
    def __init__(self, name, items, start_time, end_time):
        self.name = name
        self.items = items
        self.start_time = start_time
        self.end_time = end_time

    def __repr__(self):
        return f"{self.name} menu available from {self.start_time} to {self.end_time}"

    def calculate_bill(self, purchased):
        return sum(self.items[item] for item in purchased)`,
        explanation: 'Each Menu carries its own prices: brunch and dinner menus can coexist without mixing up.',
      },
      {
        type: 'code', lang: 'python',
        prompt: `Add a \`Franchise\` class: \`__init__(self, address, menus)\` and \`available_menus(self, time)\` returning the **names** of the menus whose hours include \`time\` (\`start_time <= time < end_time\`).${NOTE}`,
        starter: `class Menu:
    def __init__(self, name, items, start_time, end_time):
        self.name = name
        self.items = items
        self.start_time = start_time
        self.end_time = end_time

class Franchise:
    def __init__(self, address, menus):
        self.address = address
`,
        tests: `menus = [Menu("brunch", {}, 11, 16), Menu("early-bird", {}, 15, 18), Menu("dinner", {}, 17, 23)]
shop = Franchise("1232 West End Road", menus)
expect(shop.available_menus(12), ["brunch"], "at noon")
expect(shop.available_menus(17), ["early-bird", "dinner"], "at 5 pm")
expect(shop.available_menus(9), [], "too early")`,
        concept: { title: 'Objects holding objects', text: 'An attribute can be a list of other objects: `self.menus`. A method loops over it and reads each object\'s own attributes.', code: 'class Library:\n    def __init__(self, books):\n        self.books = books\n\n    def titles(self):\n        return [b.title for b in self.books]' },
        hint: 'self.menus = menus; return [m.name for m in self.menus if m.start_time <= time < m.end_time]',
        solution: `class Menu:
    def __init__(self, name, items, start_time, end_time):
        self.name = name
        self.items = items
        self.start_time = start_time
        self.end_time = end_time

class Franchise:
    def __init__(self, address, menus):
        self.address = address
        self.menus = menus

    def available_menus(self, time):
        return [menu.name for menu in self.menus if menu.start_time <= time < menu.end_time]`,
        explanation: 'Classes composed this way (a franchise has menus, a menu has items) mirror how we describe the real world.',
      },
    ],
  },
  'pyb-9-2': {
    source: module('Classes · Inheritance'),
    practice: [
      {
        type: 'code', lang: 'python',
        prompt: `\`Employee\` is given. Write \`Manager(Employee)\`:

- \`__init__(self, name, salary, team)\`: reuses the parent's \`__init__\` with \`super()\` and stores \`team\` (a list of names);
- override \`describe()\`: the parent's description plus \`" and manages 3 people"\` (with the real team size).${NOTE}`,
        starter: `class Employee:
    def __init__(self, name, salary):
        self.name = name
        self.salary = salary

    def describe(self):
        return f"{self.name} earns {self.salary}"

class Manager(Employee):
    pass
`,
        tests: `m = Manager("Ada", 5000, ["Bob", "Cy", "Di"])
expect(m.name, "Ada", "name set by the parent")
expect(m.team, ["Bob", "Cy", "Di"], "team")
expect(m.describe(), "Ada earns 5000 and manages 3 people", "describe")
expect(Employee("Bob", 3000).describe(), "Bob earns 3000", "Employee is unchanged")`,
        concept: { title: 'super()', text: '`super().__init__(name, salary)` runs the parent\'s constructor. In an overridden method, `super().describe()` gets the parent\'s result so you only add what is new.', code: 'class Child(Parent):\n    def greet(self):\n        return super().greet() + "!"' },
        hint: 'def __init__(self, name, salary, team): super().__init__(name, salary); self.team = team. describe returns super().describe() + f" and manages {len(self.team)} people"',
        solution: `class Employee:
    def __init__(self, name, salary):
        self.name = name
        self.salary = salary

    def describe(self):
        return f"{self.name} earns {self.salary}"

class Manager(Employee):
    def __init__(self, name, salary, team):
        super().__init__(name, salary)
        self.team = team

    def describe(self):
        return super().describe() + f" and manages {len(self.team)} people"`,
        explanation: 'If Employee.describe changes, Manager follows automatically: no duplicated code.',
      },
      {
        type: 'code', lang: 'python',
        prompt: `Write a class \`Playlist\` that works with Python's syntax:

- \`Playlist(songs)\` stores a list of titles;
- \`len(p)\` gives the number of songs (\`__len__\`);
- \`"Song" in p\` tests a title (\`__contains__\`);
- \`p1 + p2\` returns a **new** Playlist with both lists (\`__add__\`).${NOTE}`,
        starter: `class Playlist:
    def __init__(self, songs):
        self.songs = songs
`,
        tests: `a = Playlist(["Clocks", "Yellow"])
b = Playlist(["Imagine"])
expect(len(a), 2, "len")
check("Yellow" in a and "Imagine" not in a, "in")
c = a + b
expect(c.songs, ["Clocks", "Yellow", "Imagine"], "a + b")
expect(a.songs, ["Clocks", "Yellow"], "a is unchanged")`,
        concept: { title: 'Dunder methods', text: 'Python calls `obj.__len__()` for `len(obj)`, `obj.__contains__(x)` for `x in obj`, and `a.__add__(b)` for `a + b`. Define them and your objects behave like built-in types.', code: 'class Money:\n    def __init__(self, cents):\n        self.cents = cents\n\n    def __add__(self, other):\n        return Money(self.cents + other.cents)' },
        hint: '__len__ returns len(self.songs); __contains__(self, title) returns title in self.songs; __add__(self, other) returns Playlist(self.songs + other.songs)',
        solution: `class Playlist:
    def __init__(self, songs):
        self.songs = songs

    def __len__(self):
        return len(self.songs)

    def __contains__(self, title):
        return title in self.songs

    def __add__(self, other):
        return Playlist(self.songs + other.songs)`,
        explanation: 'self.songs + other.songs builds a new list, so neither playlist is modified.',
      },
    ],
  },
} satisfies Practice;
