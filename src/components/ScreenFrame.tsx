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
    // Photographic product surface: hairline chrome, no shadow. Meta treats
    // elevation as a commerce-flow signal, never a marketing flourish.
    <div
      ref={ref}
      style={{
        width: '100%',
        maxWidth: w,
        border: '1px solid var(--mq-hairline-soft)',
        borderRadius: 'var(--r-xxl)',
        overflow: 'hidden',
        background: 'var(--mq-surface)',
      }}
    >
      <div style={{ height: 40, flex: 'none', display: 'flex', alignItems: 'center', gap: 12, padding: '0 14px', background: 'var(--mq-surface-soft)', borderBottom: '1px solid var(--mq-hairline-soft)' }}>
        <div style={{ display: 'flex', gap: 6 }}>
          <div style={{ width: 9, height: 9, borderRadius: '50%', background: 'var(--mq-hairline)' }} />
          <div style={{ width: 9, height: 9, borderRadius: '50%', background: 'var(--mq-hairline)' }} />
          <div style={{ width: 9, height: 9, borderRadius: '50%', background: 'var(--mq-hairline)' }} />
        </div>
        {/* search-pill treatment for the address bar */}
        <div style={{ flex: 1, maxWidth: 340, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 7, background: 'var(--mq-canvas)', border: '1px solid var(--mq-hairline)', borderRadius: 'var(--r-full)', padding: '4px 12px' }}>
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--mq-stone)', flex: 'none' }}>
            <rect x="4" y="10" width="16" height="10" rx="2" />
            <path d="M8 10V7a4 4 0 018 0v3" />
          </svg>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--mq-steel)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{resolvedUrl}</span>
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
