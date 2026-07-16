import { useResizeWidth } from '../lib/useResizeWidth';
import DashboardMock from './DashboardMock';
import type { ScreenKey } from '../lib/icons';

interface ScreenFrameProps {
  screen: ScreenKey | string;
  w?: number;
  url?: string;
}

/**
 * Browser-chrome frame that scales the fixed 1120×680 DashboardMock to fit its
 * rendered width. Port of ScreenFrame.dc.html.
 */
export default function ScreenFrame({ screen, w = 620, url }: ScreenFrameProps) {
  const [ref, measured] = useResizeWidth();
  const width = measured ? Math.min(measured, w) : w;
  const scale = width / 1120;
  const screenH = Math.round(680 * scale);
  const resolvedUrl = url || 'app.metriquee.io/' + screen;

  return (
    <div
      ref={ref}
      style={{
        width: '100%',
        maxWidth: w,
        border: '1px solid rgba(178,182,189,.14)',
        borderRadius: 12,
        overflow: 'hidden',
        background: '#15181e',
        boxShadow: '0 24px 70px -34px rgba(0,0,0,.9)',
      }}
    >
      <div style={{ height: 34, flex: 'none', display: 'flex', alignItems: 'center', gap: 12, padding: '0 13px', background: '#0b0f14', borderBottom: '1px solid #212c39' }}>
        <div style={{ display: 'flex', gap: 6 }}>
          <div style={{ width: 9, height: 9, borderRadius: '50%', background: '#2c3848' }} />
          <div style={{ width: 9, height: 9, borderRadius: '50%', background: '#2c3848' }} />
          <div style={{ width: 9, height: 9, borderRadius: '50%', background: '#2c3848' }} />
        </div>
        <div style={{ flex: 1, maxWidth: 340, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 7, background: '#10151c', border: '1px solid #212c39', borderRadius: 6, padding: '3px 10px' }}>
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#5f6b7a" strokeWidth="2">
            <rect x="4" y="10" width="16" height="10" rx="2" />
            <path d="M8 10V7a4 4 0 018 0v3" />
          </svg>
          <span style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 10.5, color: '#8b97a8', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{resolvedUrl}</span>
        </div>
      </div>
      <div style={{ position: 'relative', height: screenH, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, width: 1120, height: 680, transform: `scale(${scale})`, transformOrigin: 'top left' }}>
          <DashboardMock screen={screen} />
        </div>
      </div>
    </div>
  );
}
