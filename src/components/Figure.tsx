// Illustrations of reading cards (the 12 laws of UX), drawn as SVG in the HTML view: original drawings, theme colors.
import { View } from 'react-native';
import { HtmlView } from './HtmlView';
import { usePalette, type Palette } from '../lib/theme';

type C = { fg: string; dim: string; accent: string; ok: string; bad: string; bg: string };
const T = (x: number, y: number, s: string, c: string, size = 12, anchor = 'middle', weight = 400) =>
  `<text x="${x}" y="${y}" fill="${c}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${s}</text>`;
const R = (x: number, y: number, w: number, h: number, fill: string, r = 6, extra = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;
const Circ = (x: number, y: number, r: number, fill: string) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;

function phone(x: number, c: C, label: string) {
  return R(x, 14, 90, 120, 'none', 12, `stroke="${c.dim}" stroke-width="2"`) +
    R(x + 10, 24, 70, 10, c.dim, 3) + R(x + 10, 42, 70, 14, 'none', 7, `stroke="${c.dim}"`) +
    [64, 82, 100].map((y) => R(x + 10, y, 70, 12, c.dim, 3, 'opacity=".45"')).join('') +
    T(x + 45, 152, label, c.fg, 12);
}

const FIGURES: Record<string, (c: C) => string> = {
  jakob: (c) => phone(30, c, 'Apps they know') + phone(200, c, 'Your app') +
    `<path d="M135 74 h50" stroke="${c.accent}" stroke-width="3" marker-end="url(#a)"/>` + T(160, 64, 'same', c.accent, 11),
  fitts: (c) => Circ(30, 80, 7, c.fg) + T(30, 104, 'finger', c.dim, 11) +
    `<path d="M40 80 L268 38" stroke="${c.bad}" stroke-dasharray="5 4"/>` + Circ(276, 36, 7, c.bad) + T(276, 20, 'far + small = slow', c.bad, 11, 'end') +
    `<path d="M40 80 L92 112" stroke="${c.ok}" stroke-dasharray="5 4"/>` + R(92, 96, 90, 40, c.ok, 10) + T(137, 152, 'near + big = fast', c.ok, 11),
  hick: (c) => Array.from({ length: 9 }, (_, i) => R(20 + (i % 3) * 44, 20 + Math.floor(i / 3) * 36, 38, 28, c.dim, 6, 'opacity=".5"')).join('') +
    T(84, 150, '9 choices: slow', c.bad, 12) +
    R(200, 40, 100, 30, c.accent, 8) + R(200, 80, 100, 30, 'none', 8, `stroke="${c.dim}"`) + T(250, 150, '2 choices: fast', c.ok, 12),
  miller: (c) => T(160, 50, '0612345678', c.dim, 26, 'middle', 600) + T(160, 70, 'hard to remember', c.bad, 11) +
    T(160, 116, '06 12 34 56 78', c.accent, 26, 'middle', 600) + T(160, 136, 'chunks: easy', c.ok, 11),
  tesler: (c) => R(30, 92, 90, 30, c.ok, 6) + T(75, 112, 'user', '#fff', 12) + R(200, 36, 90, 86, c.accent, 6) + T(245, 84, 'system', '#fff', 12) +
    T(160, 148, 'complexity can’t vanish: let the system carry it', c.fg, 11) +
    `<path d="M125 100 C150 70 170 70 195 80" fill="none" stroke="${c.fg}" stroke-width="2" marker-end="url(#a)"/>`,
  proximity: (c) => [0, 1, 2, 3].flatMap((i) => [0, 1].map((j) => Circ(40 + i * 22, 50 + j * 22, 8, c.accent))).join('') +
    [0, 1, 2, 3].flatMap((i) => [0, 1].map((j) => Circ(200 + i * 22, 50 + j * 22, 8, c.accent))).join('') +
    T(160, 140, 'close together = one group', c.fg, 12),
  similarity: (c) => Array.from({ length: 12 }, (_, i) => {
    const x = 50 + (i % 6) * 44, y = 50 + Math.floor(i / 6) * 40;
    return i % 2 ? R(x - 10, y - 10, 20, 20, c.dim, 3) : Circ(x, y, 10, c.accent);
  }).join('') + T(160, 140, 'same look = same kind of thing', c.fg, 12),
  region: (c) => R(26, 26, 120, 76, 'none', 14, `stroke="${c.accent}" stroke-width="2"`) +
    [0, 1, 2, 3].map((i) => Circ(52 + (i % 2) * 70, 50 + Math.floor(i / 2) * 30, 8, c.accent)).join('') +
    [0, 1, 2, 3].map((i) => Circ(200 + (i % 2) * 70, 50 + Math.floor(i / 2) * 30, 8, c.dim)).join('') +
    T(160, 140, 'a shared border makes a group', c.fg, 12),
  serial: (c) => `<path d="M30 30 L30 120 L300 120" fill="none" stroke="${c.dim}"/>` +
    `<path d="M40 40 C90 110 230 110 290 34" fill="none" stroke="${c.accent}" stroke-width="3"/>` +
    T(46, 28, 'first', c.ok, 11, 'start') + T(290, 26, 'last', c.ok, 11, 'end') + T(165, 106, 'middle forgotten', c.bad, 11) +
    T(165, 145, 'position in the list →', c.dim, 11),
  restorff: (c) => [0, 1, 2, 3, 4, 5].map((i) => (i === 3 ? Circ(45 + i * 46, 70, 16, c.accent) : Circ(45 + i * 46, 70, 12, c.dim))).join('') +
    T(160, 130, 'the one that differs is remembered', c.fg, 12),
  peakend: (c) => `<path d="M30 120 L300 120" stroke="${c.dim}"/>` +
    `<path d="M30 90 L80 96 L120 40 L160 92 L220 100 L290 52" fill="none" stroke="${c.accent}" stroke-width="3"/>` +
    Circ(120, 40, 6, c.ok) + T(120, 28, 'peak', c.ok, 11) + Circ(290, 52, 6, c.ok) + T(290, 40, 'end', c.ok, 11, 'end') +
    T(165, 145, 'we judge by the peak and the end', c.fg, 11),
  doherty: (c) => R(30, 60, 270, 22, c.dim, 4, 'opacity=".35"') + R(30, 60, 108, 22, c.ok, 4) +
    T(30, 100, '0 s', c.dim, 11, 'start') + T(138, 100, '0.4 s', c.ok, 12, 'middle', 600) + T(300, 100, '1 s', c.dim, 11, 'end') +
    T(84, 50, 'feels instant', c.ok, 11) + T(220, 50, 'users wait, attention drifts', c.bad, 11) +
    T(160, 140, 'answer in under 400 ms (or show progress)', c.fg, 11),
};

export const FIGURE_IDS = Object.keys(FIGURES);

export function figureHtml(id: string, p: Palette) {
  const c: C = { fg: p.text, dim: p.secondary, accent: p.accent, ok: p.success, bad: p.danger, bg: p.bg };
  const draw = FIGURES[id];
  if (!draw) return null;
  return `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1">
<style>html,body{margin:0;background:${p.bg};overflow:hidden}svg{display:block;width:100%;height:100%;font-family:-apple-system,Roboto,sans-serif}</style></head><body>
<svg viewBox="0 0 320 160" role="img"><defs><marker id="a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="${c.fg}"/></marker></defs>${draw(c)}</svg></body></html>`;
}

/** An illustration under a reading card; unknown ids (imported courses) draw nothing. */
export function Figure({ id }: { id: string }) {
  const p = usePalette();
  const html = figureHtml(id, p);
  if (!html) return null;
  return (
    <View style={{ height: 180, borderRadius: 16, overflow: 'hidden' }} accessibilityRole="image" accessibilityLabel={`Illustration: ${id}`}>
      <HtmlView html={html} onMessage={() => {}} />
    </View>
  );
}
