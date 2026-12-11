import { useEffect, useRef } from 'react';

/** Moves focus to an element when it appears (e.g. a success message replacing a form). */
export function useFocusOnShow<T extends HTMLElement>(isShown: boolean) {
  const ref = useRef<T>(null);
  useEffect(() => {
    if (isShown) ref.current?.focus();
  }, [isShown]);
  return ref;
}
