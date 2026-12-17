import React, { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import Lenis from 'lenis';
import { motion } from 'motion/react';
import { Header } from './Header';
import { Footer } from './Footer';
import { SearchOverlay } from './SearchOverlay';
import {
  LENIS_OPTIONS,
  MOTION_DURATION,
  MOTION_EASE,
  useDesktopMotionEnabled,
  usePrefersReducedMotion,
} from '../lib/motion';

const SCROLL_STORAGE_KEY = 'joopman-scroll-positions';
const SEARCH_OPEN_STORAGE_KEY = 'joopman-search-open';

interface ScrollStore {
  byKey: Record<string, number>;
  byRoute: Record<string, number>;
}

const memoryScrollStore: ScrollStore = { byKey: {}, byRoute: {} };

function readScrollStore(): ScrollStore {
  try {
    const raw = window.sessionStorage.getItem(SCROLL_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        return {
          byKey: parsed.byKey && typeof parsed.byKey === 'object' ? parsed.byKey : {},
          byRoute: parsed.byRoute && typeof parsed.byRoute === 'object' ? parsed.byRoute : {},
        };
      }
    }
  } catch {
    // Ignore storage access errors
  }
  return memoryScrollStore;
}

function writeScrollPosition(historyKey: string, routeKey: string, y: number) {
  memoryScrollStore.byKey[historyKey] = y;
  memoryScrollStore.byRoute[routeKey] = y;
  try {
    const store = readScrollStore();
    store.byKey[historyKey] = y;
    store.byRoute[routeKey] = y;

    const keys = Object.keys(store.byKey);
    if (keys.length > 40) {
      keys.slice(0, keys.length - 40).forEach((k) => delete store.byKey[k]);
    }
    const routes = Object.keys(store.byRoute);
    if (routes.length > 40) {
      routes.slice(0, routes.length - 40).forEach((r) => delete store.byRoute[r]);
    }

    window.sessionStorage.setItem(SCROLL_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage write errors
  }
}

function getSavedScrollPosition(historyKey: string, routeKey: string, isReload: boolean): number | null {
  try {
    const store = readScrollStore();
    if (!isReload && typeof store.byKey[historyKey] === 'number') {
      return store.byKey[historyKey];
    }
    if (isReload && typeof store.byRoute[routeKey] === 'number') {
      return store.byRoute[routeKey];
    }
    if (typeof store.byKey[historyKey] === 'number') {
      return store.byKey[historyKey];
    }
  } catch {
    // Ignore storage read errors
  }
  if (!isReload && typeof memoryScrollStore.byKey[historyKey] === 'number') {
    return memoryScrollStore.byKey[historyKey];
  }
  return null;
}

function getInitialSearchOpen(): boolean {
  try {
    return window.sessionStorage.getItem(SEARCH_OPEN_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

function getScrollMarginTop(el: HTMLElement): number {
  try {
    const value = parseFloat(window.getComputedStyle(el).scrollMarginTop);
    return Number.isFinite(value) ? value : 0;
  } catch {
    return 0;
  }
}

export function Layout({ children }: { children: React.ReactNode }) {
  const [searchOpen, setSearchOpen] = useState<boolean>(getInitialSearchOpen);
  const location = useLocation();
  const navigationType = useNavigationType();
  const desktopMotionEnabled = useDesktopMotionEnabled();
  const prefersReduced = usePrefersReducedMotion();

  const lenisRef = useRef<Lenis | null>(null);
  const isFirstRenderRef = useRef(true);
  const lastPathnameRef = useRef(location.pathname);
  const shouldAnimateRoute =
    !prefersReduced && lastPathnameRef.current !== location.pathname;

  useEffect(() => {
    lastPathnameRef.current = location.pathname;
  }, [location.pathname]);

  const currentLocationRef = useRef({
    key: location.key || 'default',
    route: `${location.pathname}${location.search}`,
  });

  useEffect(() => {
    currentLocationRef.current = {
      key: location.key || 'default',
      route: `${location.pathname}${location.search}`,
    };
  }, [location.key, location.pathname, location.search]);

  useEffect(() => {
    try {
      if (searchOpen) {
        window.sessionStorage.setItem(SEARCH_OPEN_STORAGE_KEY, 'true');
      } else {
        window.sessionStorage.removeItem(SEARCH_OPEN_STORAGE_KEY);
      }
    } catch {
      // Ignore storage write errors
    }
  }, [searchOpen]);

  // Desktop-only Lenis smooth scrolling; automatically pauses when modals/drawers lock body scroll
  useEffect(() => {
    if (!desktopMotionEnabled) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: LENIS_OPTIONS.duration,
      easing: LENIS_OPTIONS.easing,
      smoothWheel: LENIS_OPTIONS.smoothWheel,
      touchMultiplier: LENIS_OPTIONS.touchMultiplier,
    });
    lenisRef.current = lenis;

    const syncLockState = () => {
      if (document.body.style.overflow === 'hidden') {
        lenis.stop();
      } else {
        lenis.start();
      }
    };
    syncLockState();

    const bodyObserver = new MutationObserver(syncLockState);
    bodyObserver.observe(document.body, {
      attributes: true,
      attributeFilter: ['style'],
    });

    // Smooth-scroll native in-page hash links (e.g. href="#service-areas")
    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      const id = decodeURIComponent(hash.slice(1));
      const dest = document.getElementById(id);
      if (!dest) return;
      event.preventDefault();
      const offset = -getScrollMarginTop(dest);
      lenis.scrollTo(dest, { offset, duration: LENIS_OPTIONS.duration });
      try {
        window.history.replaceState(null, '', hash);
      } catch {
        // Ignore history update failures
      }
    };
    document.addEventListener('click', handleAnchorClick);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('click', handleAnchorClick);
      bodyObserver.disconnect();
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [desktopMotionEnabled]);

  // Continuously save scroll position for back/forward and refresh restoration
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    let rafId: number | null = null;
    const persistCurrentScroll = () => {
      const { key, route } = currentLocationRef.current;
      const y = lenisRef.current ? lenisRef.current.scroll : window.scrollY;
      writeScrollPosition(key, route, y);
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        persistCurrentScroll();
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('pagehide', persistCurrentScroll);
    window.addEventListener('beforeunload', persistCurrentScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('pagehide', persistCurrentScroll);
      window.removeEventListener('beforeunload', persistCurrentScroll);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
    };
  }, []);

  useEffect(() => {
    const isInitialMount = isFirstRenderRef.current;
    isFirstRenderRef.current = false;

    const historyKey = location.key || 'default';
    const routeKey = `${location.pathname}${location.search}`;

    const setInstantScroll = (y: number) => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(y, { immediate: true, force: true });
      }
      window.scrollTo({ top: y, left: 0, behavior: 'instant' as ScrollBehavior });
    };

    // 1. Handle #hash anchor targets cleanly on both direct load and in-page navigation
    if (location.hash) {
      const targetId = decodeURIComponent(location.hash.slice(1));
      let attempts = 0;
      let timerId: number | null = null;
      let cancelled = false;

      const tryScrollToHash = () => {
        if (cancelled) return;
        const el = document.getElementById(targetId);
        if (el) {
          if (lenisRef.current) {
            const offset = -getScrollMarginTop(el);
            lenisRef.current.scrollTo(el, {
              offset,
              immediate: isInitialMount || prefersReduced,
              duration: LENIS_OPTIONS.duration,
              force: true,
            });
          } else {
            el.scrollIntoView({
              behavior: isInitialMount || prefersReduced ? 'auto' : 'smooth',
              block: 'start',
            });
          }
          return;
        }
        attempts += 1;
        if (attempts < 12) {
          timerId = window.setTimeout(() => {
            requestAnimationFrame(tryScrollToHash);
          }, 40);
        }
      };

      const frameId = requestAnimationFrame(tryScrollToHash);
      return () => {
        cancelled = true;
        cancelAnimationFrame(frameId);
        if (timerId !== null) {
          window.clearTimeout(timerId);
        }
      };
    }

    // 2. Restore scroll position on Refresh (reload) or Browser Back/Forward (POP)
    const navEntry = performance.getEntriesByType?.('navigation')?.[0] as
      | PerformanceNavigationTiming
      | undefined;
    const isReload = isInitialMount && navEntry?.type === 'reload';
    const isHistoryBackForward =
      navigationType === 'POP' && (!isInitialMount || navEntry?.type === 'back_forward');

    if (isReload || isHistoryBackForward) {
      const savedY = getSavedScrollPosition(historyKey, routeKey, isReload);
      if (savedY !== null && savedY > 0) {
        let settled = false;
        const applyRestore = () => {
          if (settled) return;
          setInstantScroll(savedY);
        };

        const frameId = requestAnimationFrame(applyRestore);
        const timerId = window.setTimeout(applyRestore, 60);
        const stopRestore = () => {
          settled = true;
        };
        window.addEventListener('wheel', stopRestore, { once: true, passive: true });
        window.addEventListener('touchstart', stopRestore, { once: true, passive: true });

        return () => {
          settled = true;
          cancelAnimationFrame(frameId);
          window.clearTimeout(timerId);
          window.removeEventListener('wheel', stopRestore);
          window.removeEventListener('touchstart', stopRestore);
        };
      }
      return;
    }

    // 3. New page navigation scrolls to top immediately
    if (!isInitialMount) {
      setInstantScroll(0);
    }
  }, [location.pathname, location.hash, navigationType, prefersReduced]);

  const isHome = location.pathname === '/';

  return (
    <div className="flex min-h-screen flex-col bg-[var(--jm-page-bg)] text-[var(--jm-text-body)]">
      <Header onOpenSearch={() => setSearchOpen(true)} />
      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <main id="main-content" className={`flex-1 ${isHome ? 'pt-0' : 'pt-[70px] lg:pt-[84px]'}`}>
        <motion.div
          key={location.pathname}
          initial={shouldAnimateRoute ? { opacity: 0, y: 12 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: prefersReduced ? 0 : MOTION_DURATION.route,
            ease: MOTION_EASE,
          }}
        >
          {children}
        </motion.div>
      </main>
      <Footer />
    </div>
  );
}
