import { useCallbackRef } from './useCallbackRef';
import { useState } from 'react';

/**
 * Observes an element's own content width via ResizeObserver.
 * Returns [refCallback, width]. Used by ScreenFrame to scale the 1120px-wide
 * DashboardMock down to whatever width the frame renders at.
 */
export function useResizeWidth(): [(el: HTMLElement | null) => void, number] {
  const [width, setWidth] = useState(0);

  const ref = useCallbackRef((el: HTMLElement | null) => {
    if (!el) return () => {};
    const measure = () => {
      const w = el.clientWidth;
      if (w) setWidth((prev) => (Math.abs(w - prev) > 0.5 ? w : prev));
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    measure();
    return () => ro.disconnect();
  });

  return [ref, width];
}
