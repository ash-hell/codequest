import type { Course } from '../lib/types';

// Fundamentals (OWASP, NIST), then the topics of PortSwigger's Web Security Academy (server-side, client-side,
// JWT). Explanations and exercises are written for this app.

export default {
  id: 'cybersecurity',
  title: 'Cybersecurity',
  tagline: 'Core habits, then the web vulnerabilities of the PortSwigger Academy path, with Root-Me style flags.',
  icon: 'shield-checkmark-outline',
  color: '#2E7D32',
  order: 5,
  units: [
    {
      id: 'cyber-u1',
      title: 'The fundamentals',
      lessons: [
        {
          id: 'cyber-1-1',
          title: 'Thinking about security',
          steps: [
            {
              type: 'learn',
              title: 'The CIA triad',
              text: `Security protects three properties, known as the **CIA** triad:

- **Confidentiality**: only authorized people can access the information;
- **Integrity**: the information is not changed without authorization;
- **Availability**: the service works when you need it.

A **vulnerability** is a weakness, a **threat** is what can exploit it. **Risk** combines the likelihood that a threat exploits a vulnerability and the **impact** if it happens.`,
            },
            {
              type: 'choice',
              prompt: 'A DDoS attack makes a website unreachable. Which property is hit?',
              options: ['Availability', 'Confidentiality', 'Integrity'],
              answer: 0,
              explanation: 'The site no longer responds: availability is attacked, with no data leaked or changed.',
            },
            {
              type: 'choice',
              prompt: 'An attacker changes the amount of a bank transfer in transit. Which property is hit?',
              options: ['Integrity', 'Availability', 'Confidentiality'],
              answer: 0,
              explanation: 'The data was altered: integrity is protected with signatures or message authentication codes (MAC).',
            },
            {
              type: 'learn',
              title: 'Least privilege',
              text: `Every user, program or API key should have **only the rights it strictly needs**. If an account is compromised, the damage stays limited.

**Defense in depth** stacks several layers of protection: if one layer fails, the others hold.`,
            },
            {
              type: 'choice',
              prompt: 'Your backup script only needs to read a database. Which rights should it get?',
              options: ['Read-only on that database', 'Administrator, to avoid errors', 'Read and write on every database'],
              answer: 0,
              explanation: 'That is the principle of least privilege: if the script is hacked, the attacker can neither change nor delete data.',
            },
          ],
        },
        {
          id: 'cyber-1-2',
          title: 'Passwords',
          steps: [
            {
              type: 'learn',
              title: 'Never store a password',
              text: `A server must **never** keep passwords in plain text. It stores a **hash**: a one-way fingerprint. At login, it hashes the typed password and compares the fingerprints.

- Use a **slow** algorithm designed for this: **Argon2id**, bcrypt or scrypt. MD5 and SHA-256 are too fast: an attacker tries billions of guesses per second.
- Add a unique **salt** per user: two identical passwords give different hashes, which makes precomputed tables useless.`,
              code: `from argon2 import PasswordHasher

ph = PasswordHasher()           # Argon2id, random salt included
h = ph.hash("password")         # store this in the database
ph.verify(h, "password")        # raises an exception if wrong`,
            },
            {
              type: 'choice',
              prompt: 'Which algorithm should you use to store passwords?',
              options: ['Argon2id', 'MD5', 'Plain SHA-256', 'Base64'],
              answer: 0,
              explanation: 'Argon2id is slow and memory-hungry on purpose. Base64 is not even a hash: it is a reversible encoding.',
            },
            {
              type: 'choice',
              prompt: 'What is the salt for?',
              options: [
                'Two identical passwords give different hashes',
                'It encrypts the password so it can be read back',
                'It speeds up verification',
              ],
              answer: 0,
              explanation: 'Without a salt, an attacker could crack every account sharing a password at once, with precomputed tables.',
            },
            {
              type: 'learn',
              title: 'Multi-factor authentication',
              text: `**MFA** combines several factors: something you know (password), something you have (phone, security key), something you are (fingerprint).

**Passkeys** and physical keys (FIDO2) are the strongest: they are bound to the real site, so a fake phishing site cannot use them.`,
            },
            {
              type: 'choice',
              prompt: 'Which second factor resists phishing best?',
              options: ['A passkey or a FIDO2 key', 'A code received by SMS', 'A security question'],
              answer: 0,
              explanation: 'An SMS code can be relayed to a fake site in real time; a passkey checks the site domain itself.',
            },
          ],
        },
        {
          id: 'cyber-1-3',
          title: 'Phishing',
          steps: [
            {
              type: 'learn',
              title: 'Spotting phishing',
              text: `**Phishing** imitates a trusted source to make you click, type a password or pay. Warning signs:

- **urgency** or threats (“account locked in 24 hours”);
- an **address or domain** that is slightly off (\`paypa1.com\`, \`secure-paypal.com\`);
- an unusual request: credentials, a transfer, gift cards.

The right reflex: don't click, and **go through the official channel** (type the address yourself, call the number you know).`,
            },
            {
              type: 'choice',
              prompt: 'Which of these links is most suspicious for logging in to PayPal?',
              options: ['https://paypal.com.account-check.io/login', 'https://www.paypal.com/signin', 'https://paypal.com/us/home'],
              answer: 0,
              explanation: 'The real domain is the one right before the final extension: here it is account-check.io, not paypal.com.',
            },
            {
              type: 'choice',
              prompt: 'Your “CEO” emails you about an urgent, confidential transfer. What do you do?',
              options: ['Check through another known channel, for example by calling them', 'Make the transfer quickly', 'Reply to the email to ask for confirmation'],
              answer: 0,
              explanation: 'This is CEO fraud. Replying to the email is useless: you would be talking to the attacker.',
            },
            {
              type: 'choice',
              prompt: 'Does the HTTPS padlock in the address bar prove the site is legitimate?',
              options: ['No, it only proves the connection is encrypted', 'Yes, always', 'Yes, if the site looks nice'],
              answer: 0,
              explanation: 'Phishing sites get free HTTPS certificates too. Check the domain name.',
            },
          ],
        },
      ],
    },
    {
      id: 'cyber-u2',
      title: 'Server-side vulnerabilities',
      lessons: [
        {
          id: 'cyber-2-1',
          title: 'SQL injection',
          steps: [
            {
              type: 'learn',
              title: 'When input becomes code',
              text: `An **injection** happens when data typed by a user is pasted into a command. With the query below, typing \`' OR '1'='1\` as the name turns the condition into “always true”: the attacker sees every account.

The fix: **parameterized queries**. The database receives the query and the values separately; a value can never become SQL.`,
              code: `# DANGEROUS: concatenation
sql = "SELECT * FROM users WHERE name = '" + name + "'"
# SAFE: parameterized query
cur.execute("SELECT * FROM users WHERE name = ?", (name,))`,
            },
            {
              type: 'choice',
              prompt: "What does the dangerous query return if name is ' OR '1'='1 ?",
              code: `SELECT * FROM users WHERE name = '' OR '1'='1'`,
              options: ['Every user', 'No user', 'Always an error'],
              answer: 0,
              explanation: "'1'='1' is always true: the WHERE clause lets every row through.",
            },
            {
              type: 'choice',
              prompt: 'What is the real protection against SQL injection?',
              options: ['Parameterized queries', 'Removing quotes from the input', 'Hiding error messages'],
              answer: 0,
              explanation: 'Filtering characters can almost always be bypassed. Parameters structurally separate code and data.',
            },
            {
              type: 'order',
              prompt: 'Rebuild a safe search in Python (sqlite3).',
              options: [
                'def find(conn, name):',
                '    cur = conn.cursor()',
                '    cur.execute("SELECT id FROM users WHERE name = ?", (name,))',
                '    return cur.fetchall()',
              ],
              explanation: 'The ? is filled in by the database itself, safely.',
            },
          ],
        },
        {
          id: 'cyber-3-1',
          title: 'Authentication vulnerabilities',
          steps: [
            {
              type: 'learn',
              title: 'Who are you?',
              text: `**Authentication** checks that users are who they claim to be; **authorization** (access control) decides what they may then do. Broken authentication gives an attacker someone else's account, so it is a favorite target.

Authentication relies on one or more factors: something you **know** (a password), something you **have** (a phone, a security key), something you **are** (a fingerprint).

Typical flaws:

- **username enumeration**: the site reveals which accounts exist ("unknown user" vs "wrong password", different response times or status codes);
- **brute force**: trying thousands of passwords, made easy without rate limiting;
- **flawed logic**: a reset link that can be reused, a 2FA step that can be skipped by going directly to the next page.`,
            },
            {
              type: 'learn',
              title: 'Defenses',
              text: `- give the **same message** and the same response time whether the account exists or not: "Invalid username or password";
- **limit attempts** per account and per IP address, with growing delays or a temporary lock, and alert on bursts;
- accept long passphrases, check new passwords against leaked password lists, and offer **multi-factor** authentication;
- password reset links: random, single-use, short-lived, sent only to the registered address;
- never trust the client to say "step 1 is done": the server keeps the state of a multi-step login.`,
            },
            {
              type: 'choice',
              prompt: 'A login page answers "This email is not registered". What is the risk?',
              options: ['Attackers can list valid accounts, then target them', 'None: it is just helpful', 'The password is leaked'],
              answer: 0,
              explanation: 'Use a single generic message, and keep response times similar.',
            },
            {
              type: 'choice',
              prompt: 'Which control best slows down password guessing?',
              options: ['Limiting failed attempts per account and per IP', 'Hiding the login button', 'Requiring a capital letter'],
              answer: 0,
              explanation: 'Composition rules barely help; limits make guessing impractical.',
            },
          ],
        },
        {
          id: 'cyber-3-2',
          title: 'Path traversal',
          steps: [
            {
              type: 'learn',
              title: 'Escaping the folder',
              text: `Applications often build a file path from user input: \`/var/www/images/\` + \`filename\`. If \`filename\` is \`../../../etc/passwd\`, each \`../\` climbs one folder up, and the server reads a file far outside the images folder: configuration, source code, secrets.

Attackers bypass naive filters with absolute paths (\`/etc/passwd\`), encoded forms (\`%2e%2e%2f\`), nested sequences (\`....//\` becomes \`../\` after one removal), or a required extension satisfied by appending it after a null byte on old systems.`,
              code: `// vulnerable
const file = "/var/www/images/" + req.query.filename;
fs.readFile(file);`,
            },
            {
              type: 'learn',
              title: 'Preventing it',
              text: `The best fix: **do not pass user input to filesystem APIs at all**. Use an ID that maps to a known file in a table.

When you must:

1. validate the input against an **allowlist** (only letters, digits, one dot…);
2. **resolve** the full path (\`path.resolve(base, name)\`), then check that it still **starts with** the base folder;
3. run the application with the least privileges, so even a successful traversal reads little.

Removing \`../\` from the input is not enough: encoded and nested variants slip through.`,
            },
            {
              type: 'choice',
              prompt: 'Why is replacing "../" with "" in the filename a weak fix?',
              options: [
                '"....//" turns back into "../" after the replacement',
                'It removes too many characters',
                'Servers ignore ../ anyway',
              ],
              answer: 0,
              explanation: 'Resolve the path and check where it really points instead.',
            },
          ],
        },
        {
          id: 'cyber-3-3',
          title: 'OS command injection',
          steps: [
            {
              type: 'learn',
              title: 'When input reaches the shell',
              text: `Some applications run system commands with user input inside, for example to check stock: \`stockreport.sh <productId>\`. A **shell** interprets special characters:

- \`;\` and \`&&\` and \`||\` chain another command;
- \`|\` pipes into another command;
- \`\` \`cmd\` \`\` and \`$(cmd)\` run a command inside the line.

So a product ID like \`1; cat /etc/passwd\` runs a second command of the attacker's choice, with the application's rights. When the output is not shown (**blind** injection), attackers use delays (\`sleep 10\`) or send the result to a server they control.`,
            },
            {
              type: 'learn',
              title: 'Preventing it',
              text: `- prefer a **library function** over calling a command (send the email with a mail library, not \`mail\`);
- if you must run a program, call it **without a shell**, with arguments as a separate list: \`execFile("stockreport", [productId])\`. Each argument is passed as is, never interpreted;
- **validate** input strictly with an allowlist: a product ID is only digits.

Escaping shell characters yourself is error-prone: avoid the shell instead.`,
              code: `// vulnerable: the whole line goes through a shell
exec("stockreport.sh " + productId);
// safer: no shell, one argument
execFile("stockreport.sh", [productId]);`,
            },
            {
              type: 'choice',
              prompt: 'What does the input 42 && whoami do when pasted into a shell command?',
              options: ['Runs the intended command, then whoami', 'Nothing special', 'Only runs whoami if 42 is invalid'],
              answer: 0,
              explanation: '&& runs the second command when the first succeeds.',
            },
          ],
        },
        {
          id: 'cyber-3-4',
          title: 'Access control and IDOR',
          steps: [
            {
              type: 'learn',
              title: 'Broken access control',
              text: `**Access control** decides who can do what. It is the number one risk of the OWASP Top 10, because it must be checked on **every** request, by the server.

- **vertical** escalation: a normal user reaches admin functions (an \`/admin\` page that is only "hidden", a \`role=admin\` cookie the client can edit);
- **horizontal** escalation: a user reaches another user's data;
- **IDOR** (Insecure Direct Object Reference): the URL contains an identifier, \`/invoices/1043\`, and the server returns the object without checking that it belongs to the requester. Changing the number shows someone else's invoice.`,
            },
            {
              type: 'learn',
              title: 'Getting it right',
              text: `- **deny by default**: everything is forbidden unless a rule allows it;
- check permissions on the **server**, for every request, in one central place;
- never trust values from the client to decide rights (hidden fields, cookies, headers like \`Referer\`);
- for each object, check **ownership**: \`invoice.ownerId === currentUser.id\` (or an explicit admin right);
- random identifiers (UUIDs) make guessing harder, but they **do not replace** the check.`,
              code: `app.get("/invoices/:id", (req, res) => {
  const invoice = db.invoices.find(req.params.id);
  if (!invoice || invoice.ownerId !== req.user.id) return res.status(404).end();
  res.json(invoice);
});`,
            },
            {
              type: 'choice',
              prompt: 'The admin panel link is hidden from normal users, but /admin answers anyone. What is this?',
              options: ['Broken access control (security through obscurity)', 'SQL injection', 'A secure design'],
              answer: 0,
              explanation: 'Hiding a link does not protect a page: the server must check the role.',
            },
          ],
        },
        {
          id: 'cyber-3-5',
          title: 'Server-side request forgery (SSRF)',
          steps: [
            {
              type: 'learn',
              title: 'Making the server fetch for you',
              text: `Some features fetch a URL given by the user: a link preview, an image import, a webhook, a stock check calling an internal API. With **SSRF**, the attacker supplies a URL pointing **inside** the network:

- \`http://localhost/admin\`: the admin interface, which trusts requests from the server itself;
- \`http://192.168.0.68/\`: internal machines unreachable from the internet;
- \`http://169.254.169.254/\`: the cloud **metadata service**, which can hand out credentials.

The server becomes a proxy into places the attacker could never reach directly.`,
            },
            {
              type: 'learn',
              title: 'Defenses',
              text: `- if possible, accept only an **allowlist** of destinations (specific domains);
- otherwise, resolve the hostname and **block private and special addresses**: \`127.0.0.0/8\`, \`10.0.0.0/8\`, \`172.16.0.0/12\`, \`192.168.0.0/16\`, \`169.254.0.0/16\`, \`localhost\`, IPv6 \`::1\`;
- check again after **redirects**, which can lead to an internal address;
- do not return raw responses to the user;
- on the network side, the server that fetches URLs should not be able to reach internal services at all.

Blocklists alone are fragile: attackers use alternative notations like \`2130706433\` or \`127.1\` for \`127.0.0.1\`.`,
            },
            {
              type: 'choice',
              prompt: 'Why is 169.254.169.254 a classic SSRF target?',
              options: ['It is the cloud metadata service, which can expose credentials', 'It is the attacker\'s server', 'It is a public DNS'],
              answer: 0,
              explanation: 'Cloud providers serve instance data and temporary keys at that address.',
            },
          ],
        },
      ],
    },
    {
      id: 'cyber-u3',
      title: 'Client-side vulnerabilities',
      lessons: [
        {
          id: 'cyber-2-2',
          title: 'XSS',
          steps: [
            {
              type: 'learn',
              title: 'Cross-site scripting',
              text: `An **XSS** flaw lets an attacker inject JavaScript into a page that others view. The script runs in the victim's browser and can steal their session or act on their behalf.

Protections:

- **escape** data when displaying it (\`<\` becomes \`&lt;\`);
- in JS, use \`textContent\` rather than \`innerHTML\`;
- React escapes automatically, except with \`dangerouslySetInnerHTML\`;
- add a **Content Security Policy** (CSP) that blocks unexpected scripts.`,
              code: `const comment = '<img src=x onerror="alert(1)">';
el.innerHTML = comment;    // DANGEROUS: the code runs
el.textContent = comment;  // SAFE: shown as text`,
            },
            {
              type: 'choice',
              prompt: "How do you display a user's comment without an XSS risk?",
              options: ['el.textContent = comment', 'el.innerHTML = comment', 'eval(comment)'],
              answer: 0,
              explanation: 'textContent treats everything as text: tags are not interpreted.',
            },
            {
              type: 'choice',
              prompt: 'In React, when should you watch out for XSS?',
              options: ['With dangerouslySetInnerHTML', 'With {variable} in JSX', 'With useState'],
              answer: 0,
              explanation: 'JSX braces escape content. The name dangerouslySetInnerHTML is a deliberate warning.',
            },
            {
              type: 'choice',
              prompt: 'What can an attacker do with an XSS?',
              options: ["Act in the victim's browser, with their session", "Read the server's database directly", 'Shut down the server'],
              answer: 0,
              explanation: "XSS runs on the client side: it hijacks the victim's session and rights on the site.",
            },
          ],
        },
        {
          id: 'cyber-3-6',
          title: 'Cross-site request forgery (CSRF)',
          steps: [
            {
              type: 'learn',
              title: 'Riding the victim\'s session',
              text: `The browser automatically sends a site's cookies with requests to that site, even when the request comes from **another** site. With **CSRF**, a malicious page makes the victim's browser submit a request to the target (change the email address, transfer money): the session cookie goes along, and the target cannot tell the user did not mean it.

Three conditions: a **relevant action**, a session based **only on cookies**, and **no unpredictable parameter** in the request.`,
              code: `<!-- on the attacker's site -->
<form action="https://bank.example/email/change" method="POST">
  <input type="hidden" name="email" value="attacker@evil.example" />
</form>
<script>document.forms[0].submit();</script>`,
            },
            {
              type: 'learn',
              title: 'Defenses',
              text: `- a **CSRF token**: a random, secret value tied to the session, included in each form and checked by the server. The attacker's page cannot read it;
- **SameSite** cookies: \`SameSite=Lax\` (the default in modern browsers) stops cookies on cross-site POST requests; \`Strict\` stops them on all cross-site requests;
- changes of state must never happen through \`GET\` requests;
- for sensitive actions, ask for the password or a second factor again.

Session cookies should also be \`Secure\` (HTTPS only) and \`HttpOnly\` (unreadable from JavaScript, which limits XSS damage).`,
            },
            {
              type: 'choice',
              prompt: 'Why can\'t the attacker\'s page simply include the CSRF token in its forged form?',
              options: [
                'It cannot read pages of the target site, so it never sees the token',
                'Tokens are encrypted',
                'Browsers remove hidden fields',
              ],
              answer: 0,
              explanation: 'The same-origin policy keeps other sites from reading the target\'s pages.',
            },
          ],
        },
        {
          id: 'cyber-3-7',
          title: 'CORS and clickjacking',
          steps: [
            {
              type: 'learn',
              title: 'The same-origin policy and CORS',
              text: `The **same-origin policy** keeps a page from reading responses from another **origin** (scheme + host + port). **CORS** (Cross-Origin Resource Sharing) lets a server relax it: \`Access-Control-Allow-Origin: https://app.example\` tells browsers that this origin may read the response; with \`Access-Control-Allow-Credentials: true\`, even with the user's cookies.

Common misconfigurations:

- **reflecting** whatever \`Origin\` header arrives, with credentials allowed: any site can read users' private data;
- weak matching: allowing everything that **ends with** \`example.com\`, which also matches \`evilexample.com\`;
- trusting the \`null\` origin.

Fix: an exact **allowlist** of trusted origins.`,
            },
            {
              type: 'learn',
              title: 'Clickjacking',
              text: `In **clickjacking**, the attacker loads the target site in an invisible \`iframe\` over a decoy page ("Click to win!"). The victim thinks they click the decoy but click a real button of the target, logged in with their session.

Defense: forbid other sites to frame yours, with the header \`Content-Security-Policy: frame-ancestors 'none'\` (or \`'self'\`), and the older \`X-Frame-Options: DENY\`.`,
            },
            {
              type: 'choice',
              prompt: 'A server sends Access-Control-Allow-Origin equal to any Origin it receives, with credentials. What can happen?',
              options: [
                'Any website can read logged-in users\' data from this API',
                'Nothing: CORS only concerns images',
                'Only the server\'s own pages are affected',
              ],
              answer: 0,
              explanation: 'Reflecting the origin turns off the protection for every site.',
            },
          ],
        },
      ],
    },
    {
      id: 'cyber-u4',
      title: 'Tokens and secrets',
      lessons: [
        {
          id: 'cyber-3-8',
          title: 'JWT attacks',
          steps: [
            {
              type: 'learn',
              title: 'JSON Web Tokens',
              text: `A **JWT** carries claims about a user, often to keep them logged in. It has three parts separated by dots, each **base64url**-encoded:

1. the **header**: \`{"alg": "HS256", "typ": "JWT"}\`;
2. the **payload**: the claims, \`{"sub": "ada", "role": "user", "exp": 1767225600}\`;
3. the **signature**: computed from the first two parts with a secret key.

Base64url is an **encoding, not encryption**: anyone can read and modify the payload. Only the signature proves the token was issued by the server, so everything depends on verifying it correctly.`,
            },
            {
              type: 'learn',
              title: 'Classic flaws',
              text: `- the server **decodes without verifying** the signature: an attacker edits \`role\` to \`admin\`;
- it accepts \`"alg": "none"\`: a token with no signature at all is considered valid;
- it lets the token choose the algorithm (**algorithm confusion**), or uses a **weak secret** that can be cracked offline;
- it ignores the expiry (\`exp\`).

Defenses: use a well-maintained library, **force the expected algorithm** on the server side, use a long random secret (or asymmetric keys), check \`exp\`, and keep tokens short-lived.`,
            },
            {
              type: 'choice',
              prompt: 'Can a user read the payload of a JWT without the secret?',
              options: ['Yes: it is only base64url-encoded', 'No: it is encrypted', 'Only the admin can'],
              answer: 0,
              explanation: 'Never put secrets in a JWT payload; the signature protects integrity, not confidentiality.',
            },
          ],
        },
        {
          id: 'cyber-2-3',
          title: 'Secrets and HTTPS',
          steps: [
            {
              type: 'learn',
              title: 'Protecting secrets',
              text: `API keys, database passwords, tokens: these are **secrets**.

- Never in the code or in Git: use **environment variables** or a secrets manager, and add \`.env\` to \`.gitignore\`.
- A secret published by mistake is **compromised**: deleting the commit is not enough (history and copies exist). **Revoke** it and create a new one.
- Never put a secret in a mobile app or a website: anything shipped to the client can be read.`,
              code: `import os

key = os.environ["API_KEY"]  # read from the environment, not from the code`,
            },
            {
              type: 'choice',
              prompt: 'You pushed an API key to a public GitHub repository. First action?',
              options: ['Revoke the key and generate a new one', 'Delete the commit', 'Make the repository private'],
              answer: 0,
              explanation: 'Bots scan GitHub within seconds. Consider the key stolen.',
            },
            {
              type: 'learn',
              title: 'What HTTPS does',
              text: `HTTPS (HTTP + TLS) **encrypts** the traffic and **authenticates the server** with a certificate. Nobody on the network (public Wi-Fi, ISP) can read or change the data in transit.

HTTPS does not protect against a flaw in the site itself (injection, XSS), nor against a malicious site.`,
            },
            {
              type: 'choice',
              prompt: 'On public Wi-Fi, what does HTTPS protect?',
              options: ['The content of your exchanges with the site', 'Your device against viruses', 'The site against SQL injection'],
              answer: 0,
              explanation: 'TLS prevents eavesdropping and tampering; the rest depends on the site and your device.',
            },
          ],
        },
      ],
    },
  ],
  resources: [
    { title: 'OWASP Top 10', url: 'https://owasp.org/Top10/' },
    { title: 'PortSwigger Web Security Academy (free)', url: 'https://portswigger.net/web-security' },
    { title: 'OWASP Cheat Sheet Series', url: 'https://cheatsheetseries.owasp.org/' },
    { title: 'OverTheWire – Bandit (command-line game)', url: 'https://overthewire.org/wargames/bandit/' },
    { title: 'TryHackMe (free beginner paths)', url: 'https://tryhackme.com/' },
  ],
} satisfies Course;
