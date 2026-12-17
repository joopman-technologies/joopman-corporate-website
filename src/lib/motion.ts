import { useEffect, useState } from 'react';

export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;
export const MOTION_EASE_CSS = 'cubic-bezier(0.22, 1, 0.36, 1)';

export const MOTION_DURATION = {
  route: 0.35,
  text: 0.65,
  card: 0.68,
  reveal: 0.72,
  image: 0.9,
} as const;

export const STAGGER_DELAY = 0.08;

export const REVEAL_VIEWPORT = {
  once: true,
  amount: 'some',
  margin: '0px 0px -32px 0px',
} as const;

export const LENIS_OPTIONS = {
  duration: 1.1,
  easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  touchMultiplier: 1,
} as const;

export function getPrefersReducedMotionSync(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function getIsDesktopPointerSync(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return (
    window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !getPrefersReducedMotionSync()
  );
}

export function usePrefersReducedMotion(): boolean {
  const [prefersReduced, setPrefersReduced] = useState<boolean>(getPrefersReducedMotionSync);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    setPrefersReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return prefersReduced;
}

export function useDesktopMotionEnabled(): boolean {
  const [enabled, setEnabled] = useState<boolean>(getIsDesktopPointerSync);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const pointerMq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () => {
      setEnabled(pointerMq.matches && !reducedMq.matches);
    };

    update();
    pointerMq.addEventListener('change', update);
    reducedMq.addEventListener('change', update);
    return () => {
      pointerMq.removeEventListener('change', update);
      reducedMq.removeEventListener('change', update);
    };
  }, []);

  return enabled;
}
