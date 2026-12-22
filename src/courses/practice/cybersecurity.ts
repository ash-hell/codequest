import type { Practice } from './index';

// Follows PortSwigger's Web Security Academy and the OWASP Top 10.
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
check(r.length === 1, "no duplicates and no other IP");`,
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
check(canDo("viewer", "write") === false, "viewer cannot write");
check(canDo("editor", "delete") === false, "editor cannot delete");
check(canDo("admin", "delete") === true, "admin can delete");
check(canDo("hacker", "read") === false, "an unknown role gets nothing");
check(canDo("editor", "launch-missiles") === false, "an unknown action is denied");`,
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
check(acceptable("Ab1!") === false, "“Ab1!” is too short despite the symbols");
check(acceptable("QWERTYUIOP12") === false, "a leaked password is refused, even in capitals");
check(acceptable("abcdefghijk") === false, "11 characters: refused");`,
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
check(found === "letmein", "the admin password is found");
check(crack(fastHash("not-in-the-list"), WORDLIST) === null, "null when no word matches");`,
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
check(suspiciousLink("https://www.bank.com/x", "bank.com") === false, "www.bank.com: safe (subdomain)");
check(suspiciousLink("https://bank.com.secure-login.io/login", "bank.com") === true, "bank.com.secure-login.io: suspicious");
check(suspiciousLink("https://mybank.com", "bank.com") === true, "mybank.com: suspicious");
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
check(isLookalike("g00gle.com", "google.com") === true, "g00gle.com imitates google.com");
check(isLookalike("paypal.com", "paypal.com") === false, "the real domain is not a look-alike");
check(isLookalike("example.com", "paypal.com") === false, "an unrelated domain is not a look-alike");`,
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
check(escapeHtml('"a" & \\'b\\'') === "&quot;a&quot; &amp; &#39;b&#39;", "double quotes, single quotes and &");
check(escapeHtml("&lt;") === "&amp;lt;", "& is escaped first (no double meaning)");`,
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
check(containsSecret('DB_PASSWORD = "hunter2"') === true, "hard-coded password detected");
check(containsSecret('api_key: "sk-123"') === true, "api_key detected");
check(containsSecret("const password = process.env.DB_PASSWORD;") === false, "reading an environment variable is fine");
check(containsSecret("AKIA123") === false, "AKIA too short: not a key");`,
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
check(redact("token=abc123&page=2") === "token=***&page=2", "token is hidden, the rest is kept");
check(redact("password=a token=b") === "password=*** token=***", "both are hidden");
check(redact("user=ada") === "user=ada", "a line without secrets is unchanged");`,
        concept: { title: 'Replacing with a regex', text: '`text.replace(/regex/g, replacement)` replaces every match. A group `( )` captures part of the match, and `$1` puts that captured part back in the replacement.', code: '"card=1234-5678".replace(/(card=)[0-9-]+/g, "$1####");\n// "card=####"' },
        hint: 'line.replace(/(password=|token=)[^\\s&]+/g, "$1***")',
        solution: `function redact(line) {
  return line.replace(/(password=|token=)[^\\s&]+/g, "$1***");
}`,
        explanation: '[^\\s&]+ stops at a space or an &, so the next parameter survives. Redacting before writing logs (OWASP A09) keeps secrets out of log files and monitoring tools.',
      },
    ],
  },
} satisfies Practice;
