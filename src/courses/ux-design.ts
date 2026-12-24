import type { Course } from '../lib/types';

// Follows Laws of UX (Jon Yablonski) for the 12 core laws, then Apple's Human Interface Guidelines.
export default {
  id: 'ux-design',
  title: 'UI / UX design',
  tagline: 'The 12 laws of UX, Apple’s design rules, and accessible color.',
  icon: 'phone-portrait',
  color: '#FF2D55',
  order: 9,
  category: 'other',
  units: [
    {
      id: 'ux-u1',
      title: 'The laws of UX',
      lessons: [
        {
          id: 'ux-1-1',
          title: 'Jakob, Fitts and Hick',
          steps: [
            {
              type: 'learn',
              title: '1 · Jakob’s law',
              figure: 'jakob',
              text: `Users spend most of their time on **other** apps and sites. They expect yours to work the same way.

- put things where people look for them (search at the top, settings behind a gear, back at the top left);
- use standard controls before inventing new ones;
- when you must change a familiar design, let people keep the old one for a while.`,
            },
            {
              type: 'learn',
              title: '2 · Fitts’s law',
              figure: 'fitts',
              text: `The time to hit a target depends on its **distance** and its **size**: far and small is slow, close and big is fast.

\`time = a + b × log2(distance / width + 1)\`

The \`log2(...)\` part is the **index of difficulty**. In practice:

- make touch targets big enough: Apple asks for at least **44 × 44 points**;
- put frequent actions close to the thumb (bottom of the screen on phones);
- leave space between buttons that do very different things (Save / Delete).`,
            },
            {
              type: 'learn',
              title: '3 · Hick’s law',
              figure: 'hick',
              text: `The time to decide grows with the **number** and **complexity** of choices: \`time = a + b × log2(n + 1)\`.

- show fewer options at once, and highlight the recommended one;
- split long tasks into steps (onboarding, checkout);
- hide advanced options behind "More" (**progressive disclosure**).

It does not apply when people already know exactly what they want and search for it.`,
            },
            {
              type: 'choice',
              prompt: 'A "Delete account" button sits 4 points from "Save". Which law does this break?',
              options: ['Fitts’s law', 'Jakob’s law', 'Hick’s law'],
              answer: 0,
              explanation: 'Targets this close are easy to hit by mistake. Give destructive actions distance (and a confirmation).',
            },
            {
              type: 'choice',
              prompt: 'Your settings screen shows 40 options at once. What helps most?',
              options: ['Group them and show the advanced ones behind a "More" row', 'Make every option red', 'Add 10 more options'],
              answer: 0,
              explanation: 'Hick’s law: fewer visible choices make decisions faster. Progressive disclosure keeps power features reachable.',
            },
            {
              type: 'choice',
              prompt: 'Why put a shopping cart icon at the top right of an online shop?',
              options: ['Jakob’s law: people expect it there from other shops', 'Fitts’s law: corners are slow to reach', 'It is a legal requirement'],
              answer: 0,
              explanation: 'Familiar placement means zero learning: users find it without searching.',
            },
          ],
        },
        {
          id: 'ux-1-2',
          title: 'Memory and complexity',
          steps: [
            {
              type: 'learn',
              title: '4 · Miller’s law and chunking',
              figure: 'miller',
              text: `Working memory holds only a few items at a time (Miller said 7 ± 2; today, research says closer to 4). **Chunking** groups information into meaningful blocks:

\`0612345678\` is hard to read, \`06 12 34 56 78\` is easy.

This is not a rule to "always show 7 items": it is a reason to group, label and space content so people can scan it.`,
            },
            {
              type: 'learn',
              title: '5 · Tesler’s law',
              figure: 'tesler',
              text: `Every system has a **minimum of complexity** that cannot be removed, only moved. Either the user deals with it, or the app does.

Good design moves it to the app: detect the card type from its number, fill the city from the postcode, pick a sensible default. Do not oversimplify to the point of hiding what people need.`,
            },
            {
              type: 'learn',
              title: 'Cognitive load',
              text: `**Cognitive load** is the mental effort an interface demands. Reduce the part that has nothing to do with the task:

- one primary action per screen;
- recognition rather than recall: show options instead of asking people to remember them;
- remove decorative noise that competes with content.`,
            },
            {
              type: 'choice',
              prompt: 'A form asks for "Card type" although it could be detected from the number. Which law suggests removing it?',
              options: ['Tesler’s law', 'Miller’s law', 'Fitts’s law'],
              answer: 0,
              explanation: 'The complexity (knowing the card type) is moved from the user to the system.',
            },
            {
              type: 'choice',
              prompt: 'Which is an example of chunking?',
              options: ['Showing an IBAN in groups of 4 characters', 'Making the IBAN field wider', 'Writing the IBAN in red'],
              answer: 0,
              explanation: 'Groups of 4 can be read and checked one at a time.',
            },
          ],
        },
        {
          id: 'ux-1-3',
          title: 'Grouping (Gestalt)',
          steps: [
            {
              type: 'learn',
              title: '6 · Law of proximity',
              figure: 'proximity',
              text: `Elements **close** to each other are seen as a group. Spacing is your first grouping tool, before lines and boxes.

A label must be closer to its own field than to the previous one; a section needs more space above than inside.`,
            },
            {
              type: 'learn',
              title: '7 · Law of similarity',
              figure: 'similarity',
              text: `Elements that **look alike** (color, shape, size) are seen as related and expected to behave the same.

So: all links look the same, all buttons of one kind look the same, and something that is not clickable must not look like a button.`,
            },
            {
              type: 'learn',
              title: '8 · Law of common region',
              figure: 'region',
              text: `Elements inside the **same area** (a card, a background, a border) are seen as a group, even if they are far apart.

iOS grouped lists (rounded sections in Settings) use it: each section is one region.`,
            },
            {
              type: 'choice',
              prompt: 'A form label is exactly halfway between two fields. What is the problem?',
              options: ['Proximity: we cannot tell which field it belongs to', 'Similarity: the fields look alike', 'Hick: too many fields'],
              answer: 0,
              explanation: 'Put the label close to its field and add more space before the next pair.',
            },
            {
              type: 'choice',
              prompt: 'Plain text is underlined and blue like the links, but does nothing when tapped. Which law is misused?',
              options: ['Law of similarity', 'Law of common region', 'Tesler’s law'],
              answer: 0,
              explanation: 'Things that look the same are expected to act the same.',
            },
          ],
        },
        {
          id: 'ux-1-4',
          title: 'Attention, memory and speed',
          steps: [
            {
              type: 'learn',
              title: '9 · Serial position effect',
              figure: 'serial',
              text: `In a list, people remember the **first** and **last** items best, the middle ones least.

Put key items at the ends: the most important navigation tabs first and last, the main action at the end of a flow.`,
            },
            {
              type: 'learn',
              title: '10 · Von Restorff effect',
              figure: 'restorff',
              text: `Among similar items, the one that **differs** is remembered (also called the isolation effect).

Use it for the one thing that matters: the primary button, a new feature, a warning. If everything is highlighted, nothing is. And do not rely on color alone: some people do not see it.`,
            },
            {
              type: 'learn',
              title: '11 · Peak-end rule',
              figure: 'peakend',
              text: `People judge an experience by its **most intense moment** (the peak) and by its **end**, not by the average.

Design the best moments carefully (a lesson completed, a payment done) and end flows on a positive note. Painful moments (errors, waiting) are remembered too: make them gentle and helpful.`,
            },
            {
              type: 'learn',
              title: '12 · Doherty threshold',
              figure: 'doherty',
              text: `Productivity soars when the system answers in under **400 ms**: people stay in the flow.

When real work takes longer, **show** something at once: a pressed state, a skeleton screen, a progress bar, an optimistic update. Perceived speed matters as much as real speed.

Related laws: the **goal-gradient effect** (people speed up near a goal: show progress) and the **Zeigarnik effect** (unfinished tasks stay in mind: show what is left).`,
            },
            {
              type: 'choice',
              prompt: 'A pricing page shows three plans; the middle one is larger, colored and labeled "Popular". Which law?',
              options: ['Von Restorff effect', 'Tesler’s law', 'Jakob’s law'],
              answer: 0,
              explanation: 'The item that stands out is noticed and remembered: here, the plan the company recommends.',
            },
            {
              type: 'choice',
              prompt: 'A lesson app shows a big celebration when you finish. Which law does it use?',
              options: ['Peak-end rule', 'Serial position effect', 'Law of proximity'],
              answer: 0,
              explanation: 'A strong, positive end shapes how the whole session is remembered.',
            },
            {
              type: 'choice',
              prompt: 'Saving takes 2 seconds. What does the Doherty threshold suggest?',
              options: [
                'React within 400 ms: show progress or update the UI optimistically',
                'Nothing: 2 seconds is fine',
                'Hide the save button',
              ],
              answer: 0,
              explanation: 'Immediate feedback keeps people confident that their action worked.',
            },
          ],
        },
      ],
    },
    {
      id: 'ux-u2',
      title: 'Apple’s design rules',
      lessons: [
        {
          id: 'ux-2-1',
          title: 'Human Interface Guidelines',
          steps: [
            {
              type: 'learn',
              title: 'Apple’s principles',
              text: `Apple’s **Human Interface Guidelines** (HIG) describe how apps should look and behave on its platforms. Today they rest on three principles:

- **Hierarchy**: controls and content are clearly ordered; the content comes first, controls float above it;
- **Harmony**: the interface matches the shapes of the hardware and the software around it;
- **Consistency**: platform conventions are respected, so apps feel familiar everywhere.

Older editions spoke of **clarity**, **deference** (the UI steps back for the content) and **depth** (layers and motion explain where you are). The spirit is the same.`,
            },
            {
              type: 'learn',
              title: 'Layout rules',
              text: `- touch targets of at least **44 × 44 pt**;
- respect the **safe areas** (notch, Dynamic Island, home indicator);
- primary navigation in a **tab bar** at the bottom (2 to 5 tabs), hierarchy with a navigation bar and a back button at the top left;
- one clear primary action; destructive actions in red, with confirmation;
- use the system fonts (SF Pro) and **Dynamic Type**, so text follows the size the user chose.`,
            },
            {
              type: 'learn',
              title: 'Feedback and motion',
              text: `Every action gets a response: a pressed state, a haptic, an animation that shows where things go. Motion must be short and meaningful, and honor **Reduce Motion** in the accessibility settings.

Alerts are for important, rare information that needs a decision. For everything else, prefer inline messages.`,
            },
            {
              type: 'input',
              prompt: 'What is Apple’s minimum touch target size, in points (one number)?',
              answers: ['44', '44pt', '44 pt', '44x44', '44 x 44'],
              explanation: '44 × 44 points: big enough for a fingertip, the practical application of Fitts’s law.',
            },
            {
              type: 'choice',
              prompt: 'How many tabs should an iOS tab bar have?',
              options: ['2 to 5', '1', 'As many as needed, it scrolls'],
              answer: 0,
              explanation: 'Beyond 5, iOS adds a "More" tab: keep the main sections few and stable.',
            },
            {
              type: 'choice',
              prompt: 'Why use Dynamic Type instead of fixed font sizes?',
              options: [
                'Text follows the size each user chose in Settings, which many people need',
                'It makes the app smaller',
                'Fixed sizes are forbidden on the App Store',
              ],
              answer: 0,
              explanation: 'Accessibility: people with low vision enlarge text system-wide and expect apps to follow.',
            },
          ],
        },
        {
          id: 'ux-2-2',
          title: 'Color, contrast and accessibility',
          steps: [
            {
              type: 'learn',
              title: 'Contrast ratio',
              text: `Text must stand out from its background. The **contrast ratio** goes from **1:1** (same color) to **21:1** (black on white).

The WCAG accessibility standard, which Apple follows, asks for:

- **4.5:1** for body text (level AA);
- **3:1** for large text (bold 18 pt+, or 24 pt+) and for icons;
- 7:1 for the stricter AAA level.`,
            },
            {
              type: 'learn',
              title: 'How the ratio is computed',
              text: `1. Convert each channel (0–255) to 0–1, then to **linear light**: \`c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4\`;
2. **relative luminance**: \`L = 0.2126 R + 0.7152 G + 0.0722 B\` (green looks brightest to the eye);
3. ratio: \`(L_light + 0.05) / (L_dark + 0.05)\`.`,
              code: `// gray #767676 on white: 4.54:1, just passes AA
// gray #777777 on white: 4.48:1, fails`,
            },
            {
              type: 'learn',
              title: 'Beyond contrast',
              text: `- never use **color alone** to carry meaning: add an icon, a label or a shape (about 1 man in 12 is color-blind);
- support **dark mode** with semantic colors (label, secondary label, background) rather than fixed values;
- give every icon button an **accessibility label** for VoiceOver;
- test with the largest text size and with Reduce Motion on.`,
            },
            {
              type: 'choice',
              prompt: 'Light gray text on white measures 3.1:1. Is it fine for body text?',
              options: ['No: body text needs 4.5:1', 'Yes: anything above 3:1 is fine', 'Yes, if the font is thin'],
              answer: 0,
              explanation: '3:1 is only enough for large text and icons. Thin fonts make low contrast even worse.',
            },
            {
              type: 'choice',
              prompt: 'A form shows invalid fields only with a red border. What is missing?',
              options: ['A message or icon: color alone is not enough', 'A thicker red border', 'A sound'],
              answer: 0,
              explanation: 'Color-blind users may not see the red. Say what is wrong in text, next to the field.',
            },
          ],
        },
      ],
    },
  ],
  resources: [
    { title: 'Laws of UX (Jon Yablonski)', url: 'https://lawsofux.com/' },
    { title: 'Apple – Human Interface Guidelines', url: 'https://developer.apple.com/design/human-interface-guidelines' },
    { title: 'WCAG 2.2 – Contrast (minimum)', url: 'https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html' },
    { title: 'Nielsen Norman Group – 10 usability heuristics', url: 'https://www.nngroup.com/articles/ten-usability-heuristics/' },
  ],
} satisfies Course;
