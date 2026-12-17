import React, { useEffect, useRef, useState } from 'react';
import {
  DivisionPhotoSlide,
  getUnsplashSrcSet,
  getUnsplashUrl,
} from '../data/businessDivisionPhotos';
import { ArchitecturalVisual } from './ArchitecturalVisual';

interface BusinessCardSlideshowProps {
  slides: DivisionPhotoSlide[];
  fallbackVisualKey: string;
  fallbackAlt: string;
  divisionTitle: string;
  cardIndex?: number;
  aspectClassName?: string;
  sizes?: string;
  className?: string;
  overlayContainerClassName?: string;
  imageWidths?: [number, number];
  imageQuality?: number;
}

const SLIDE_INTERVAL_MS = 5000;

function usePrefersReducedMotion(): boolean {
  const [prefersReduced, setPrefersReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReduced(event.matches);
    };
    setPrefersReduced(mq.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  return prefersReduced;
}

export function BusinessCardSlideshow({
  slides,
  fallbackVisualKey,
  fallbackAlt,
  divisionTitle,
  cardIndex = 0,
  aspectClassName = 'aspect-[16/10]',
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw',
  className = '',
  overlayContainerClassName = '',
  imageWidths = [700, 1400],
  imageQuality = 80,
}: BusinessCardSlideshowProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [previousIndex, setPreviousIndex] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [failedIndices, setFailedIndices] = useState<Record<number, boolean>>({});
  const hasCompletedFirstTickRef = useRef(false);

  const slideCount = slides.length;
  const allSlidesFailed =
    slideCount === 0 || slides.every((_, idx) => Boolean(failedIndices[idx]));

  // Staggered offset per card so cards don't transition simultaneously
  useEffect(() => {
    if (prefersReducedMotion || isPaused || slideCount <= 1 || allSlidesFailed) {
      return;
    }

    let intervalId: ReturnType<typeof setInterval> | null = null;
    const initialDelayMs = hasCompletedFirstTickRef.current
      ? SLIDE_INTERVAL_MS
      : 3200 + (cardIndex % 9) * 550;

    const advanceSlide = () => {
      setActiveIndex((prev) => {
        setPreviousIndex(prev);
        return (prev + 1) % slideCount;
      });
    };

    const timeoutId = setTimeout(() => {
      hasCompletedFirstTickRef.current = true;
      advanceSlide();
      intervalId = setInterval(advanceSlide, SLIDE_INTERVAL_MS);
    }, initialDelayMs);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [prefersReducedMotion, isPaused, slideCount, cardIndex, allSlidesFailed]);

  // If reduced motion is enabled, lock onto the first image only
  const displayedIndex = prefersReducedMotion ? 0 : activeIndex;

  if (allSlidesFailed) {
    return (
      <ArchitecturalVisual
        visualKey={fallbackVisualKey}
        alt={fallbackAlt}
        aspectClassName={aspectClassName}
        className={className}
        disableSlideshow
      />
    );
  }

  const handleImageError = (idx: number) => {
    setFailedIndices((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }));
  };

  const slidesToRender = prefersReducedMotion ? slides.slice(0, 1) : slides;

  return (
    <div
      className={`relative overflow-hidden bg-[#141416] select-none ${aspectClassName} ${className}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      {slidesToRender.map((slide, idx) => {
        const isActive = idx === displayedIndex;
        const isOutgoing = !prefersReducedMotion && idx === previousIndex && !isActive;
        const isFailed = Boolean(failedIndices[idx]);

        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 h-full w-full transition-opacity duration-1000 ease-in-out ${
              isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            {isFailed ? (
              <ArchitecturalVisual
                visualKey={fallbackVisualKey}
                alt={fallbackAlt}
                aspectClassName="h-full w-full"
                disableSlideshow
              />
            ) : (
              <img
                src={slide.src || getUnsplashUrl(slide.id, imageWidths[1], imageQuality)}
                srcSet={
                  slide.src ? slide.srcSet : getUnsplashSrcSet(slide.id, imageWidths, imageQuality)
                }
                sizes={sizes}
                alt={slide.alt}
                loading="lazy"
                decoding="async"
                onError={() => handleImageError(idx)}
                className={`h-full w-full object-cover ${
                  slide.objectPositionClass || 'object-center'
                } ${
                  !prefersReducedMotion && isActive
                    ? 'joopman-ken-burns'
                    : isOutgoing
                      ? 'scale-[1.07]'
                      : 'scale-100'
                } ${isPaused ? 'joopman-ken-burns-paused' : ''}`}
              />
            )}

            {slide.caption && (
              <>
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/65 via-black/25 to-transparent"
                  aria-hidden="true"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0">
                  <div
                    className={
                      overlayContainerClassName ||
                      'flex items-end justify-between gap-3 px-3.5 pb-3'
                    }
                  >
                    <p className="pr-20 text-xs font-medium tracking-[0.06em] text-white/95 drop-shadow-xs">
                      {slide.caption}
                    </p>
                  </div>
                </div>
              </>
            )}
          </div>
        );
      })}

      {/* Subtle bottom gradient for dot indicators when slides have no captions */}
      {!prefersReducedMotion && slideCount > 1 && !slides.some((s) => Boolean(s.caption)) && (
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-14 bg-gradient-to-t from-black/45 to-transparent"
          aria-hidden="true"
        />
      )}

      {/* Independent lower-right dot indicators */}
      {!prefersReducedMotion && slideCount > 1 && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30">
          <div
            className={
              overlayContainerClassName
                ? `${overlayContainerClassName} justify-end`
                : 'flex items-end justify-end px-3.5 pb-3'
            }
          >
            <div
              className="pointer-events-auto ml-auto flex items-center gap-1.5 rounded-full bg-black/55 px-2 py-1 backdrop-blur-xs"
              role="group"
              aria-label={`${divisionTitle} photo slideshow controls`}
            >
              {slides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    hasCompletedFirstTickRef.current = true;
                    if (idx !== activeIndex) {
                      setPreviousIndex(activeIndex);
                      setActiveIndex(idx);
                    }
                  }}
                  aria-label={`Show ${divisionTitle} photo ${idx + 1} of ${slideCount}`}
                  aria-pressed={idx === displayedIndex}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === displayedIndex
                      ? 'w-4 bg-[#FFC400]'
                      : 'w-1.5 bg-white/55 hover:bg-white/90'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
