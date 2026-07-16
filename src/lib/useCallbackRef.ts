import { useCallback, useRef } from 'react';

/**
 * A stable ref callback that supports a cleanup return value (React 18 compatible).
 * When the attached element changes (or unmounts), the previous cleanup runs first.
 */
export function useCallbackRef<T>(setup: (el: T | null) => void | (() => void)) {
  const cleanupRef = useRef<(() => void) | void>(undefined);
  const setupRef = useRef(setup);
  setupRef.current = setup;

  return useCallback((el: T | null) => {
    if (cleanupRef.current) {
      cleanupRef.current();
      cleanupRef.current = undefined;
    }
    if (el != null) {
      cleanupRef.current = setupRef.current(el);
    }
  }, []);
}
