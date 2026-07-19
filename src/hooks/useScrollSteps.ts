import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Drives a scroll-pinned section. Attach `ref` to a tall wrapper
 * (height ≈ steps * 100vh) containing a `position: sticky` child;
 * as the wrapper scrolls through the viewport, `active` walks 0..steps-1.
 */
export function useScrollSteps(steps: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const total = el.offsetHeight - window.innerHeight;
      if (total <= 0) return;
      const p = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / total));
      setActive(Math.min(steps - 1, Math.floor(p * steps)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [steps]);

  /** Scrolls the page so the pinned section shows step `i` (wraps around). */
  const scrollToStep = useCallback(
    (i: number) => {
      const el = ref.current;
      if (!el) return;
      const n = ((i % steps) + steps) % steps;
      const total = el.offsetHeight - window.innerHeight;
      const top = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top + ((n + 0.5) / steps) * total, behavior: 'smooth' });
    },
    [steps],
  );

  return { ref, active, scrollToStep };
}
