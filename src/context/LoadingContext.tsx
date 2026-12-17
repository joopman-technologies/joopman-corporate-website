import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { LoadingOverlay } from '../components/LoadingOverlay';

const DELAY_BEFORE_SHOW_MS = 300;
const MIN_VISIBLE_MS = 400;

const FORM_ENDPOINTS = [
  '/api/contact',
  '/api/newsletter',
  '/api/careers',
  '/api/submit-order',
];

function isHandledFormRequest(input: RequestInfo | URL, init?: RequestInit): boolean {
  const urlString =
    typeof input === 'string'
      ? input
      : input instanceof URL
      ? input.href
      : input.url;
  const method = (init?.method || (input instanceof Request ? input.method : 'GET')).toUpperCase();
  if (method !== 'POST') return false;
  return FORM_ENDPOINTS.some((endpoint) => urlString.includes(endpoint));
}

interface LoadingContextValue {
  beginLoading: () => void;
  endLoading: () => void;
  isOverlayVisible: boolean;
}

const LoadingContext = createContext<LoadingContextValue | null>(null);

export function LoadingProvider({ children }: { children: React.ReactNode }) {
  const [isOverlayVisible, setIsOverlayVisible] = useState(false);

  const activeOpsRef = useRef(0);
  const showTimerRef = useRef<number | null>(null);
  const hideTimerRef = useRef<number | null>(null);
  const shownAtRef = useRef<number | null>(null);

  const clearShowTimer = useCallback(() => {
    if (showTimerRef.current !== null) {
      window.clearTimeout(showTimerRef.current);
      showTimerRef.current = null;
    }
  }, []);

  const clearHideTimer = useCallback(() => {
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  }, []);

  const beginLoading = useCallback(() => {
    activeOpsRef.current += 1;
    clearHideTimer();

    if (shownAtRef.current !== null || showTimerRef.current !== null) {
      return;
    }

    showTimerRef.current = window.setTimeout(() => {
      showTimerRef.current = null;
      if (activeOpsRef.current > 0 && !document.getElementById('joopman-boot-loader')) {
        shownAtRef.current = Date.now();
        setIsOverlayVisible(true);
      }
    }, DELAY_BEFORE_SHOW_MS);
  }, [clearHideTimer]);

  const endLoading = useCallback(() => {
    activeOpsRef.current = Math.max(0, activeOpsRef.current - 1);
    if (activeOpsRef.current > 0) {
      return;
    }

    clearShowTimer();

    if (shownAtRef.current === null) {
      return;
    }

    const elapsed = Date.now() - shownAtRef.current;
    const remaining = Math.max(0, MIN_VISIBLE_MS - elapsed);

    clearHideTimer();
    hideTimerRef.current = window.setTimeout(() => {
      hideTimerRef.current = null;
      if (activeOpsRef.current === 0) {
        shownAtRef.current = null;
        setIsOverlayVisible(false);
      }
    }, remaining);
  }, [clearHideTimer, clearShowTimer]);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.fetch !== 'function') {
      return;
    }

    const originalFetch = window.fetch.bind(window);
    const originalDescriptor = Object.getOwnPropertyDescriptor(window, 'fetch');
    let didPatchFetch = false;

    const wrappedFetch: typeof window.fetch = async (
      input: RequestInfo | URL,
      init?: RequestInit
    ) => {
      if (isHandledFormRequest(input, init)) {
        return originalFetch(input, init);
      }

      beginLoading();
      try {
        return await originalFetch(input, init);
      } finally {
        endLoading();
      }
    };

    try {
      if (!originalDescriptor || originalDescriptor.configurable || originalDescriptor.writable) {
        Object.defineProperty(window, 'fetch', {
          value: wrappedFetch,
          configurable: true,
          writable: true,
        });
        didPatchFetch = true;
      }
    } catch {
      didPatchFetch = false;
    }

    return () => {
      if (didPatchFetch) {
        try {
          if (originalDescriptor) {
            Object.defineProperty(window, 'fetch', originalDescriptor);
          } else {
            delete (window as unknown as Record<string, unknown>).fetch;
          }
        } catch {
          // Ignore restore errors on non-writable environments
        }
      }
      clearShowTimer();
      clearHideTimer();
    };
  }, [beginLoading, clearHideTimer, clearShowTimer, endLoading]);

  const value = useMemo(
    () => ({
      beginLoading,
      endLoading,
      isOverlayVisible,
    }),
    [beginLoading, endLoading, isOverlayVisible]
  );

  return (
    <LoadingContext.Provider value={value}>
      {children}
      <LoadingOverlay visible={isOverlayVisible} label="Loading page" />
    </LoadingContext.Provider>
  );
}

export function useLoading(): LoadingContextValue {
  const ctx = useContext(LoadingContext);
  if (!ctx) {
    throw new Error('useLoading must be used within LoadingProvider');
  }
  return ctx;
}

export function SuspenseLoadingSignal() {
  const { beginLoading, endLoading } = useLoading();

  useLayoutEffect(() => {
    beginLoading();
    return () => {
      endLoading();
    };
  }, [beginLoading, endLoading]);

  return (
    <span className="sr-only" role="status" aria-live="polite">
      Loading
    </span>
  );
}
