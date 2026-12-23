// Radar ("star") chart drawn as SVG in the HTML view: no chart library needed.
import { View } from 'react-native';
import { HtmlView } from './HtmlView';
import type { Palette } from '../lib/theme';

export type RadarSeries = { label: string; color: string; values: number[] };

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const short = (s: string) => (s.length > 16 ? s.slice(0, 15) + '…' : s);

export function radarSvg(axes: string[], series: RadarSeries[], p: Palette) {
  const size = 360, c = size / 2, r = 112;
  const at = (i: number, v: number) => {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / axes.length;
    return [c + Math.cos(a) * r * v, c + Math.sin(a) * r * v];
  };
  const poly = (vals: number[]) => vals.map((v, i) => at(i, Math.max(0, Math.min(1, v))).map((x) => x.toFixed(1)).join(',')).join(' ');
  const rings = [0.25, 0.5, 0.75, 1].map((k) =>
    `<polygon points="${poly(axes.map(() => k))}" fill="none" stroke="${p.tertiary}" stroke-opacity=".35"/>`).join('');
  const spokes = axes.map((_, i) => {
    const [x, y] = at(i, 1);
    return `<line x1="${c}" y1="${c}" x2="${x}" y2="${y}" stroke="${p.tertiary}" stroke-opacity=".35"/>`;
  }).join('');
  const labels = axes.map((name, i) => {
    const [x, y] = at(i, 1.12);
    const anchor = Math.abs(x - c) < 8 ? 'middle' : x > c ? 'start' : 'end';
    return `<text x="${x}" y="${y}" text-anchor="${anchor}" dominant-baseline="middle">${esc(short(name))}</text>`;
  }).join('');
  const shapes = series.map((s) =>
    `<polygon points="${poly(s.values)}" fill="${s.color}" fill-opacity=".18" stroke="${s.color}" stroke-width="2" stroke-linejoin="round"/>`).join('');
  return `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1">
<style>html,body{margin:0;background:${p.bg};overflow:hidden}svg{display:block;width:100%;height:100%}
text{font:11px -apple-system,Roboto,sans-serif;fill:${p.secondary}}</style></head><body>
<svg viewBox="-40 0 ${size + 80} ${size}" role="img">${rings}${spokes}${shapes}${labels}</svg></body></html>`;
}

export function Radar({ axes, series, palette, height = 320 }: { axes: string[]; series: RadarSeries[]; palette: Palette; height?: number }) {
  return (
    <View style={{ height }} accessible accessibilityLabel={series.map((s) =>
      `${s.label}: ${axes.map((a, i) => `${a} ${Math.round(s.values[i] * 100)}%`).join(', ')}`).join('. ')}>
      <HtmlView html={radarSvg(axes, series, palette)} onMessage={() => {}} />
    </View>
  );
}
