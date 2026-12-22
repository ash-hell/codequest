import type { Course } from '../lib/types';

export default {
  id: 'python-data',
  title: 'Python for data',
  tagline: 'Analyze large datasets: pandas, efficient formats, Polars and Spark.',
  icon: 'logo-python',
  color: '#3776AB',
  order: 6,
  units: [
    {
      id: 'py-u1',
      title: 'pandas basics',
      lessons: [
        {
          id: 'py-1-1',
          title: 'DataFrame',
          steps: [
            {
              type: 'learn',
              title: 'A table in Python',
              text: `**pandas** is the go-to library for tabular data. A **DataFrame** is a table with named columns; a single column is a **Series**.

- \`pd.read_csv()\` loads a file;
- \`df.head()\` shows the first 5 rows;
- \`df.shape\` gives \`(rows, columns)\`;
- \`df.dtypes\` gives the type of each column.`,
              code: `import pandas as pd

df = pd.read_csv("sales.csv")
df.head()      # first 5 rows
df.shape       # (10000, 4)
df["price"]    # one column: a Series
df[["product", "price"]]  # several columns: a DataFrame`,
            },
            {
              type: 'choice',
              prompt: 'What does df.shape return for 1,000 rows and 6 columns?',
              options: ['(1000, 6)', '(6, 1000)', '6000'],
              answer: 0,
              explanation: 'shape is a tuple (rows, columns).',
            },
            {
              type: 'choice',
              prompt: 'What does df["price"] return?',
              options: ['A Series', 'A DataFrame', 'A Python list'],
              answer: 0,
              explanation: 'A single column gives a Series. With a list of names, df[["price"]], you get a DataFrame.',
            },
            {
              type: 'choice',
              prompt: 'How many rows does df.head() show without an argument?',
              options: ['5', '10', 'All of them'],
              answer: 0,
              explanation: 'df.head(n) shows n rows, 5 by default. df.tail() shows the end.',
            },
          ],
        },
        {
          id: 'py-1-2',
          title: 'Indexing, selecting and assigning',
          steps: [
            {
              type: 'learn',
              title: 'loc and iloc',
              text: `Beyond \`df["col"]\`, pandas has two **accessors** to select rows and columns together, always \`[rows, columns]\`:

- \`df.iloc[...]\`: by **position**, like a Python list: \`df.iloc[0]\` is the first row, \`df.iloc[:3, 0]\` the first 3 values of the first column, \`df.iloc[-5:]\` the last 5 rows. The end of a slice is **excluded**;
- \`df.loc[...]\`: by **label** (index values and column names): \`df.loc[0, "city"]\`, \`df.loc[:, ["city", "price"]]\`. Here the end of a slice is **included**: \`df.loc[0:10]\` gives 11 rows.

\`set_index("order_id")\` makes a column the index, so that \`loc\` can select by order number.`,
              code: `df.iloc[0]                       # first row (a Series)
df.iloc[[0, 1, 2], 0]            # 3 rows, first column
df.loc[0, "city"]                # one value
df.loc[:, ["city", "price"]]     # all rows, two columns
df.set_index("order_id").loc[1042]`,
            },
            {
              type: 'learn',
              title: 'Selecting with conditions, and assigning',
              text: `\`loc\` also accepts a **boolean mask**: \`df.loc[df.city == "Lyon"]\`. Useful helpers build masks:

- \`isin([...])\`: the value is one of a list;
- \`isnull()\` / \`notnull()\`: missing or present.

**Assigning** creates or replaces a column: a constant (\`df["currency"] = "EUR"\`), a list or Series of the right length, or a calculation on other columns.`,
              code: `df.loc[df.city.isin(["Lyon", "Lille"])]
df.loc[(df.city == "Lyon") & (df.price >= 100)]
df.loc[df.price.notnull()]
df["with_tax"] = df.price * 1.2`,
            },
            {
              type: 'choice',
              prompt: 'How many rows does df.loc[0:10] return on a default index?',
              options: ['11', '10', '9'],
              answer: 0,
              explanation: 'loc includes the end label; iloc[0:10] would give 10 rows.',
            },
            {
              type: 'learn',
              title: 'Boolean masks',
              text: `A comparison on a column gives a Series of \`True\`/\`False\`: a **mask**. Put it between square brackets to keep the true rows.

To combine masks: \`&\` (and), \`|\` (or), \`~\` (not), **with parentheses** around each condition. Python's \`and\` / \`or\` keywords do not work on a Series.`,
              code: `expensive = df[df["price"] > 100]
paris_expensive = df[(df["city"] == "Paris") & (df["price"] > 100)]
top = df.sort_values("price", ascending=False).head(3)`,
            },
            {
              type: 'choice',
              prompt: 'Why does this code raise an error?',
              code: `df[df["age"] > 30 and df["city"] == "Paris"]`,
              options: [
                'and does not work on a Series: use & with parentheses',
                '.loc is missing',
                'You cannot filter on two columns',
              ],
              answer: 0,
              explanation: 'pandas raises “The truth value of a Series is ambiguous”. Write (df["age"] > 30) & (df["city"] == "Paris").',
            },
            {
              type: 'choice',
              prompt: 'How do you sort from most to least expensive?',
              options: ['df.sort_values("price", ascending=False)', 'df.sort("price")', 'df.order_by("price DESC")'],
              answer: 0,
              explanation: 'sort_values returns a new sorted DataFrame; ascending=False reverses the order.',
            },
            {
              type: 'order',
              prompt: 'The 3 most expensive sales in Lyon:',
              options: [
                'lyon = df[df["city"] == "Lyon"]',
                'ordered = lyon.sort_values("price", ascending=False)',
                'top3 = ordered.head(3)',
              ],
              explanation: 'Filter, sort, then keep the top: each step returns a new DataFrame.',
            },
          ],
        },
        {
          id: 'py-1-6',
          title: 'Summary functions and maps',
          steps: [
            {
              type: 'learn',
              title: 'Summary functions',
              text: `**Summary functions** condense a column into a few telling numbers:

- \`describe()\`: count, mean, standard deviation, min, quartiles and max for numbers; count, unique values, most frequent and its frequency for text;
- \`mean()\`, \`median()\`, \`min()\`, \`max()\`, \`sum()\`;
- \`unique()\`: the distinct values; \`nunique()\`: how many there are;
- \`value_counts()\`: how often each value appears, most frequent first.

Always start exploring a new dataset this way: it reveals odd values, outliers and typos before any analysis.`,
              code: `sales.price.describe()
sales.city.unique()
sales.city.value_counts()
sales.price.median()`,
            },
            {
              type: 'learn',
              title: 'map and apply',
              text: `A **map** transforms each value into another one.

- \`series.map(fn)\`: calls \`fn\` on every value and returns a new Series; it also accepts a **dictionary** (value → replacement);
- \`df.apply(fn, axis="columns")\`: calls \`fn\` on every **row** (as a Series), for transformations that need several columns.

Both return new data and leave the original untouched. But most simple transformations do not need them: arithmetic and comparisons on whole columns (\`sales.price - sales.price.mean()\`, \`sales.city + " - " + sales.product\`) are **vectorized**: shorter and much faster.`,
              code: `mean_price = sales.price.mean()
sales.price.map(lambda p: p - mean_price)          # with map
sales.price - mean_price                           # same, vectorized
sales.city.map({"Lyon": "LYS", "Paris": "PAR"})    # with a dictionary
sales.apply(lambda row: row.price * row.quantity, axis="columns")`,
            },
            {
              type: 'choice',
              prompt: 'Which call lists each city with its number of sales?',
              options: ['sales.city.value_counts()', 'sales.city.unique()', 'sales.city.describe()'],
              answer: 0,
              explanation: 'unique gives the cities without counts; describe gives only the most frequent one.',
            },
            {
              type: 'choice',
              prompt: 'Which is the fastest way to add 10 % to every price?',
              options: ['sales.price * 1.1', 'sales.price.map(lambda p: p * 1.1)', 'a for loop over the rows'],
              answer: 0,
              explanation: 'Vectorized arithmetic runs in compiled code, once for the whole column.',
            },
          ],
        },
        {
          id: 'py-1-3',
          title: 'Grouping and sorting',
          steps: [
            {
              type: 'learn',
              title: 'Groups, multi-indexes and sorting',
              text: `After a \`groupby\`, any operation runs **once per group**: \`size()\`, \`min()\`, \`apply(fn)\` with a function receiving each group as a DataFrame, or \`agg([...])\` for several statistics at once.

Grouping by **several columns** gives a **multi-index** (one level per column); \`reset_index()\` turns the levels back into ordinary columns.

Results come out ordered by the group keys. \`sort_values(by=...)\` sorts by values, with \`ascending=False\` and several columns (\`by=["city", "n"]\`); \`sort_index()\` sorts by the index.`,
              code: `sales.groupby("product").price.min()
sales.groupby("city").price.agg(["count", "min", "max"])
counts = sales.groupby(["city", "product"]).size().reset_index(name="n")
counts.sort_values(by=["city", "n"], ascending=[True, False])`,
            },
            {
              type: 'learn',
              title: 'groupby: split, apply, combine',
              text: `\`groupby\` splits the rows by the values of a column, applies a computation to each group, then combines the results. It is the equivalent of SQL's \`GROUP BY\`.

\`value_counts()\` counts how often each value occurs.`,
              code: `df.groupby("city")["price"].mean()       # average price per city
df.groupby("city").agg(total=("price", "sum"),
                       sales=("price", "count"))
df["product"].value_counts()             # number of sales per product`,
            },
            {
              type: 'choice',
              prompt: 'What does df.groupby("city")["price"].sum() compute?',
              options: ['The total price for each city', 'The total of all prices', 'The number of cities'],
              answer: 0,
              explanation: 'One value per group: here a Series indexed by city.',
            },
            {
              type: 'choice',
              prompt: 'Which method counts how many times each product appears?',
              options: ['df["product"].value_counts()', 'df["product"].count()', 'len(df["product"])'],
              answer: 0,
              explanation: 'count() returns the total number of non-empty values, not the breakdown per value.',
            },
            {
              type: 'choice',
              prompt: 'What is the SQL equivalent of groupby + mean?',
              options: ['SELECT city, AVG(price) FROM sales GROUP BY city', 'SELECT AVG(price) FROM sales', 'SELECT DISTINCT city FROM sales'],
              answer: 0,
              explanation: 'groupby maps to GROUP BY, and mean to AVG.',
            },
          ],
        },
        {
          id: 'py-1-4',
          title: 'Missing values and types',
          steps: [
            {
              type: 'learn',
              title: 'NaN: the holes in the data',
              text: `A missing value becomes \`NaN\` (“not a number”). Real data is full of them: find them, then decide what to do.

- \`df.isna().sum()\`: number of holes per column;
- \`df.dropna()\`: removes incomplete rows;
- \`df.fillna(value)\`: fills the holes (often with the median).

Computations such as \`mean()\` skip NaN by default.`,
              code: `df.isna().sum()                          # holes per column
df["age"].fillna(df["age"].median())     # fill with the median
df.dropna(subset=["email"])              # drop rows without an email`,
            },
            {
              type: 'learn',
              title: 'Types (dtypes)',
              text: `Each column has a type: \`int64\`, \`float64\`, \`object\` (text), \`bool\`, \`datetime64\`… \`df.dtypes\` lists them, \`astype\` converts.

Trap: an integer column with a hole becomes \`float64\`, because NaN is a float.`,
              code: `df.dtypes
df["zip_code"] = df["zip_code"].astype(str)
df["date"] = pd.to_datetime(df["date"])`,
            },
            {
              type: 'choice',
              prompt: 'What does df["age"].isna().sum() give?',
              options: ['The number of missing values in age', 'The sum of the ages', 'True if a value is missing'],
              answer: 0,
              explanation: 'isna() gives True for each hole, and sum() counts the Trues.',
            },
            {
              type: 'choice',
              prompt: 'Why does a column [1, 2, None] become float64?',
              options: ['NaN is a floating-point number', 'pandas always converts to float', 'None is text'],
              answer: 0,
              explanation: 'To store NaN, the column becomes float. The "Int64" type (capital I) accepts holes while staying integer.',
            },
          ],
        },
        {
          id: 'py-1-5',
          title: 'Renaming and combining',
          steps: [
            {
              type: 'learn',
              title: 'Renaming',
              text: `Data rarely arrives with the names you want.

- \`df.rename(columns={"amt": "amount"})\` renames columns with a dictionary old → new;
- \`df.rename(index={0: "first"})\` renames index labels (rarely useful: \`set_index\` is more common);
- \`df.rename_axis("orders", axis="rows")\` names the axes themselves.

Like most pandas methods, \`rename\` returns a **new** DataFrame.`,
              code: `raw.rename(columns={"amt": "amount", "cust": "customer_id"})`,
            },
            {
              type: 'learn',
              title: 'concat, join and merge',
              text: `Three ways to combine tables, from simplest to most powerful:

- \`pd.concat([df1, df2])\`: stacks tables with the **same columns** (two months of the same report). \`ignore_index=True\` renumbers the rows;
- \`left.join(right, lsuffix=…, rsuffix=…)\`: puts side by side tables that share an **index**;
- \`pd.merge(left, right, on="key", how="left")\`: joins on columns, like SQL's \`JOIN\`. \`how\` is \`"inner"\` (keys in both), \`"left"\`, \`"right"\` or \`"outer"\` (all keys, NaN where missing).`,
              code: `year = pd.concat([january, february, march], ignore_index=True)
orders.merge(customers, on="customer_id", how="left")`,
            },
            {
              type: 'choice',
              prompt: 'Two CSV files hold January and February sales with the same columns. How do you get one table?',
              options: ['pd.concat([jan, feb])', 'pd.merge(jan, feb)', 'jan.rename(feb)'],
              answer: 0,
              explanation: 'concat stacks rows; merge matches rows by key.',
            },
            {
              type: 'choice',
              prompt: 'merge(..., how="left") keeps…',
              options: ['every row of the left table, with NaN when there is no match', 'only rows found in both tables', 'every row of both tables'],
              answer: 0,
              explanation: '"inner" keeps matches only; "outer" keeps everything.',
            },
          ],
        },
      ],
    },
    {
      id: 'py-u2',
      title: 'Scaling up',
      lessons: [
        {
          id: 'py-2-1',
          title: 'Vectorizing',
          steps: [
            {
              type: 'learn',
              title: 'No loops over rows',
              text: `pandas and NumPy run operations on **whole columns** in compiled code. This is **vectorization**: often 10 to 100 times faster than a Python loop or a row-by-row \`apply\`.

For conditions, \`np.where\` replaces an \`if\` inside a loop.`,
              code: `import numpy as np

# Slow: one Python operation per row
df["with_tax"] = df.apply(lambda r: r["price"] * 1.2, axis=1)
# Fast: a single operation on the column
df["with_tax"] = df["price"] * 1.2
df["range"] = np.where(df["price"] > 100, "high", "low")`,
            },
            {
              type: 'choice',
              prompt: 'Which version is fastest on 10 million rows?',
              options: ['df["price"] * 1.2', 'df.apply(lambda r: r["price"] * 1.2, axis=1)', 'A for loop over df.iterrows()'],
              answer: 0,
              explanation: 'The vectorized operation runs once in compiled code; the other two call Python for every row.',
            },
            {
              type: 'choice',
              prompt: 'How do you create a “range” column from the price, without a loop?',
              options: ['np.where(df["price"] > 100, "high", "low")', 'if df["price"] > 100: "high"', 'df["price"].if(100)'],
              answer: 0,
              explanation: 'np.where(condition, if_true, if_false) applies to the whole column.',
            },
            {
              type: 'choice',
              prompt: 'A “country” column holds 5 distinct values over 50 million rows. How do you shrink its memory?',
              options: ['Convert it to the category type', 'Convert it to float', 'Sort it'],
              answer: 0,
              explanation: 'category stores each value once, plus a small integer code per row.',
            },
          ],
        },
        {
          id: 'py-2-2',
          title: 'Formats and memory',
          steps: [
            {
              type: 'learn',
              title: 'CSV versus Parquet',
              text: `CSV is text: slow to read, untyped, and you must read everything even for one column. **Parquet** is a **columnar**, **compressed** format: you read only the columns you need, types are kept, and files are much smaller.

If the data does not fit in memory, read it **in chunks** (\`chunksize\`), or switch tools (Polars, Spark).`,
              code: `df = pd.read_csv("big.csv", usecols=["date", "price"])
df.to_parquet("big.parquet")
df = pd.read_parquet("big.parquet", columns=["price"])

total = 0
for chunk in pd.read_csv("huge.csv", chunksize=1_000_000):
    total += chunk["price"].sum()`,
            },
            {
              type: 'choice',
              prompt: 'Why is Parquet fast at reading a single column?',
              options: ['It is columnar: each column is stored separately', 'It is human-readable text', 'It is always smaller than an empty CSV'],
              answer: 0,
              explanation: 'The reader jumps straight to the requested columns instead of going through every row.',
            },
            {
              type: 'choice',
              prompt: 'What does pd.read_csv(..., chunksize=1_000_000) return?',
              options: ['An iterator of DataFrames of one million rows', 'A single DataFrame of one million rows', 'An error if the file is bigger'],
              answer: 0,
              explanation: 'You process each chunk in a loop, without ever loading the whole file.',
            },
            {
              type: 'order',
              prompt: 'Total of the prices in a file too big for memory:',
              options: [
                'total = 0',
                'for chunk in pd.read_csv("huge.csv", chunksize=500_000):',
                '    total += chunk["price"].sum()',
                'print(total)',
              ],
              explanation: 'Only one chunk is in memory at a time.',
            },
          ],
        },
        {
          id: 'py-2-3',
          title: 'Polars and Spark',
          steps: [
            {
              type: 'learn',
              title: 'Lazy evaluation',
              text: `**Polars** is a modern pandas equivalent, written in Rust and multi-core. In **lazy** mode, it builds a query plan and optimizes it before running it with \`collect()\`.

**Spark** spreads computations over **several machines** when the data outgrows one. **Transformations** (\`filter\`, \`select\`, \`groupBy\`) are lazy; nothing runs before an **action** (\`count\`, \`show\`, \`write\`).`,
              code: `import polars as pl

res = (
    pl.scan_parquet("sales/*.parquet")   # lazy: nothing is read yet
      .filter(pl.col("price") > 100)
      .group_by("city")
      .agg(pl.col("price").mean())
      .collect()                         # optimized execution
)`,
            },
            {
              type: 'choice',
              prompt: 'With Polars in lazy mode, when does the computation run?',
              options: ['When collect() is called', 'As soon as scan_parquet() is called', 'On every filter()'],
              answer: 0,
              explanation: 'Polars waits for collect() to optimize the whole plan, for example by reading only the columns it needs.',
            },
            {
              type: 'choice',
              prompt: 'In Spark, which of these operations actually triggers the computation?',
              options: ['df.count()', 'df.filter(...)', 'df.select(...)'],
              answer: 0,
              explanation: 'count is an action; filter and select are lazy transformations.',
            },
            {
              type: 'choice',
              prompt: 'When does Spark become useful?',
              options: ['When the data no longer fits on one machine', 'For a 10 MB CSV', 'To replace Excel on a 100-row table'],
              answer: 0,
              explanation: 'On a single machine, pandas or Polars are simpler and often faster.',
            },
          ],
        },
      ],
    },
  ],
  resources: [
    { title: '10 minutes to pandas', url: 'https://pandas.pydata.org/docs/user_guide/10min.html' },
    { title: 'Python for Data Analysis, 3rd ed. (free online book)', url: 'https://wesmckinney.com/book/' },
    { title: 'Kaggle Learn – Pandas (free exercises)', url: 'https://www.kaggle.com/learn/pandas' },
    { title: 'Polars user guide', url: 'https://docs.pola.rs/' },
    { title: 'Spark – Quick Start', url: 'https://spark.apache.org/docs/latest/quick-start.html' },
  ],
} satisfies Course;
