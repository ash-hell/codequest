import type { Course } from '../lib/types';

export default {
  id: 'cybersecurity',
  title: 'Cybersecurity',
  tagline: 'Core habits and the most common web vulnerabilities (OWASP).',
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
      title: 'Web security (OWASP)',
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
