// Checks the HLSL exercises in headless Chrome (WebGL): the solution passes, the starter fails.
// Needs Google Chrome and puppeteer-core, not a project dependency: npm i --no-save puppeteer-core
// Usage: node scripts/check-hlsl.mjs   (CHROME=path to override the Chrome location)
import puppeteer from 'puppeteer-core';
const REPO = new URL('../', import.meta.url);
const { sandboxHtml } = await import(new URL('src/lib/runner.ts', REPO));
const browser = await puppeteer.launch({ executablePath: process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage();
page.on('pageerror', (e) => console.log('PAGE ERROR', e.message));

async function run(step, code) {
  await page.setContent('<script>window.__msg=null;window.ReactNativeWebView={postMessage:function(m){window.__msg=m}}</script>' + sandboxHtml(step, code));
  await page.waitForFunction(() => window.__msg, { timeout: 15000 });
  return JSON.parse(await page.evaluate(() => window.__msg));
}
const { builtInCourses } = await import(new URL('src/lib/courses.ts', REPO));
const steps = builtInCourses.flatMap((c) => c.units.flatMap((u) => u.lessons.flatMap((l) => l.steps.filter((s) => s.type === 'code' && s.lang === 'hlsl').map((step) => ({ where: l.id, step })))));
let failures = 0;
for (const { where, step } of steps) {
  const ok = await run(step, step.solution);
  const ko = await run(step, step.starter);
  const good = ok.ok && !ko.ok;
  if (!good) failures++;
  console.log(`${good ? '✓' : '✗'} ${where}`, good ? '' : JSON.stringify({ solution: ok.lines, starter: ko.lines }));
}
console.log(steps.length, 'HLSL exercises');
await browser.close();
process.exit(failures ? 1 : 0);
