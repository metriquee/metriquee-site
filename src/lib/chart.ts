/**
 * SVG path generator — ported 1:1 from DashboardMock.dc.html `ga()`.
 * Builds a polyline `line` (and an optional closed `area`) for a series of values
 * mapped into a w×h viewBox with `pad` inset. `close` appends the baseline for fills.
 */
export function ga(
  values: number[],
  w: number,
  h: number,
  pad: number,
  close: boolean,
): { line: string; area: string } {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const rng = max - min || 1;
  const n = values.length;
  const x = (i: number) => pad + (w - 2 * pad) * (i / (n - 1));
  const y = (v: number) => h - pad - (h - 2 * pad) * ((v - min) / rng);
  const line = values.map((v, i) => (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1)).join(' ');
  const area = close
    ? line +
      ' L' +
      x(n - 1).toFixed(1) +
      ' ' +
      (h - pad).toFixed(1) +
      ' L' +
      x(0).toFixed(1) +
      ' ' +
      (h - pad).toFixed(1) +
      ' Z'
    : '';
  return { line, area };
}
