import type { Practice } from './index';

// Follows Kaggle Learn's "Pandas" course, plus "Python for Data Analysis" (W. McKinney).
const KAGGLE = 'https://www.kaggle.com/code/residentmario/';
const NOTE = `

Python runs inside the app (Pyodide): the first run downloads Python and pandas (needs a connection).`;

export default {
  'py-1-1': {
    source: { title: 'Kaggle Learn – Creating, Reading and Writing', url: KAGGLE + 'creating-reading-and-writing' },
    practice: [
      {
        type: 'code', lang: 'python',
        prompt: `Create a DataFrame \`df\` with two columns:

- \`city\`: \`"Paris"\`, \`"Lyon"\`, \`"Lille"\`;
- \`population\`: \`2_100_000\`, \`520_000\`, \`235_000\`.

Then print its first rows with \`print(df.head())\`.${NOTE}`,
        starter: `import pandas as pd

# df = ...
`,
        tests: `check(list(df.columns) == ["city", "population"], "columns city and population")
expect(len(df), 3, "3 rows")
expect(df["population"].sum(), 2_855_000, "the right populations")`,
        concept: { title: 'Creating a DataFrame', text: '`pd.DataFrame({...})` builds a table from a **dictionary**: each key is a column name, each value the list of that column\'s values. `print(df)` or `df.head()` shows it.', code: 'import pandas as pd\n\nfruits = pd.DataFrame({\n    "name": ["apple", "kiwi"],\n    "price": [1.2, 0.5],\n})\nprint(fruits.head())' },
        hint: 'pd.DataFrame({"city": [...], "population": [...]}): a dictionary of column → list of values.',
        solution: `import pandas as pd

df = pd.DataFrame({
    "city": ["Paris", "Lyon", "Lille"],
    "population": [2_100_000, 520_000, 235_000],
})
print(df.head())`,
        explanation: 'A DataFrame is a table of named columns; each column is a Series. Most of the time you load one with pd.read_csv("file.csv").',
      },
      {
        type: 'code', lang: 'python',
        prompt: `From \`df\`, create:

- \`rows\` and \`cols\`: the number of rows and columns (unpack \`df.shape\`);
- \`prices\`: the \`price\` column (a Series);
- \`subset\`: a DataFrame with only the \`product\` and \`price\` columns.${NOTE}`,
        starter: `import pandas as pd

df = pd.DataFrame({
    "product": ["pen", "book", "lamp"],
    "price": [2, 15, 30],
    "stock": [100, 20, 5],
})

# rows, cols = ...
`,
        tests: `check((rows, cols) == (3, 3), "3 rows, 3 columns")
check(isinstance(prices, pd.Series) and list(prices) == [2, 15, 30], "prices is the price Series")
check(isinstance(subset, pd.DataFrame) and list(subset.columns) == ["product", "price"], "subset has product and price")`,
        concept: { title: 'Selecting columns', text: '`df.shape` is a tuple `(rows, columns)`, which you can unpack: `r, c = df.shape`. `df["col"]` (one name) gives a **Series**; `df[["a", "b"]]` (a list of names, hence the double brackets) gives a **DataFrame**.', code: 'n_rows, n_cols = df.shape\nnames = df["name"]            # Series\nsmall = df[["name", "price"]]  # DataFrame' },
        hint: 'rows, cols = df.shape; prices = df["price"]; subset = df[["product", "price"]]',
        solution: `import pandas as pd

df = pd.DataFrame({
    "product": ["pen", "book", "lamp"],
    "price": [2, 15, 30],
    "stock": [100, 20, 5],
})

rows, cols = df.shape
prices = df["price"]
subset = df[["product", "price"]]`,
        explanation: 'The outer brackets select, the inner ones build a Python list of column names.',
      },
    ],
  },
  'py-1-2': {
    source: { title: 'Kaggle Learn – Indexing, Selecting & Assigning', url: KAGGLE + 'indexing-selecting-assigning' },
    practice: [
      {
        type: 'code', lang: 'python',
        prompt: `From \`df\`, create \`big\`: the cities with **more than 400,000** inhabitants, sorted from most to least populated.${NOTE}`,
        starter: `import pandas as pd

df = pd.DataFrame({
    "city": ["Lille", "Paris", "Nice", "Lyon"],
    "population": [235_000, 2_100_000, 342_000, 520_000],
})

# big = ...
`,
        tests: `check(list(big["city"]) == ["Paris", "Lyon"], "Paris then Lyon")
expect(len(df), 4, "df is unchanged")`,
        concept: { title: 'Filtering with a mask, sorting', text: '`df["col"] > value` gives a Series of True/False. `df[mask]` keeps the True rows. `.sort_values("col", ascending=False)` sorts from largest to smallest. Both return a **new** DataFrame.', code: 'adults = people[people["age"] >= 18]\noldest_first = adults.sort_values("age", ascending=False)' },
        hint: 'df[df["population"] > 400_000], then .sort_values("population", ascending=False).',
        solution: `import pandas as pd

df = pd.DataFrame({
    "city": ["Lille", "Paris", "Nice", "Lyon"],
    "population": [235_000, 2_100_000, 342_000, 520_000],
})

big = df[df["population"] > 400_000].sort_values("population", ascending=False)`,
        explanation: 'df["population"] > 400_000 gives a Series of booleans; df[mask] keeps the True rows. Operations return a new DataFrame.',
      },
      {
        type: 'code', lang: 'python',
        prompt: `Create \`cheap_paris\`: the sales made in **Paris** and costing **less than 50**. Combine both conditions with \`&\`.${NOTE}`,
        starter: `import pandas as pd

sales = pd.DataFrame({
    "city": ["Paris", "Lyon", "Paris", "Paris"],
    "price": [30, 20, 80, 45],
})

cheap_paris = sales[sales["city"] == "Paris" and sales["price"] < 50]
`,
        tests: `check(list(cheap_paris["price"]) == [30, 45], "the Paris sales under 50: 30 and 45")`,
        concept: { title: 'Combining conditions', text: 'On Series, use `&` (and), `|` (or), `~` (not), **never** `and` / `or`. Wrap each condition in parentheses, because `&` binds more tightly than `==` and `<`.', code: 'mask = (df["age"] > 30) & (df["city"] == "Lyon")\nresult = df[mask]\nnot_lyon = df[~(df["city"] == "Lyon")]' },
        hint: 'sales[(sales["city"] == "Paris") & (sales["price"] < 50)]',
        solution: `import pandas as pd

sales = pd.DataFrame({
    "city": ["Paris", "Lyon", "Paris", "Paris"],
    "price": [30, 20, 80, 45],
})

cheap_paris = sales[(sales["city"] == "Paris") & (sales["price"] < 50)]`,
        explanation: 'and asks Python for a single True/False, which a whole Series cannot give: hence “The truth value of a Series is ambiguous”.',
      },
    ],
  },
  'py-1-3': {
    source: { title: 'Kaggle Learn – Grouping and Sorting', url: KAGGLE + 'grouping-and-sorting' },
    practice: [
      {
        type: 'code', lang: 'python',
        prompt: `Each row of \`ratings\` is the score of a wine. Create \`averages\`: the **average score per country**, from best to worst.${NOTE}`,
        starter: `import pandas as pd

ratings = pd.DataFrame({
    "country": ["France", "Italy", "France", "Chile", "Italy"],
    "score": [90, 85, 94, 88, 87],
})

# averages = ...
`,
        tests: `check(averages["France"] == 92, "France: 92")
expect(averages["Italy"], 86, "Italy: 86")
expect(list(averages.index), ["France", "Chile", "Italy"], "sorted from best to worst")`,
        concept: { title: 'groupby and an aggregation', text: '`df.groupby("col")` splits the rows by value; selecting a column and calling `.mean()`, `.sum()` or `.count()` computes one result per group. The result is a Series indexed by the group values, which you can sort.', code: 'per_team = games.groupby("team")["points"].sum()\nper_team.sort_values(ascending=False)' },
        hint: 'ratings.groupby("country")["score"].mean() then .sort_values(ascending=False).',
        solution: `import pandas as pd

ratings = pd.DataFrame({
    "country": ["France", "Italy", "France", "Chile", "Italy"],
    "score": [90, 85, 94, 88, 87],
})

averages = ratings.groupby("country")["score"].mean().sort_values(ascending=False)`,
        explanation: 'groupby splits by “country”, mean aggregates each group: the result is a Series indexed by country.',
      },
      {
        type: 'code', lang: 'python',
        prompt: `Create:

- \`counts\`: how many sales each product made (\`value_counts\`);
- \`summary\`: one row per city with two columns, \`total\` (sum of prices) and \`sales\` (number of sales), using \`agg\`.${NOTE}`,
        starter: `import pandas as pd

sales = pd.DataFrame({
    "product": ["pen", "book", "pen", "pen"],
    "city": ["Paris", "Lyon", "Lyon", "Paris"],
    "price": [2, 15, 3, 2],
})

# counts = ...
# summary = ...
`,
        tests: `check(counts["pen"] == 3 and counts["book"] == 1, "pen: 3, book: 1")
expect(list(summary.columns), ["total", "sales"], "columns total and sales")
check(summary.loc["Lyon", "total"] == 18 and summary.loc["Paris", "sales"] == 2, "Lyon total 18, Paris 2 sales")`,
        concept: { title: 'value_counts and agg', text: '`series.value_counts()` counts each distinct value. `groupby(...).agg(name=("column", "function"))` computes **several** named results at once.', code: 'df["color"].value_counts()\ndf.groupby("shop").agg(\n    revenue=("amount", "sum"),\n    orders=("amount", "count"),\n)' },
        hint: 'counts = sales["product"].value_counts(); summary = sales.groupby("city").agg(total=("price", "sum"), sales=("price", "count"))',
        solution: `import pandas as pd

sales = pd.DataFrame({
    "product": ["pen", "book", "pen", "pen"],
    "city": ["Paris", "Lyon", "Lyon", "Paris"],
    "price": [2, 15, 3, 2],
})

counts = sales["product"].value_counts()
summary = sales.groupby("city").agg(total=("price", "sum"), sales=("price", "count"))`,
        explanation: 'Named aggregation is the pandas version of SELECT city, SUM(price) AS total, COUNT(price) AS sales … GROUP BY city.',
      },
    ],
  },
  'py-1-4': {
    source: { title: 'Kaggle Learn – Data Types and Missing Values', url: KAGGLE + 'data-types-and-missing-values' },
    practice: [
      {
        type: 'code', lang: 'python',
        prompt: `The customer file has holes (\`None\` becomes \`NaN\`). Create:

- \`missing\`: the **number** of missing values in the \`age\` column;
- \`clean\`: a copy of \`df\` where missing ages are replaced by the **median** age.${NOTE}`,
        starter: `import pandas as pd

df = pd.DataFrame({
    "name": ["Ada", "Alan", "Grace", "Linus"],
    "age": [36, None, 45, None],
})

# missing = ...
# clean = ...
`,
        tests: `check(missing == 2, "2 missing ages")
expect(clean["age"].isna().sum(), 0, "no more holes in clean")
expect(list(clean["age"]), [36, 40.5, 45, 40.5], "holes replaced by the median 40.5")
expect(df["age"].isna().sum(), 2, "the original df is unchanged")`,
        concept: { title: 'Finding and filling holes', text: '`series.isna()` gives True for each missing value; `.sum()` counts them. `df.fillna({"col": value})` returns a **copy** where the holes of that column are filled.', code: 'n_missing = df["score"].isna().sum()\nfilled = df.fillna({"score": df["score"].mean()})' },
        hint: 'df["age"].isna().sum() counts the holes. df.fillna({"age": df["age"].median()}) returns a filled copy.',
        solution: `import pandas as pd

df = pd.DataFrame({
    "name": ["Ada", "Alan", "Grace", "Linus"],
    "age": [36, None, 45, None],
})

missing = df["age"].isna().sum()
clean = df.fillna({"age": df["age"].median()})`,
        explanation: 'isna() flags the NaN (True counts as 1 in sum). The median resists extreme values better than the mean.',
      },
      {
        type: 'code', lang: 'python',
        prompt: `Prepare the orders table:

- \`valid\`: \`orders\` without the rows that have no \`email\` (\`dropna\` with \`subset\`);
- then convert the \`date\` column of \`valid\` to real dates with \`pd.to_datetime\`.${NOTE}`,
        starter: `import pandas as pd

orders = pd.DataFrame({
    "email": ["a@x.com", None, "c@x.com"],
    "date": ["2024-01-05", "2024-02-10", "2024-03-15"],
})

valid = orders
`,
        tests: `check(len(valid) == 2, "the row without an email is removed")
check(str(valid["date"].dtype).startswith("datetime64"), "date is a datetime column")
expect(valid["date"].dt.month.tolist(), [1, 3], "months 1 and 3")`,
        concept: { title: 'dropna and to_datetime', text: '`df.dropna(subset=["col"])` removes the rows where **that** column is missing. Dates read from a file are text: `pd.to_datetime(series)` converts them, which unlocks `.dt.year`, `.dt.month`, date comparisons…', code: 'people = people.dropna(subset=["phone"])\npeople["born"] = pd.to_datetime(people["born"])\npeople["born"].dt.year' },
        hint: 'valid = orders.dropna(subset=["email"]).copy(); valid["date"] = pd.to_datetime(valid["date"])',
        solution: `import pandas as pd

orders = pd.DataFrame({
    "email": ["a@x.com", None, "c@x.com"],
    "date": ["2024-01-05", "2024-02-10", "2024-03-15"],
})

valid = orders.dropna(subset=["email"]).copy()
valid["date"] = pd.to_datetime(valid["date"])`,
        explanation: '.copy() makes valid an independent table, so assigning a column to it never touches orders (and avoids pandas\' SettingWithCopyWarning).',
      },
    ],
  },
  'py-2-1': {
    source: { title: 'pandas user guide – Enhancing performance', url: 'https://pandas.pydata.org/docs/user_guide/enhancingperf.html' },
    practice: [
      {
        type: 'code', lang: 'python',
        prompt: `The loop in the starter is slow on millions of rows. Replace it with **vectorized** operations:

- column \`with_tax\` = \`price\` × 1.2;
- column \`big\` = \`True\` when \`with_tax\` is above 100.${NOTE}`,
        starter: `import pandas as pd

df = pd.DataFrame({"price": [50.0, 100.0, 80.0]})

with_tax = []
for i in range(len(df)):
    with_tax.append(df["price"][i] * 1.2)
df["with_tax"] = with_tax
`,
        tests: `check(list(df["with_tax"].round(2)) == [60.0, 120.0, 96.0], "with_tax = price × 1.2")
expect(list(df["big"]), [False, True, False], "big = with_tax > 100")`,
        concept: { title: 'Column arithmetic', text: 'An operation on a column applies to **every row at once**: `df["a"] * 2`, `df["a"] + df["b"]`, `df["a"] > 10`. Assigning the result to `df["new"]` creates a column.', code: 'df["total"] = df["price"] * df["quantity"]\ndf["is_bulk"] = df["quantity"] >= 10' },
        hint: 'df["with_tax"] = df["price"] * 1.2 then df["big"] = df["with_tax"] > 100.',
        solution: `import pandas as pd

df = pd.DataFrame({"price": [50.0, 100.0, 80.0]})

df["with_tax"] = df["price"] * 1.2
df["big"] = df["with_tax"] > 100`,
        explanation: 'Vectorized operations run in C inside NumPy: often 100 times faster than a Python loop.',
      },
      {
        type: 'code', lang: 'python',
        prompt: `Add a \`range\` column: \`"high"\` when \`price\` is above 100, \`"low"\` otherwise, **without a loop** (use \`np.where\`).${NOTE}`,
        starter: `import pandas as pd
import numpy as np

df = pd.DataFrame({"price": [20, 150, 99, 300]})

# df["range"] = ...
`,
        tests: `check(list(df["range"]) == ["low", "high", "low", "high"], "low, high, low, high")`,
        concept: { title: 'np.where', text: '`np.where(condition, if_true, if_false)` is a **vectorized if**: it picks, row by row, between two values (or two columns) according to a boolean Series.', code: 'import numpy as np\n\ndf["status"] = np.where(df["stock"] > 0, "available", "sold out")' },
        hint: 'df["range"] = np.where(df["price"] > 100, "high", "low")',
        solution: `import pandas as pd
import numpy as np

df = pd.DataFrame({"price": [20, 150, 99, 300]})

df["range"] = np.where(df["price"] > 100, "high", "low")`,
        explanation: 'apply with a lambda calls Python once per row; np.where does the whole column in one compiled operation.',
      },
    ],
  },
  'py-2-2': {
    source: { title: 'Python for Data Analysis – Data Loading and File Formats', url: 'https://wesmckinney.com/book/accessing-data' },
    practice: [
      {
        type: 'code', lang: 'python',
        prompt: `Shrink the memory used by \`df\`:

- convert the \`country\` column (few distinct values, repeated) to the \`category\` type;
- convert the \`age\` column to the smallest possible integer with \`pd.to_numeric(..., downcast="integer")\`.${NOTE}`,
        starter: `import pandas as pd

df = pd.DataFrame({
    "country": ["France", "Japan", "France", "France"] * 1000,
    "age": [36, 41, 29, 52] * 1000,
})
before = df.memory_usage(deep=True).sum()

# your conversions here

print("memory:", before, "→", df.memory_usage(deep=True).sum(), "bytes")
`,
        tests: `check(str(df["country"].dtype) == "category", "country is a category")
expect(str(df["age"].dtype), "int8", "age is int8")
check(df.memory_usage(deep=True).sum() < before / 5, "memory divided by more than 5")`,
        concept: { title: 'Smaller types', text: '`series.astype("category")` stores each distinct text once, plus a small code per row. `pd.to_numeric(series, downcast="integer")` picks the smallest integer type that fits (`int8` holds -128 to 127). `df.memory_usage(deep=True)` measures the result.', code: 'df["status"] = df["status"].astype("category")\ndf["year"] = pd.to_numeric(df["year"], downcast="integer")' },
        hint: 'df["country"] = df["country"].astype("category"); df["age"] = pd.to_numeric(df["age"], downcast="integer").',
        solution: `import pandas as pd

df = pd.DataFrame({
    "country": ["France", "Japan", "France", "France"] * 1000,
    "age": [36, 41, 29, 52] * 1000,
})
before = df.memory_usage(deep=True).sum()

df["country"] = df["country"].astype("category")
df["age"] = pd.to_numeric(df["age"], downcast="integer")

print("memory:", before, "→", df.memory_usage(deep=True).sum(), "bytes")`,
        explanation: 'A category stores each text once plus a small code per row; int8 takes 1 byte instead of 8. Parquet keeps these types.',
      },
      {
        type: 'code', lang: 'python',
        prompt: `Pretend \`data\` is a file too big for memory. Compute \`total\`, the sum of the \`price\` column, by reading it **in chunks of 2 rows** with \`pd.read_csv(..., chunksize=2)\`.${NOTE}`,
        starter: `import io
import pandas as pd

data = io.StringIO("""product,price
pen,2
book,15
lamp,30
mug,8
cup,5
""")

total = 0
`,
        tests: `check(total == 60, "total = 60")`,
        concept: { title: 'Reading in chunks', text: 'With `chunksize=n`, `pd.read_csv` returns an **iterator** of small DataFrames instead of one big table. Process each chunk in a `for` loop and keep only a running result: memory stays flat whatever the file size.', code: 'count = 0\nfor chunk in pd.read_csv("logs.csv", chunksize=100_000):\n    count += (chunk["status"] == 500).sum()' },
        hint: 'for chunk in pd.read_csv(data, chunksize=2): total += chunk["price"].sum()',
        solution: `import io
import pandas as pd

data = io.StringIO("""product,price
pen,2
book,15
lamp,30
mug,8
cup,5
""")

total = 0
for chunk in pd.read_csv(data, chunksize=2):
    total += chunk["price"].sum()`,
        explanation: 'io.StringIO makes a string behave like a file. With a real file you would pass its path, and only 2 rows (or a million) would be in memory at a time.',
      },
    ],
  },
  'py-2-3': {
    source: { title: 'Polars – Getting started', url: 'https://docs.pola.rs/user-guide/getting-started/' },
    practice: [
      {
        type: 'code', lang: 'python',
        prompt: `Polars and Spark encourage **chains of operations** (filter → group → aggregate → sort). Do the same in pandas, in a single expression between parentheses:

\`result\` = sales of 2024 only, **total** per region, sorted from largest to smallest, with a plain index (\`as_index=False\`).${NOTE}`,
        starter: `import pandas as pd

sales = pd.DataFrame({
    "year": [2023, 2024, 2024, 2024, 2023],
    "region": ["North", "North", "South", "South", "South"],
    "amount": [100, 200, 150, 120, 300],
})

# result = (sales ... )
`,
        tests: `check(list(result["region"]) == ["South", "North"], "South then North")
expect(list(result["amount"]), [270, 200], "2024 totals: 270 and 200")`,
        concept: { title: 'Method chaining', text: 'Each pandas method returns a new DataFrame, so calls can be chained. Inside parentheses, put one step per line. `.query("year == 2024")` filters with a readable expression; `groupby(..., as_index=False)` keeps the group as a normal column.', code: 'top = (\n    df.query("price > 10")\n    .groupby("shop", as_index=False)["price"].sum()\n    .sort_values("price", ascending=False)\n)' },
        hint: '(sales.query("year == 2024").groupby("region", as_index=False)["amount"].sum().sort_values("amount", ascending=False))',
        solution: `import pandas as pd

sales = pd.DataFrame({
    "year": [2023, 2024, 2024, 2024, 2023],
    "region": ["North", "North", "South", "South", "South"],
    "amount": [100, 200, 150, 120, 300],
})

result = (
    sales.query("year == 2024")
    .groupby("region", as_index=False)["amount"].sum()
    .sort_values("amount", ascending=False)
)`,
        explanation: 'In Polars the same chain reads filter → group_by → agg → sort, and in lazy mode the engine optimizes it before reading the data.',
      },
      {
        type: 'code', lang: 'python',
        prompt: `Lazy evaluation in plain Python: write a **generator** \`expensive(prices)\` that **yields** only the prices above 100, one at a time.

It must work even on an endless stream (the test feeds it \`itertools.count()\`, which never stops).${NOTE}`,
        starter: `def expensive(prices):
    return [p for p in prices if p > 100]
`,
        tests: `import itertools, types
check(isinstance(expensive([1]), types.GeneratorType), "expensive is a generator")
expect(list(expensive([50, 150, 200, 20])), [150, 200], "[50, 150, 200, 20] → [150, 200]")
first = next(expensive(itertools.count()))
expect(first, 101, "works lazily on an endless stream (first value 101)")`,
        concept: { title: 'Generators and yield', text: 'A function containing `yield` is a **generator**: it produces values **on demand**, one at a time, instead of building a whole list. Nothing runs until someone asks for the next value, like a lazy Polars or Spark plan before `collect()`.', code: 'def squares(numbers):\n    for n in numbers:\n        yield n * n\n\ngen = squares(range(10**9))  # instant: nothing computed yet\nnext(gen)                    # 0' },
        hint: 'for p in prices: if p > 100: yield p',
        solution: `def expensive(prices):
    for p in prices:
        if p > 100:
            yield p`,
        explanation: 'The list version would try to read the endless stream to the end and never return. A generator only does the work that is asked for.',
      },
    ],
  },
  'py-1-6': {
    source: { title: 'Kaggle Learn – Summary Functions and Maps', url: KAGGLE + 'summary-functions-and-maps' },
    practice: [
      {
        type: 'code', lang: 'python',
        prompt: `Explore \`sales\` with summary functions:

- \`median_price\`: the median of \`price\`;
- \`cities\`: the **sorted** list of distinct cities;
- \`busiest\`: the city with the most sales (use \`value_counts\`).${NOTE}`,
        starter: `import pandas as pd

sales = pd.DataFrame({
    "city": ["Lyon", "Paris", "Lyon", "Lille", "Lyon", "Paris"],
    "price": [12.0, 30.0, 8.0, 15.0, 20.0, 9.0],
})

median_price = sales.price.mean()
`,
        tests: `expect(median_price, 13.5, "median_price")
expect(cities, ["Lille", "Lyon", "Paris"], "cities")
expect(busiest, "Lyon", "busiest")`,
        concept: { title: 'Summaries of a column', text: '`series.median()` is the middle value (less sensitive to outliers than the mean). `series.unique()` returns the distinct values as an array; `sorted(...)` turns it into a sorted list. `value_counts()` is sorted most frequent first, so its first index label is the winner: `.idxmax()` or `.index[0]`.', code: 'df.age.median()\nsorted(df.team.unique())\ndf.team.value_counts().idxmax()' },
        hint: 'median_price = sales.price.median(); cities = sorted(sales.city.unique()); busiest = sales.city.value_counts().idxmax()',
        solution: `import pandas as pd

sales = pd.DataFrame({
    "city": ["Lyon", "Paris", "Lyon", "Lille", "Lyon", "Paris"],
    "price": [12.0, 30.0, 8.0, 15.0, 20.0, 9.0],
})

median_price = sales.price.median()
cities = sorted(sales.city.unique())
busiest = sales.city.value_counts().idxmax()`,
        explanation: 'The mean here is 15.67, pulled up by the 30 € sale; the median, 13.5, better describes a typical sale.',
      },
      {
        type: 'code', lang: 'python',
        prompt: `Create two new columns:

- \`centered\`: each price minus the mean price (**vectorized**, no \`map\`);
- \`code\`: the city as a short code, with \`map\` and the dictionary \`CODES\`;
- then \`label\`: \`"<code>-<price>"\` for each row (for example \`"LYS-12.0"\`), by combining the columns.${NOTE}`,
        starter: `import pandas as pd

CODES = {"Lyon": "LYS", "Paris": "PAR", "Lille": "LIL"}
sales = pd.DataFrame({
    "city": ["Lyon", "Paris", "Lille"],
    "price": [12.0, 30.0, 15.0],
})

`,
        tests: `expect(list(sales.centered), [-7.0, 11.0, -4.0], "centered")
expect(list(sales.code), ["LYS", "PAR", "LIL"], "code")
expect(list(sales.label), ["LYS-12.0", "PAR-30.0", "LIL-15.0"], "label")`,
        concept: { title: 'Column operations', text: 'Arithmetic between a column and a number applies to every value. `series.map(dict)` replaces each value by its entry in the dictionary. Text columns concatenate with `+`; convert numbers first with `.astype(str)`.', code: 'df["gap"] = df.score - df.score.mean()\ndf["grade"] = df.level.map({1: "low", 2: "high"})\ndf["tag"] = df.name + "#" + df.id.astype(str)' },
        hint: 'sales["centered"] = sales.price - sales.price.mean(); sales["code"] = sales.city.map(CODES); sales["label"] = sales.code + "-" + sales.price.astype(str)',
        solution: `import pandas as pd

CODES = {"Lyon": "LYS", "Paris": "PAR", "Lille": "LIL"}
sales = pd.DataFrame({
    "city": ["Lyon", "Paris", "Lille"],
    "price": [12.0, 30.0, 15.0],
})

sales["centered"] = sales.price - sales.price.mean()
sales["code"] = sales.city.map(CODES)
sales["label"] = sales.code + "-" + sales.price.astype(str)`,
        explanation: 'A city missing from CODES would become NaN after map: check with sales.code.isna().sum().',
      },
    ],
  },
  'py-1-5': {
    source: { title: 'Kaggle Learn – Renaming and Combining', url: KAGGLE + 'renaming-and-combining' },
    practice: [
      {
        type: 'code', lang: 'python',
        prompt: `An export arrived with cryptic column names, split over two months.

1. \`year\`: \`january\` and \`february\` stacked into one table, with a fresh index (0, 1, 2…);
2. \`clean\`: \`year\` with the columns renamed \`amt\` → \`amount\` and \`cust\` → \`customer_id\`.${NOTE}`,
        starter: `import pandas as pd

january = pd.DataFrame({"cust": [1, 2], "amt": [30, 12]})
february = pd.DataFrame({"cust": [1, 3], "amt": [25, 40]})

year = january
`,
        tests: `expect(len(year), 4, "four orders")
expect(list(year.index), [0, 1, 2, 3], "fresh index")
expect(list(clean.columns), ["customer_id", "amount"], "renamed columns")
expect(list(clean.amount), [30, 12, 25, 40], "amounts in order")`,
        concept: { title: 'concat and rename', text: '`pd.concat([a, b], ignore_index=True)` stacks tables with the same columns and renumbers the rows. `df.rename(columns={"old": "new"})` returns a copy with new names.', code: 'both = pd.concat([q1, q2], ignore_index=True)\nnice = both.rename(columns={"qty": "quantity"})' },
        hint: 'year = pd.concat([january, february], ignore_index=True); clean = year.rename(columns={"amt": "amount", "cust": "customer_id"})',
        solution: `import pandas as pd

january = pd.DataFrame({"cust": [1, 2], "amt": [30, 12]})
february = pd.DataFrame({"cust": [1, 3], "amt": [25, 40]})

year = pd.concat([january, february], ignore_index=True)
clean = year.rename(columns={"amt": "amount", "cust": "customer_id"})`,
        explanation: 'Without ignore_index, the index would read 0, 1, 0, 1: duplicated labels make loc ambiguous.',
      },
      {
        type: 'code', lang: 'python',
        prompt: `Attach customer names to orders with \`merge\`:

- \`report\`: every order, with the customer's \`name\` (a **left** join on \`customer_id\`); an order from an unknown customer keeps \`NaN\`;
- \`unknown\`: the number of orders without a known customer.${NOTE}`,
        starter: `import pandas as pd

orders = pd.DataFrame({"order_id": [1, 2, 3, 4], "customer_id": [10, 20, 10, 99], "amount": [30, 12, 25, 40]})
customers = pd.DataFrame({"customer_id": [10, 20], "name": ["Ada", "Linus"]})

report = pd.merge(orders, customers, on="customer_id")
`,
        tests: `expect(len(report), 4, "every order is kept")
expect(list(report.sort_values("order_id").name.fillna("?")), ["Ada", "Linus", "Ada", "?"], "names attached")
expect(unknown, 1, "one unknown customer")`,
        concept: { title: 'Joins', text: '`pd.merge(left, right, on="key", how=...)` matches rows on a key column. The default, `"inner"`, drops rows without a match; `how="left"` keeps every row of the left table and fills missing values with NaN.', code: 'pd.merge(tickets, users, on="user_id", how="left")' },
        hint: 'report = pd.merge(orders, customers, on="customer_id", how="left"); unknown = report.name.isna().sum()',
        solution: `import pandas as pd

orders = pd.DataFrame({"order_id": [1, 2, 3, 4], "customer_id": [10, 20, 10, 99], "amount": [30, 12, 25, 40]})
customers = pd.DataFrame({"customer_id": [10, 20], "name": ["Ada", "Linus"]})

report = pd.merge(orders, customers, on="customer_id", how="left")
unknown = report.name.isna().sum()`,
        explanation: 'The inner join of the starter silently lost order 4: always check row counts after a join.',
      },
    ],
  },
} satisfies Practice;
