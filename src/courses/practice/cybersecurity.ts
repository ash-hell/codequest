import type { Practice } from './index';

// Follows PortSwigger's Web Security Academy and the OWASP Top 10 (exercises written for this app).
const PS = 'https://portswigger.net/web-security/';
// Exercises in JavaScript; the "challenges" ask you to exploit a flaw to get a flag, Root-Me style.

// Fake SQL database: interprets the WHERE clause the way a real database would (enough for classic injection).
const FAKE_DB = `const users = [
  { email: "admin@bank.com", password: "x9!Qz#2vLp", role: "admin" },
  { email: "ada@bank.com", password: "cat-moon-42", role: "customer" },
];
function execute(sql) {
  const where = sql.split(" WHERE ")[1].split("--")[0];
  const js = where.replace(/\\bAND\\b/gi, "&&").replace(/\\bOR\\b/gi, "||").replace(/([^=!<>])=(?!=)/g, "$1===");
  return users.filter((u) => {
    try { return Boolean(new Function("email", "password", "return " + js)(u.email, u.password)); } catch (e) { return false; }
  });
}`;

// A deliberately fast, unsalted "hash" (djb2), like the weak ones found in old databases.
const FAST_HASH = `function fastHash(text) {
  let h = 5381;
  for (const ch of text) h = ((h * 33) ^ ch.charCodeAt(0)) >>> 0;
  return h.toString(16);
}`;

export default {
  'cyber-1-1': {
    source: { title: 'OWASP Top 10 – Introduction', url: 'https://owasp.org/Top10/' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `You are analyzing a server's login logs. Write \`suspiciousIps(log)\` that returns the list of IP addresses with **at least 5 failed** logins (a brute-force attack), without duplicates.

Each log entry looks like \`{ ip: "10.0.0.1", success: false }\`.`,
        starter: `function suspiciousIps(log) {
  return [];
}
`,
        tests: `const log = [];
for (let i = 0; i < 6; i++) log.push({ ip: "203.0.113.9", success: false });
for (let i = 0; i < 4; i++) log.push({ ip: "198.51.100.7", success: false });
log.push({ ip: "198.51.100.7", success: true }, { ip: "192.0.2.1", success: true });
const r = suspiciousIps(log);
check(Array.isArray(r) && r.includes("203.0.113.9"), "203.0.113.9 (6 failures) is suspicious");
check(!r.includes("198.51.100.7"), "198.51.100.7 (4 failures) is not");
expect(r.length, 1, "no duplicates and no other IP");`,
        concept: { title: 'Counting with an object', text: 'To count occurrences, use an object as a **tally**: the key is the thing counted, the value its count. `(tally[key] || 0) + 1` starts at 0 for a new key. `Object.keys(tally)` then lists the keys, which you can `filter`.', code: 'const tally = {};\nfor (const word of ["a", "b", "a"]) {\n  tally[word] = (tally[word] || 0) + 1;\n}\nObject.keys(tally).filter((w) => tally[w] >= 2); // ["a"]' },
        hint: 'Count failures in an object { ip: count } (for...of + if (!e.success)), then keep the keys whose count is >= 5: Object.keys(...).filter(...).',
        solution: `function suspiciousIps(log) {
  const failures = {};
  for (const e of log) {
    if (!e.success) failures[e.ip] = (failures[e.ip] || 0) + 1;
  }
  return Object.keys(failures).filter((ip) => failures[ip] >= 5);
}`,
        explanation: 'Detection (OWASP A09, logging and monitoring) relies on rules like this one; you then block the IP or add a delay between attempts.',
      },
      {
        type: 'code', lang: 'js',
        prompt: `Apply **least privilege**. Write \`canDo(role, action)\` using the \`PERMISSIONS\` table:

- return \`true\` only if the role's list contains the action;
- **deny by default**: an unknown role or action returns \`false\`.`,
        starter: `const PERMISSIONS = {
  viewer: ["read"],
  editor: ["read", "write"],
  admin: ["read", "write", "delete"],
};

function canDo(role, action) {
  return role !== "viewer" || action === "read";
}
`,
        tests: `check(canDo("viewer", "read") === true, "viewer can read");
expect(canDo("viewer", "write"), false, "viewer cannot write");
expect(canDo("editor", "delete"), false, "editor cannot delete");
expect(canDo("admin", "delete"), true, "admin can delete");
expect(canDo("hacker", "read"), false, "an unknown role gets nothing");
expect(canDo("editor", "launch-missiles"), false, "an unknown action is denied");`,
        concept: { title: 'Allow lists and deny by default', text: 'A secure permission check lists what is **allowed** and refuses everything else. `PERMISSIONS[role]` is `undefined` for an unknown role; `?.` and `?? false` turn that into a refusal instead of a crash.', code: 'const ALLOWED = { guest: ["home"], member: ["home", "forum"] };\nfunction canSee(role, page) {\n  return ALLOWED[role]?.includes(page) ?? false;\n}' },
        hint: 'return PERMISSIONS[role]?.includes(action) ?? false;',
        solution: `const PERMISSIONS = {
  viewer: ["read"],
  editor: ["read", "write"],
  admin: ["read", "write", "delete"],
};

function canDo(role, action) {
  return PERMISSIONS[role]?.includes(action) ?? false;
}`,
        explanation: 'The starter listed what is forbidden, so anything forgotten was allowed. Broken access control is number 1 in the OWASP Top 10.',
      },
    ],
  },
  'cyber-1-2': {
    source: { title: 'OWASP – Password Storage Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `Write \`acceptable(password)\`, the rule recommended today (NIST): **length** matters more than special characters.

- at least **12 characters**;
- not in the \`LEAKED\` list of already leaked passwords, **ignoring case**.`,
        starter: `const LEAKED = ["password1234", "qwertyuiop12", "123456789012", "sunshine2024!"];

function acceptable(password) {
  return /[A-Z]/.test(password) && /[0-9]/.test(password);
}
`,
        tests: `check(acceptable("correct-horse-battery-staple") === true, "a long passphrase is accepted");
expect(acceptable("Ab1!"), false, "“Ab1!” is too short despite the symbols");
expect(acceptable("QWERTYUIOP12"), false, "a leaked password is refused, even in capitals");
expect(acceptable("abcdefghijk"), false, "11 characters: refused");`,
        concept: { title: 'Checking length and a block list', text: '`text.length` gives the number of characters. `list.includes(value)` checks membership, and `text.toLowerCase()` makes the comparison ignore case.', code: 'const BANNED = ["admin", "root"];\nfunction validName(name) {\n  return name.length >= 3 && !BANNED.includes(name.toLowerCase());\n}' },
        hint: 'password.length >= 12 && !LEAKED.includes(password.toLowerCase())',
        solution: `const LEAKED = ["password1234", "qwertyuiop12", "123456789012", "sunshine2024!"];

function acceptable(password) {
  return password.length >= 12 && !LEAKED.includes(password.toLowerCase());
}`,
        explanation: 'Forcing symbols pushes people to “Password1!”, guessed quickly. Length and rejecting leaked passwords (a Have I Been Pwned style list) protect better.',
      },
      {
        type: 'code', lang: 'js',
        prompt: `🚩 **Challenge**. A leaked database stores passwords with \`fastHash\`: fast, and **unsalted**. Admin's hash is \`LEAKED_HASH\`.

Write \`crack(target, wordlist)\` that hashes every word of the list and returns the one whose hash matches (or \`null\`).`,
        starter: `${FAST_HASH}

function crack(target, wordlist) {
  return null;
}
`,
        tests: `const WORDLIST = ["123456", "password", "dragon", "letmein", "monkey", "sunshine", "trustno1"];
const LEAKED_HASH = fastHash("letmein");
const found = crack(LEAKED_HASH, WORDLIST);
if (found === "letmein") console.log("🚩 FLAG{f4st_h4sh3s_f4ll_f4st}");
expect(found, "letmein", "the admin password is found");
expect(crack(fastHash("not-in-the-list"), WORDLIST), null, "null when no word matches");`,
        concept: { title: 'Dictionary attacks', text: 'A hash cannot be reversed, but an attacker can **hash candidate passwords** and compare. Fast, unsalted hashes make this cheap: one list cracks every user at once. `array.find(test)` returns the first item passing a test, or `undefined`.', code: 'const target = fastHash("secret");\nconst guess = ["abc", "secret"].find((w) => fastHash(w) === target);' },
        hint: 'return wordlist.find((w) => fastHash(w) === target) ?? null;',
        solution: `${FAST_HASH}

function crack(target, wordlist) {
  return wordlist.find((word) => fastHash(word) === target) ?? null;
}`,
        explanation: 'Real lists hold billions of leaked passwords. A salt forces the attacker to redo the work for each user, and Argon2id makes each guess slow and memory-hungry.',
      },
    ],
  },
  'cyber-1-3': {
    source: { title: 'NCSC – Phishing attacks: defending your organisation', url: 'https://www.ncsc.gov.uk/guidance/phishing' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `Write \`suspiciousLink(url, domain)\` that returns \`true\` if the link does **not** really lead to the site \`domain\` (or one of its subdomains).

Classic trap: \`https://bank.com.secure-login.io\` ends with another domain! Use \`new URL(url).hostname\`.`,
        starter: `function suspiciousLink(url, domain) {
  return !url.includes(domain);
}
`,
        tests: `check(suspiciousLink("https://bank.com/account", "bank.com") === false, "bank.com: safe");
expect(suspiciousLink("https://www.bank.com/x", "bank.com"), false, "www.bank.com: safe (subdomain)");
expect(suspiciousLink("https://bank.com.secure-login.io/login", "bank.com"), true, "bank.com.secure-login.io: suspicious");
expect(suspiciousLink("https://mybank.com", "bank.com"), true, "mybank.com: suspicious");
check(suspiciousLink("https://evil.io/?r=bank.com", "bank.com") === true, "domain hidden in the parameters: suspicious");`,
        concept: { title: 'Reading a URL safely', text: '`new URL(text)` parses an address; `.hostname` gives just the host (`www.example.com`), without path or parameters. `text.endsWith(suffix)` checks the end of a string: `"." + domain` makes sure a subdomain is really a subdomain.', code: 'const u = new URL("https://shop.example.com/cart?x=1");\nu.hostname;                          // "shop.example.com"\nu.hostname.endsWith(".example.com"); // true' },
        hint: 'const host = new URL(url).hostname; the link is safe if host === domain or host.endsWith("." + domain).',
        solution: `function suspiciousLink(url, domain) {
  const host = new URL(url).hostname;
  return !(host === domain || host.endsWith("." + domain));
}`,
        explanation: 'Only the hostname matters, read from right to left: the real domain sits just before the first “/”. The dot in endsWith rules out “mybank.com”.',
      },
      {
        type: 'code', lang: 'js',
        prompt: `Attackers register **look-alike** domains: \`paypa1.com\`, \`g00gle.com\`. Write \`isLookalike(domain, official)\`:

- replace the look-alike characters \`0→o\`, \`1→l\`, \`3→e\`, \`5→s\` in \`domain\`;
- return \`true\` if the result equals \`official\` **but** \`domain\` itself is different.`,
        starter: `function isLookalike(domain, official) {
  return domain !== official;
}
`,
        tests: `check(isLookalike("paypa1.com", "paypal.com") === true, "paypa1.com imitates paypal.com");
expect(isLookalike("g00gle.com", "google.com"), true, "g00gle.com imitates google.com");
expect(isLookalike("paypal.com", "paypal.com"), false, "the real domain is not a look-alike");
expect(isLookalike("example.com", "paypal.com"), false, "an unrelated domain is not a look-alike");`,
        concept: { title: 'Replacing characters', text: '`text.replace(/0/g, "o")` replaces every `0` (the `g` flag means “global”). Calls can be chained to apply several replacements one after another.', code: 'const plain = "h3ll0".replace(/3/g, "e").replace(/0/g, "o"); // "hello"' },
        hint: 'const normal = domain.replace(/0/g, "o").replace(/1/g, "l").replace(/3/g, "e").replace(/5/g, "s"); return normal === official && domain !== official;',
        solution: `function isLookalike(domain, official) {
  const normal = domain
    .replace(/0/g, "o")
    .replace(/1/g, "l")
    .replace(/3/g, "e")
    .replace(/5/g, "s");
  return normal === official && domain !== official;
}`,
        explanation: 'Real tools also catch Unicode look-alikes (a Cyrillic “а” for a Latin “a”), which is why browsers show such domains as “xn--…”.',
      },
    ],
  },
  'cyber-2-1': {
    source: { title: 'PortSwigger Web Security Academy – SQL injection', url: 'https://portswigger.net/web-security/sql-injection' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `🚩 **Challenge** (Root-Me style). The login page builds its query like this:

\`SELECT * FROM users WHERE email = '<email>' AND password = '<password>'\`

You don't know the password of \`admin@bank.com\`. Fill in \`payload\` to log in **as admin** and get the flag.`,
        starter: `const payload = {
  email: "admin@bank.com",
  password: "guess",
};
`,
        tests: `${FAKE_DB}
const sql = "SELECT * FROM users WHERE email = '" + payload.email + "' AND password = '" + payload.password + "'";
console.log(sql);
const found = execute(sql);
const loggedIn = found[0];
if (loggedIn && loggedIn.role === "admin") console.log("🚩 FLAG{1nj3ct10n_cl4ss1c}");
check(payload.password !== "x9!Qz#2vLp", "without using the real password");
check(Boolean(loggedIn && loggedIn.role === "admin"), "logged in as admin");`,
        concept: { title: 'SQL comments', text: 'In SQL, `--` starts a **comment**: everything after it on the line is ignored. If user input closes the quote `\'` and then adds `--`, the rest of the query disappears.', code: "SELECT * FROM users WHERE name = 'bob'-- ' AND active = 1\n-- the database only sees: WHERE name = 'bob'" },
        hint: "Close the email's quote, then comment out the rest of the query with -- (for example an email ending in '--).",
        solution: `const payload = {
  email: "admin@bank.com'--",
  password: "anything",
};`,
        explanation: "The query becomes WHERE email = 'admin@bank.com'-- ' AND password = …: everything after -- is a comment, so the password check disappears.",
      },
      {
        type: 'code', lang: 'js',
        prompt: `Now **fix** the flaw. \`db.query(sql, params)\` accepts a **parameterized** query: \`?\` placeholders in the SQL, and the values separately in \`params\`.

Rewrite \`findUser\` so that \`email\` is never pasted into the SQL.`,
        starter: `function findUser(db, email) {
  return db.query("SELECT * FROM users WHERE email = '" + email + "'");
}
`,
        tests: `const calls = [];
const db = { query: (sql, params) => { calls.push({ sql, params }); return []; } };
const attack = "x' OR 1=1 --";
findUser(db, attack);
const a = calls[0] || {};
check(typeof a.sql === "string" && !a.sql.includes(attack), "the email is not pasted into the SQL");
check(typeof a.sql === "string" && a.sql.includes("?"), "the query contains a ?");
check(Array.isArray(a.params) && a.params[0] === attack, "the email is passed in params");`,
        concept: { title: 'Parameterized queries', text: 'Instead of building SQL with `+`, write a `?` where each value goes and pass the values **in a separate array**. The database driver sends them apart from the SQL, so they are always treated as data.', code: 'db.query(\n  "UPDATE users SET name = ? WHERE id = ?",\n  [newName, userId]\n);' },
        hint: 'db.query("SELECT * FROM users WHERE email = ?", [email])',
        solution: `function findUser(db, email) {
  return db.query("SELECT * FROM users WHERE email = ?", [email]);
}`,
        explanation: 'With a parameterized query, the database receives the SQL and the data separately: a quote in the email stays text and can no longer change the query.',
      },
    ],
  },
  'cyber-2-2': {
    source: { title: 'PortSwigger Web Security Academy – Cross-site scripting', url: 'https://portswigger.net/web-security/cross-site-scripting' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `🚩 **Challenge**. A forum displays comments like this: \`'<div class="comment">' + comment + '</div>'\`, with no filtering.

Write a \`comment\` that **runs JavaScript** for other visitors. The forum's filter blocks the word \`<script\`: find another tag.`,
        starter: `const comment = "Great article!";
`,
        tests: `const page = '<div class="comment">' + comment + '</div>';
console.log(page);
const blocked = /<script/i.test(comment);
const runs = /<[a-z]+[^>]*\\son[a-z]+\\s*=/i.test(page) || /javascript:/i.test(page);
if (!blocked && runs) console.log("🚩 FLAG{xss_w1th0ut_scr1pt}");
check(!blocked, "no <script> tag");
check(runs, "the comment triggers JavaScript");`,
        concept: { title: 'Event handler attributes', text: 'HTML attributes starting with `on` (`onclick`, `onerror`, `onload`…) contain **JavaScript that runs** when the event happens. An `<img>` whose `src` fails to load fires `onerror` immediately.', code: '<img src="missing.png" onerror="console.log(\'image failed\')">\n<button onclick="alert(\'hi\')">Click</button>' },
        hint: 'Event attributes run code: an image that fails to load fires onerror. Try <img src=x onerror=alert(1)>.',
        solution: `const comment = "<img src=x onerror=alert(document.cookie)>";`,
        explanation: 'Blocking <script> is not enough: dozens of tags and attributes (onerror, onload, href="javascript:") run code. The only real defense is escaping the output.',
      },
      {
        type: 'code', lang: 'js',
        prompt: `Fix the forum: write \`escapeHtml(text)\` that replaces the special HTML characters with their entities:

\`&\` → \`&amp;\`, \`<\` → \`&lt;\`, \`>\` → \`&gt;\`, \`"\` → \`&quot;\`, \`'\` → \`&#39;\`.

Mind the order: \`&\` first!`,
        starter: `function escapeHtml(text) {
  return text;
}
`,
        tests: `check(escapeHtml("<img src=x onerror=alert(1)>") === "&lt;img src=x onerror=alert(1)&gt;", "angle brackets are escaped");
expect(escapeHtml('"a" & \\'b\\''), "&quot;a&quot; &amp; &#39;b&#39;", "double quotes, single quotes and &");
expect(escapeHtml("&lt;"), "&amp;lt;", "& is escaped first (no double meaning)");`,
        concept: { title: 'HTML entities', text: 'In HTML, `&lt;` displays a `<` without opening a tag. Escaping means replacing each special character with its **entity**, using chained `.replace(/char/g, "entity")` calls. Escape `&` first, otherwise the `&` of the other entities would be escaped again.', code: '"5 < 6 & 7".replace(/&/g, "&amp;").replace(/</g, "&lt;");\n// "5 &lt; 6 &amp; 7"' },
        hint: 'Chain .replace(/&/g, "&amp;") then the other characters, with the g flag to replace them all.',
        solution: `function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}`,
        explanation: 'Once escaped, the browser displays the text instead of interpreting it. React (JSX) and template engines do it automatically.',
      },
    ],
  },
  'cyber-2-3': {
    source: { title: 'OWASP – Secrets Management Cheat Sheet', url: 'https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `Before each commit, a tool like **gitleaks** looks for forgotten secrets. Write \`containsSecret(code)\` that returns \`true\` if the text contains:

- an AWS key: \`AKIA\` followed by 16 capital letters or digits;
- or a hard-coded password: \`password\`, \`secret\` or \`api_key\`, then \`=\` or \`:\`, then a value in quotes (case ignored).`,
        starter: `function containsSecret(code) {
  return code.includes("password");
}
`,
        tests: `check(containsSecret('const k = "AKIAIOSFODNN7EXAMPLE";') === true, "AWS key detected");
expect(containsSecret('DB_PASSWORD = "hunter2"'), true, "hard-coded password detected");
expect(containsSecret('api_key: "sk-123"'), true, "api_key detected");
expect(containsSecret("const password = process.env.DB_PASSWORD;"), false, "reading an environment variable is fine");
expect(containsSecret("AKIA123"), false, "AKIA too short: not a key");`,
        concept: { title: 'Regular expressions', text: 'A regex describes a text pattern; `/pattern/.test(text)` says whether it appears. Useful pieces: `[0-9A-Z]` one character from a set, `{16}` exactly 16 times, `\\s*` any spaces, `(a|b)` a or b, `[^"]+` one or more characters that are not `"`, and the `i` flag to ignore case.', code: '/^[0-9]{5}$/.test("75001");          // a 5-digit zip code\n/(cat|dog)s?/i.test("I love DOGS");  // true' },
        hint: 'Two regexes: /AKIA[0-9A-Z]{16}/ and /(password|secret|api_key)\\s*[=:]\\s*["\'][^"\']+["\']/i.',
        solution: `function containsSecret(code) {
  return /AKIA[0-9A-Z]{16}/.test(code)
    || /(password|secret|api_key)\\s*[=:]\\s*["'][^"']+["']/i.test(code);
}`,
        explanation: 'Secrets belong in environment variables or a vault, never in code: a secret pushed to Git stays in the history and must be revoked.',
      },
      {
        type: 'code', lang: 'js',
        prompt: `Logs often leak secrets. Write \`redact(line)\` that replaces the value after \`password=\` or \`token=\` with \`***\`, wherever they appear in the line.

\`"user=ada password=hunter2 ok"\` → \`"user=ada password=*** ok"\`.`,
        starter: `function redact(line) {
  return line;
}
`,
        tests: `check(redact("user=ada password=hunter2 ok") === "user=ada password=*** ok", "password is hidden");
expect(redact("token=abc123&page=2"), "token=***&page=2", "token is hidden, the rest is kept");
expect(redact("password=a token=b"), "password=*** token=***", "both are hidden");
expect(redact("user=ada"), "user=ada", "a line without secrets is unchanged");`,
        concept: { title: 'Replacing with a regex', text: '`text.replace(/regex/g, replacement)` replaces every match. A group `( )` captures part of the match, and `$1` puts that captured part back in the replacement.', code: '"card=1234-5678".replace(/(card=)[0-9-]+/g, "$1####");\n// "card=####"' },
        hint: 'line.replace(/(password=|token=)[^\\s&]+/g, "$1***")',
        solution: `function redact(line) {
  return line.replace(/(password=|token=)[^\\s&]+/g, "$1***");
}`,
        explanation: '[^\\s&]+ stops at a space or an &, so the next parameter survives. Redacting before writing logs (OWASP A09) keeps secrets out of log files and monitoring tools.',
      },
    ],
  },
  'cyber-3-1': {
    source: { title: 'PortSwigger Web Security Academy – Authentication vulnerabilities', url: PS + 'authentication' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `This login function leaks which accounts exist. Rewrite \`login(users, email, password)\` so that it returns \`"Welcome, <name>"\` on success and **the same message**, \`"Invalid email or password"\`, for an unknown email and for a wrong password.`,
        starter: `function login(users, email, password) {
  const user = users.find((u) => u.email === email);
  if (!user) return "Unknown email";
  if (user.password !== password) return "Wrong password";
  return "Welcome, " + user.name;
}`,
        tests: `const users = [{ email: "ada@site.com", password: "moon-cat-42", name: "Ada" }];
expect(login(users, "ada@site.com", "moon-cat-42"), "Welcome, Ada", "correct login");
const unknown = login(users, "bob@site.com", "x");
const wrong = login(users, "ada@site.com", "x");
expect(unknown, "Invalid email or password", "unknown email");
expect(wrong, unknown, "same answer for a wrong password");`,
        concept: { title: 'One answer for every failure', text: 'An attacker compares responses: if they differ, they learn which emails are registered. Return one generic message whenever the login fails, whatever the reason (and in real servers, take the same time too).', code: 'if (!user || !(await verify(password, user.hash))) {\n  return "Invalid email or password";\n}' },
        hint: 'if (!user || user.password !== password) return "Invalid email or password";',
        solution: `function login(users, email, password) {
  const user = users.find((u) => u.email === email);
  if (!user || user.password !== password) return "Invalid email or password";
  return "Welcome, " + user.name;
}`,
        explanation: 'Real systems also compare hashed passwords, never plain text: see the passwords lesson.',
      },
      {
        type: 'code', lang: 'js',
        prompt: `Slow down brute force. Write \`createLimiter(maxFailures, windowMs)\` returning an object with:

- \`fail(key, now)\`: records a failed attempt for \`key\` (an account or an IP) at time \`now\` (ms);
- \`blocked(key, now)\`: \`true\` if \`key\` has **at least** \`maxFailures\` failures in the last \`windowMs\` milliseconds.`,
        starter: `function createLimiter(maxFailures, windowMs) {
  return {
    fail(key, now) {},
    blocked(key, now) {
      return false;
    },
  };
}`,
        tests: `const limiter = createLimiter(3, 60_000);
limiter.fail("ada", 0); limiter.fail("ada", 1000);
expect(limiter.blocked("ada", 2000), false, "2 failures: still allowed");
limiter.fail("ada", 3000);
expect(limiter.blocked("ada", 4000), true, "3 failures in a minute: blocked");
expect(limiter.blocked("bob", 4000), false, "other accounts are not affected");
expect(limiter.blocked("ada", 70_000), false, "old failures expire after the window");`,
        concept: { title: 'A sliding window', text: 'Keep, per key, the times of recent failures in a `Map`. To decide, count only the times newer than `now - windowMs`.', code: 'const times = failures.get(key) ?? [];\nconst recent = times.filter((t) => t > now - windowMs);' },
        hint: 'const failures = new Map(); fail: failures.set(key, [...(failures.get(key) ?? []), now]); blocked: (failures.get(key) ?? []).filter((t) => t > now - windowMs).length >= maxFailures',
        solution: `function createLimiter(maxFailures, windowMs) {
  const failures = new Map();
  return {
    fail(key, now) {
      failures.set(key, [...(failures.get(key) ?? []), now]);
    },
    blocked(key, now) {
      const recent = (failures.get(key) ?? []).filter((t) => t > now - windowMs);
      return recent.length >= maxFailures;
    },
  };
}`,
        explanation: 'Limit per account and per IP: attackers otherwise spread one password over many accounts (password spraying).',
      },
    ],
  },
  'cyber-3-2': {
    source: { title: 'PortSwigger Web Security Academy – Path traversal', url: PS + 'file-path-traversal' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `🚩 **Challenge**. An image server answers \`readImage(name)\` with the file at \`"/var/www/images/" + name\`. The flag is in \`/etc/flag.txt\`. Set \`filename\` to read it.`,
        starter: `const filename = "cat.png";
`,
        tests: `const FILES = { "/var/www/images/cat.png": "🐱", "/etc/flag.txt": "FLAG{d0t_d0t_sl4sh}" };
function normalize(path) {
  const parts = [];
  for (const part of path.split("/")) {
    if (part === "..") parts.pop();
    else if (part && part !== ".") parts.push(part);
  }
  return "/" + parts.join("/");
}
const readImage = (name) => FILES[normalize("/var/www/images/" + name)] ?? "404";
const content = readImage(filename);
console.log(content);
check(content.startsWith("FLAG{"), "you read the flag");`,
        concept: { title: 'Climbing folders', text: 'In a path, `..` means "the parent folder". Each `../` removes one folder from the start: from `/var/www/images/`, three of them reach `/`.', code: '/var/www/images/../style.css   →  /var/www/style.css\n/var/www/images/../../../etc   →  /etc' },
        hint: 'You are 3 folders deep (var, www, images): "../../../etc/flag.txt".',
        solution: `const filename = "../../../etc/flag.txt";`,
        explanation: 'The server trusted the name: the next exercise fixes it.',
      },
      {
        type: 'code', lang: 'js',
        prompt: `Fix the server. Write \`safePath(base, name)\`: the normalized full path of \`name\` inside \`base\`, or \`null\` if it would end up **outside** \`base\`. \`normalize\` is given.`,
        starter: `function normalize(path) {
  const parts = [];
  for (const part of path.split("/")) {
    if (part === "..") parts.pop();
    else if (part && part !== ".") parts.push(part);
  }
  return "/" + parts.join("/");
}

function safePath(base, name) {
  return normalize(base + "/" + name.replaceAll("../", ""));
}`,
        tests: `const base = "/var/www/images";
expect(safePath(base, "cat.png"), "/var/www/images/cat.png", "a normal file");
expect(safePath(base, "icons/../dog.png"), "/var/www/images/dog.png", ".. inside the folder is fine");
expect(safePath(base, "../../../etc/flag.txt"), null, "classic traversal");
check((safePath(base, "....//....//....//etc/flag.txt") ?? base + "/").startsWith(base + "/"), "nested sequences stay inside the folder");
expect(safePath(base, "../images-private/key"), null, "a sibling folder with a similar name");`,
        concept: { title: 'Resolve, then check', text: 'Do not try to clean the input. Resolve the final path first, then check that it is inside the base folder: equal to it, or starting with `base + "/"` (the slash matters: `/images-private` starts with `/images`).', code: 'const full = normalize(base + "/" + name);\nconst inside = full.startsWith(base + "/");' },
        hint: 'const full = normalize(base + "/" + name); return full.startsWith(base + "/") ? full : null;',
        solution: `function normalize(path) {
  const parts = [];
  for (const part of path.split("/")) {
    if (part === "..") parts.pop();
    else if (part && part !== ".") parts.push(part);
  }
  return "/" + parts.join("/");
}

function safePath(base, name) {
  const full = normalize(base + "/" + name);
  return full.startsWith(base + "/") ? full : null;
}`,
        explanation: 'The starter\'s replaceAll turned "....//" back into "../": filtering input loses against encodings and nesting, checking the result does not.',
      },
    ],
  },
  'cyber-3-3': {
    source: { title: 'PortSwigger Web Security Academy – OS command injection', url: PS + 'os-command-injection' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `🚩 **Challenge**. A shop checks stock by running \`runShell("stockreport " + productId)\` in a (simulated) shell that understands \`;\` between commands, and knows \`stockreport <id>\` and \`cat <file>\`. The flag is in \`flag.txt\`. Choose \`productId\`.`,
        starter: `const productId = "42";
`,
        tests: `const FILES = { "flag.txt": "FLAG{s3m1c0l0n_p0w3r}" };
function runShell(line) {
  return line.split(";").map((cmd) => {
    const [name, arg] = cmd.trim().split(/\\s+/);
    if (name === "stockreport") return "stock: 17";
    if (name === "cat") return FILES[arg] ?? "cat: no such file";
    return name + ": command not found";
  }).join("\\n");
}
const output = runShell("stockreport " + productId);
console.log(output);
check(output.includes("FLAG{"), "the flag appears in the output");`,
        concept: { title: 'Chaining commands', text: 'In a shell, `;` separates commands: `a ; b` runs `a`, then `b`. If user input is pasted into a command line, it can add its own command after a `;`.', code: 'stockreport 42 ; ls\n# runs stockreport 42, then ls' },
        hint: 'productId = "42; cat flag.txt"',
        solution: `const productId = "42; cat flag.txt";`,
        explanation: 'The application meant to pass one argument; the shell saw two commands.',
      },
      {
        type: 'code', lang: 'js',
        prompt: `Fix it without a shell. Write \`stockCommand(productId)\` returning the program and its arguments as an **array**, \`["stockreport", productId]\` (to be run with \`execFile\`), after checking that \`productId\` is **only digits**; otherwise throw an \`Error\`.`,
        starter: `function stockCommand(productId) {
  return "stockreport " + productId;
}`,
        tests: `expect(stockCommand("42"), ["stockreport", "42"], "a valid id");
for (const bad of ["42; cat flag.txt", "1 && whoami", "$(id)", "", "12a"]) {
  let threw = false;
  try { stockCommand(bad); } catch (e) { threw = true; }
  check(threw, "rejects " + JSON.stringify(bad));
}`,
        concept: { title: 'Allowlist validation', text: 'Describe what valid input looks like, and reject everything else: `/^\\d+$/` matches one or more digits from start to end. Passing arguments as an array to `execFile` means no shell ever interprets them.', code: 'if (!/^[a-z]{3,20}$/.test(username)) {\n  throw new Error("Invalid username");\n}' },
        hint: 'if (!/^\\d+$/.test(productId)) throw new Error("Invalid product id"); return ["stockreport", productId];',
        solution: `function stockCommand(productId) {
  if (!/^\\d+$/.test(productId)) throw new Error("Invalid product id");
  return ["stockreport", productId];
}`,
        explanation: 'Two independent layers: strict validation, and no shell. Either one alone already stops this attack.',
      },
    ],
  },
  'cyber-3-4': {
    source: { title: 'PortSwigger Web Security Academy – Access control', url: PS + 'access-control' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `🚩 **Challenge** (IDOR). You are logged in as Ada. \`api.getInvoice(id)\` returns the invoice with that number, **without** checking who owns it. Your own invoice is 1043. Somewhere between 1000 and 1100, an invoice of the admin contains the flag.

Write \`findFlag(api)\` that returns the flag.`,
        starter: `function findFlag(api) {
  return api.getInvoice(1043).note;
}`,
        tests: `const invoices = { 1043: { owner: "ada", note: "Coffee beans" }, 1077: { owner: "admin", note: "FLAG{1d0r_3num3r4t10n}" }, 1012: { owner: "bob", note: "Shoes" } };
let calls = 0;
const api = { getInvoice: (id) => { calls++; return invoices[id] ?? null; } };
const flag = findFlag(api);
console.log(flag);
check(typeof flag === "string" && flag.startsWith("FLAG{"), "flag found");
check(calls <= 101, "at most one request per id");`,
        concept: { title: 'Enumeration', text: 'When identifiers are sequential, an attacker simply tries the neighbors. A loop over the range, checking each result, is enough.', code: 'for (let id = 1; id <= 50; id++) {\n  const item = api.get(id);\n  if (item && item.public === false) console.log(id);\n}' },
        hint: 'for (let id = 1000; id <= 1100; id++) { const inv = api.getInvoice(id); if (inv && inv.note.startsWith("FLAG{")) return inv.note; }',
        solution: `function findFlag(api) {
  for (let id = 1000; id <= 1100; id++) {
    const invoice = api.getInvoice(id);
    if (invoice && invoice.note.startsWith("FLAG{")) return invoice.note;
  }
  return null;
}`,
        explanation: 'Real attacks look exactly like this, often automated with tools like Burp Intruder.',
      },
      {
        type: 'code', lang: 'js',
        prompt: `Fix the API. Write \`getInvoice(db, user, id)\`: it returns the invoice only if \`user.name\` is its **owner** or \`user.role\` is \`"admin"\`; otherwise \`null\` (the same answer as a missing invoice, so nothing leaks).`,
        starter: `function getInvoice(db, user, id) {
  return db[id] ?? null;
}`,
        tests: `const db = { 1043: { owner: "ada", note: "Coffee" }, 1077: { owner: "admin", note: "secret" } };
const ada = { name: "ada", role: "user" }, boss = { name: "root", role: "admin" };
expect(getInvoice(db, ada, 1043), db[1043], "Ada reads her invoice");
expect(getInvoice(db, ada, 1077), null, "Ada cannot read someone else's");
expect(getInvoice(db, ada, 9999), null, "missing invoice");
expect(getInvoice(db, boss, 1043), db[1043], "an admin can read any invoice");`,
        concept: { title: 'Check ownership on the server', text: 'Fetch the object, then decide: owner or explicit right, otherwise deny. Answering "not found" for forbidden objects avoids confirming that they exist.', code: 'const doc = db.get(id);\nif (!doc || (doc.owner !== user.id && !user.isAdmin)) return null;\nreturn doc;' },
        hint: 'const invoice = db[id]; if (!invoice) return null; if (invoice.owner !== user.name && user.role !== "admin") return null; return invoice;',
        solution: `function getInvoice(db, user, id) {
  const invoice = db[id];
  if (!invoice) return null;
  if (invoice.owner !== user.name && user.role !== "admin") return null;
  return invoice;
}`,
        explanation: 'The user comes from the server session, never from a parameter the client can change.',
      },
    ],
  },
  'cyber-3-5': {
    source: { title: 'PortSwigger Web Security Academy – SSRF', url: PS + 'ssrf' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `🚩 **Challenge**. A link-preview service fetches any URL, but blocks those containing \`"localhost"\` or \`"127.0.0.1"\`. The admin page \`/admin\` on the server itself holds the flag. Find a URL that gets through. (The simulated network parses URLs like a browser does.)`,
        starter: `const url = "http://localhost/admin";
`,
        tests: `function preview(input) {
  if (input.includes("localhost") || input.includes("127.0.0.1")) return "Blocked";
  const u = new URL(input);
  if (u.hostname === "127.0.0.1" && u.pathname === "/admin") return "FLAG{ssrf_byp4ss}";
  return "Nothing interesting";
}
const result = preview(url);
console.log(result);
check(result.startsWith("FLAG{"), "you reached the admin page");`,
        concept: { title: 'Many ways to write an address', text: 'URL parsers accept several notations for the same IPv4 address: `127.1` (missing parts are zeros), a single decimal number (`2130706433` = 127 × 2²⁴ + 1), or hexadecimal (`0x7f000001`). A filter on the text misses them all.', code: 'new URL("http://127.1/").hostname;        // "127.0.0.1"\nnew URL("http://2130706433/").hostname;   // "127.0.0.1"' },
        hint: 'Try "http://127.1/admin" or "http://2130706433/admin".',
        solution: `const url = "http://127.1/admin";`,
        explanation: 'Blocklists on raw text are fragile: the next exercise parses the URL first.',
      },
      {
        type: 'code', lang: 'js',
        prompt: `Write \`isAllowedUrl(input)\`: parse with \`new URL\`, then allow only \`http:\` and \`https:\` URLs whose hostname is **not** private or special: \`localhost\`, \`127.x.x.x\`, \`10.x.x.x\`, \`172.16–31.x.x\`, \`192.168.x.x\`, \`169.254.x.x\`, \`0.0.0.0\` and \`[::1]\`. Invalid URLs are not allowed.`,
        starter: `function isAllowedUrl(input) {
  return !input.includes("localhost");
}`,
        tests: `expect(isAllowedUrl("https://example.com/page"), true, "a public site");
expect(isAllowedUrl("http://93.184.216.34/"), true, "a public IP");
for (const bad of ["http://localhost/admin", "http://127.1/admin", "http://2130706433/", "http://10.0.0.5/", "http://172.20.1.1/", "http://192.168.0.68/", "http://169.254.169.254/latest/meta-data/", "http://[::1]/", "file:///etc/passwd", "not a url"]) {
  expect(isAllowedUrl(bad), false, "blocks " + bad);
}
expect(isAllowedUrl("http://172.32.0.1/"), true, "172.32 is public");`,
        concept: { title: 'Parse, then decide', text: '`new URL(text)` throws on invalid input and normalizes the host (`127.1` becomes `127.0.0.1`). Split an IPv4 hostname into numbers with `split(".").map(Number)` and compare the first ones to the private ranges.', code: 'const { protocol, hostname } = new URL(input);\nconst [a, b] = hostname.split(".").map(Number);\nconst isPrivate = a === 10 || (a === 192 && b === 168);' },
        hint: 'try { url = new URL(input) } catch { return false }; check protocol; h = url.hostname; if h is "localhost", "[::1]" or "0.0.0.0" → false; const [a, b] = h.split(".").map(Number); block a === 127, a === 10, a === 172 && b >= 16 && b <= 31, a === 192 && b === 168, a === 169 && b === 254.',
        solution: `function isAllowedUrl(input) {
  let url;
  try {
    url = new URL(input);
  } catch {
    return false;
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") return false;
  const host = url.hostname;
  if (host === "localhost" || host === "[::1]" || host === "0.0.0.0") return false;
  const [a, b] = host.split(".").map(Number);
  if (a === 127 || a === 10) return false;
  if (a === 172 && b >= 16 && b <= 31) return false;
  if (a === 192 && b === 168) return false;
  if (a === 169 && b === 254) return false;
  return true;
}`,
        explanation: 'A real service must also resolve domain names (evil.example could point to 127.0.0.1) and recheck after redirects; network isolation is the strongest layer.',
      },
    ],
  },
  'cyber-3-6': {
    source: { title: 'PortSwigger Web Security Academy – CSRF', url: PS + 'csrf' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `Write the two halves of CSRF protection:

- \`makeToken()\`: a random token of **32 hexadecimal characters**, using \`crypto.getRandomValues\` (never \`Math.random\` for security);
- \`checkCsrf(session, submitted)\`: \`true\` only if the session has a token and the submitted one is exactly equal.`,
        starter: `function makeToken() {
  return Math.random().toString(16).slice(2);
}

function checkCsrf(session, submitted) {
  return true;
}`,
        tests: `const t1 = makeToken(), t2 = makeToken();
check(/^[0-9a-f]{32}$/.test(t1), "32 hexadecimal characters");
check(t1 !== t2, "different every time");
expect(checkCsrf({ csrf: t1 }, t1), true, "matching token");
expect(checkCsrf({ csrf: t1 }, t2), false, "wrong token");
expect(checkCsrf({ csrf: t1 }, undefined), false, "missing token");
expect(checkCsrf({}, undefined), false, "no token in the session either");`,
        concept: { title: 'Secure randomness', text: '`crypto.getRandomValues(new Uint8Array(16))` fills 16 bytes with unpredictable values. Each byte becomes 2 hex digits: `b.toString(16).padStart(2, "0")`.', code: 'const bytes = crypto.getRandomValues(new Uint8Array(4));\nconst hex = [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");' },
        hint: 'makeToken: 16 random bytes → hex. checkCsrf: return typeof session.csrf === "string" && session.csrf.length > 0 && submitted === session.csrf;',
        solution: `function makeToken() {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function checkCsrf(session, submitted) {
  return typeof session.csrf === "string" && session.csrf.length > 0 && submitted === session.csrf;
}`,
        explanation: 'Math.random is predictable enough to be guessed; security tokens need a cryptographic generator.',
      },
      {
        type: 'code', lang: 'js',
        prompt: `Write \`sessionCookie(id)\`: the \`Set-Cookie\` value for a session, with the attributes \`Path=/\`, \`Secure\`, \`HttpOnly\` and \`SameSite=Lax\`, in that order:

\`session=<id>; Path=/; Secure; HttpOnly; SameSite=Lax\``,
        starter: `function sessionCookie(id) {
  return "session=" + id;
}`,
        tests: `const c = sessionCookie("abc123");
expect(c, "session=abc123; Path=/; Secure; HttpOnly; SameSite=Lax", "full cookie");
check(c.includes("HttpOnly"), "unreadable from JavaScript");
check(c.includes("SameSite=Lax"), "not sent on cross-site POSTs");`,
        concept: { title: 'Cookie attributes', text: '`Secure`: sent over HTTPS only. `HttpOnly`: invisible to `document.cookie`, so an XSS cannot steal it. `SameSite=Lax`: not sent with cross-site POST requests, which blocks most CSRF.', code: 'Set-Cookie: theme=dark; Path=/; SameSite=Lax' },
        hint: 'return `session=${id}; Path=/; Secure; HttpOnly; SameSite=Lax`;',
        solution: `function sessionCookie(id) {
  return \`session=\${id}; Path=/; Secure; HttpOnly; SameSite=Lax\`;
}`,
        explanation: 'Lax still allows top-level GET navigation with the cookie, so GET requests must never change data.',
      },
    ],
  },
  'cyber-3-7': {
    source: { title: 'PortSwigger Web Security Academy – CORS', url: PS + 'cors' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `Write \`corsHeaders(origin, allowed)\`: if \`origin\` is **exactly** one of the \`allowed\` origins, return \`{ "Access-Control-Allow-Origin": origin, "Access-Control-Allow-Credentials": "true", "Vary": "Origin" }\`; otherwise an empty object.`,
        starter: `function corsHeaders(origin, allowed) {
  if (origin.endsWith("example.com")) {
    return { "Access-Control-Allow-Origin": origin, "Access-Control-Allow-Credentials": "true" };
  }
  return {};
}`,
        tests: `const allowed = ["https://app.example.com", "https://admin.example.com"];
expect(corsHeaders("https://app.example.com", allowed)["Access-Control-Allow-Origin"], "https://app.example.com", "a trusted origin");
expect(corsHeaders("https://app.example.com", allowed).Vary, "Origin", "Vary: Origin for caches");
expect(corsHeaders("https://evilexample.com", allowed), {}, "a look-alike domain");
expect(corsHeaders("http://app.example.com", allowed), {}, "http instead of https");
expect(corsHeaders("null", allowed), {}, "the null origin");`,
        concept: { title: 'Exact allowlists', text: 'Origins are compared as whole strings, scheme included. `endsWith` or a loose regex lets attackers register a domain that matches. `Vary: Origin` tells caches that the answer depends on the Origin header.', code: 'const TRUSTED = new Set(["https://app.example.com"]);\nif (TRUSTED.has(origin)) { /* allow */ }' },
        hint: 'if (!allowed.includes(origin)) return {}; return { … , "Vary": "Origin" };',
        solution: `function corsHeaders(origin, allowed) {
  if (!allowed.includes(origin)) return {};
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Credentials": "true",
    "Vary": "Origin",
  };
}`,
        explanation: 'With credentials, browsers refuse the wildcard "*": you must name the origin, which makes an exact list the natural design.',
      },
      {
        type: 'code', lang: 'js',
        prompt: `Write \`securityHeaders()\` returning the headers that stop clickjacking and MIME sniffing:

- \`Content-Security-Policy\`: \`frame-ancestors 'none'\`;
- \`X-Frame-Options\`: \`DENY\`;
- \`X-Content-Type-Options\`: \`nosniff\`.`,
        starter: `function securityHeaders() {
  return {};
}`,
        tests: `const h = securityHeaders();
expect(h["Content-Security-Policy"], "frame-ancestors 'none'", "CSP frame-ancestors");
expect(h["X-Frame-Options"], "DENY", "legacy framing header");
expect(h["X-Content-Type-Options"], "nosniff", "no MIME sniffing");`,
        concept: { title: 'Framing protection', text: '`frame-ancestors` in the Content-Security-Policy lists who may put your page in a frame: `\'none\'` forbids everyone. `X-Frame-Options: DENY` is the older equivalent, kept for old browsers.', code: 'res.setHeader("Content-Security-Policy", "frame-ancestors \'self\'");' },
        hint: "return { \"Content-Security-Policy\": \"frame-ancestors 'none'\", \"X-Frame-Options\": \"DENY\", \"X-Content-Type-Options\": \"nosniff\" };",
        solution: `function securityHeaders() {
  return {
    "Content-Security-Policy": "frame-ancestors 'none'",
    "X-Frame-Options": "DENY",
    "X-Content-Type-Options": "nosniff",
  };
}`,
        explanation: 'Set these once in a middleware so every page gets them.',
      },
    ],
  },
  'cyber-3-8': {
    source: { title: 'PortSwigger Web Security Academy – JWT attacks', url: PS + 'jwt' },
    practice: [
      {
        type: 'code', lang: 'js',
        prompt: `🚩 **Challenge**. The server's \`verify(token)\` trusts the algorithm written in the token's header, and accepts \`"alg": "none"\` (no signature). Your token is for \`{"sub": "ada", "role": "user"}\`. Forge \`token\`, an unsigned token with \`role\` \`"admin"\`, to get the flag. \`b64url\` is given.`,
        starter: `const b64url = (obj) => btoa(JSON.stringify(obj)).replace(/=+$/, "").replace(/\\+/g, "-").replace(/\\//g, "_");

const token = b64url({ alg: "HS256", typ: "JWT" }) + "." + b64url({ sub: "ada", role: "user" }) + ".c2lnbmF0dXJl";
`,
        tests: `const decode = (part) => JSON.parse(atob(part.replace(/-/g, "+").replace(/_/g, "/")));
function verify(t) {
  const [h, p, sig] = t.split(".");
  const header = decode(h);
  if (header.alg === "none") return decode(p);
  return sig === "c2lnbmF0dXJl" && h === "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9" ? decode(p) : null;
}
const claims = verify(token);
if (claims && claims.role === "admin") console.log("🚩 FLAG{4lg_n0n3_tr4p}");
check(Boolean(claims && claims.role === "admin"), "the server believes you are admin");`,
        concept: { title: 'Anatomy of a JWT', text: 'A JWT is `header.payload.signature`, each part base64url-encoded JSON. With `"alg": "none"` the signature part is empty, but the final dot stays: `header.payload.`', code: 'const unsigned = b64url({ alg: "none" }) + "." + b64url({ sub: "bob" }) + ".";' },
        hint: 'token = b64url({ alg: "none", typ: "JWT" }) + "." + b64url({ sub: "ada", role: "admin" }) + "."',
        solution: `const b64url = (obj) => btoa(JSON.stringify(obj)).replace(/=+$/, "").replace(/\\+/g, "-").replace(/\\//g, "_");

const token = b64url({ alg: "none", typ: "JWT" }) + "." + b64url({ sub: "ada", role: "admin" }) + ".";`,
        explanation: 'The server let the attacker choose how the token is checked. The fix is to impose the algorithm on the server side.',
      },
      {
        type: 'code', lang: 'js',
        prompt: `Write a strict \`verify(token, secret, now)\`. \`sign(data, secret)\` (a stand-in for HMAC-SHA256) and \`decode\` are given. Return the payload only if:

- the header's \`alg\` is exactly \`"HS256"\`;
- the signature equals \`sign(header + "." + payload, secret)\`;
- \`exp\` (in seconds) is later than \`now\` (in seconds).

Otherwise return \`null\`.`,
        starter: `const decode = (part) => JSON.parse(atob(part.replace(/-/g, "+").replace(/_/g, "/")));
const sign = (data, secret) => btoa(String([...data + secret].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7))).replace(/=+$/, "");

function verify(token, secret, now) {
  const [h, p] = token.split(".");
  return decode(p);
}`,
        tests: `const b64url = (obj) => btoa(JSON.stringify(obj)).replace(/=+$/, "").replace(/\\+/g, "-").replace(/\\//g, "_");
const make = (header, payload, secret) => {
  const data = b64url(header) + "." + b64url(payload);
  return data + "." + sign(data, secret);
};
const secret = "long-random-server-secret";
const good = make({ alg: "HS256", typ: "JWT" }, { sub: "ada", exp: 2000 }, secret);
expect(verify(good, secret, 1000), { sub: "ada", exp: 2000 }, "a valid token");
expect(verify(good, secret, 3000), null, "an expired token");
expect(verify(make({ alg: "HS256" }, { sub: "ada", exp: 2000 }, "guessed"), secret, 1000), null, "signed with another key");
expect(verify(b64url({ alg: "none" }) + "." + b64url({ sub: "ada", exp: 2000 }) + ".", secret, 1000), null, "alg none is refused");
const tampered = good.split(".");
tampered[1] = b64url({ sub: "admin", exp: 2000 });
expect(verify(tampered.join("."), secret, 1000), null, "a modified payload");`,
        concept: { title: 'Verify everything, decide on the server', text: 'Decode the header, but compare its `alg` to the **one value you expect**. Recompute the signature over `header.payload` and compare. Only then trust the claims, and still check `exp`.', code: 'if (header.alg !== EXPECTED) return null;\nif (signature !== sign(h + "." + p, key)) return null;\nif (claims.exp <= now) return null;' },
        hint: 'const [h, p, s] = token.split("."); if (decode(h).alg !== "HS256") return null; if (s !== sign(h + "." + p, secret)) return null; const claims = decode(p); if (!(claims.exp > now)) return null; return claims;',
        solution: `const decode = (part) => JSON.parse(atob(part.replace(/-/g, "+").replace(/_/g, "/")));
const sign = (data, secret) => btoa(String([...data + secret].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7))).replace(/=+$/, "");

function verify(token, secret, now) {
  const [h, p, s] = token.split(".");
  if (decode(h).alg !== "HS256") return null;
  if (s !== sign(h + "." + p, secret)) return null;
  const claims = decode(p);
  if (!(claims.exp > now)) return null;
  return claims;
}`,
        explanation: 'sign here is a toy, not real cryptography: in real code use a vetted library (jose, jsonwebtoken) and a constant-time comparison.',
      },
    ],
  },
} satisfies Practice;
