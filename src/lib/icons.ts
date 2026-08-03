/**
 * SVG path `d` strings — ported from Metriquee Site.dc.html (ICON) and DashboardMock.
 * Rendered as <path d={ICON.x} /> inside 24×24 viewBox strokes.
 */
export const ICON = {
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z',
  list: 'M4 6h16M4 12h16M4 18h10',
  route: 'M4 7h16M4 12h11M4 17h14',
  alert: 'M12 3l9 16H3zM12 10v4M12 17h.01',
  cpu: 'M9 9h6v6H9zM4 6h16v12H4M9 4v2M15 4v2M9 18v2M15 18v2',
  pulse: 'M3 12h4l2-6 4 12 2-6h6',
  key: 'M15 7a4 4 0 11-4 4H6l-2 2 2 2M16 11l2 2',
  gear: 'M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v3M12 19v3M2 12h3M19 12h3',
  shield: 'M12 2l8 4v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6z',
  lock: 'M5 11h14v10H5zM8 11V7a4 4 0 018 0v4',
  server: 'M4 4h16v6H4zM4 14h16v6H4M8 7h.01M8 17h.01',
  db: 'M12 3c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3zM4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6',
  code: 'M8 6l-6 6 6 6M16 6l6 6-6 6',
  eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7zM12 9a3 3 0 100 6 3 3 0 000-6z',
  clock: 'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2',
  no: 'M12 3a9 9 0 100 18 9 9 0 000-18zM5.6 5.6l12.8 12.8',
  users: 'M16 20v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 10a4 4 0 100-8 4 4 0 000 8M22 20v-2a4 4 0 00-3-3.9M16 2.1a4 4 0 010 7.8',
} as const;

export type IconKey = keyof typeof ICON;

/**
 * Per-surface product accents. These resolve against the --ac-* tokens in
 * styles/tokens.css, which draw entirely from the published Meta palette so
 * the six surfaces read as one family rather than six competing hues — and
 * so they re-tint correctly in dark mode.
 *
 * Consumed as CSS values only (inline `style`, or a custom property), never
 * as an SVG presentation attribute: those are not var()-substituted.
 */
export const AC = {
  overview: 'var(--ac-overview)',
  requests: 'var(--ac-requests)',
  endpoints: 'var(--ac-endpoints)',
  exceptions: 'var(--ac-exceptions)',
  runtime: 'var(--ac-runtime)',
  health: 'var(--ac-health)',
} as const;

export type ScreenKey = keyof typeof AC;
