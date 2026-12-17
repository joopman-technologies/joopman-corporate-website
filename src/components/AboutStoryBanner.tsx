import { useEffect, useState } from 'react';
import { ArchitecturalVisual } from './ArchitecturalVisual';

interface StorySlide {
  id: string;
  src: string;
  srcSet?: string;
  alt: string;
  caption: string;
  objectPositionClass?: string;
}

const SLIDE_INTERVAL_MS = 6000;

function unsplashBannerUrl(id: string, width: 960 | 1920): string {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`;
}

function unsplashBannerSrcSet(id: string): string {
  return `${unsplashBannerUrl(id, 960)} 960w, ${unsplashBannerUrl(id, 1920)} 1920w`;
}

const ABOUT_STORY_SLIDES: StorySlide[] = [
  {
    id: 'united-states',
    src: unsplashBannerUrl('1535498730771-e735b998cd64', 1920),
    srcSet: unsplashBannerSrcSet('1535498730771-e735b998cd64'),
    alt: 'Miami waterfront skyline at dusk',
    caption: 'United States',
  },
  {
    id: 'nigeria',
    src: unsplashBannerUrl('1765475467677-579353b25ce0', 1920),
    srcSet: unsplashBannerSrcSet('1765475467677-579353b25ce0'),
    alt: 'Aerial view of the Lagos lagoon with a bridge to Victoria Island and its high-rise skyline',
    caption: 'Nigeria',
    objectPositionClass: 'object-[center_15%]',
  },
  {
    id: 'south-africa',
    src: unsplashBannerUrl('1577948000111-9c970dfe3743', 1920),
    srcSet: unsplashBannerSrcSet('1577948000111-9c970dfe3743'),
    alt: 'Johannesburg city skyline',
    caption: 'South Africa',
  },
];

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

export function AboutStoryBanner() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [previousIndex, setPreviousIndex] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [failedIndices, setFailedIndices] = useState<Record<number, boolean>>({});

  const slideCount = ABOUT_STORY_SLIDES.length;
  const allFailed = ABOUT_STORY_SLIDES.every((_, idx) => Boolean(failedIndices[idx]));

  useEffect(() => {
    if (prefersReducedMotion || isPaused || allFailed) return;

    const intervalId = setInterval(() => {
      setActiveIndex((prev) => {
        setPreviousIndex(prev);
        return (prev + 1) % slideCount;
      });
    }, SLIDE_INTERVAL_MS);

    return () => clearInterval(intervalId);
  }, [prefersReducedMotion, isPaused, slideCount, allFailed]);

  const displayedIndex = prefersReducedMotion ? 0 : activeIndex;

  if (allFailed) {
    return (
      <ArchitecturalVisual
        visualKey="project_institutional_civic"
        alt="Monumental contemporary concrete architecture and civic plaza"
        aspectClassName="aspect-[16/9] sm:aspect-[21/9] max-h-[540px] w-full"
        disableSlideshow
      />
    );
  }

  const slidesToRender = prefersReducedMotion
    ? ABOUT_STORY_SLIDES.slice(0, 1)
    : ABOUT_STORY_SLIDES;

  const handleImageError = (idx: number) => {
    setFailedIndices((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }));
  };

  return (
    <div
      className="relative aspect-[16/9] sm:aspect-[21/9] max-h-[540px] w-full overflow-hidden bg-[#141416] select-none"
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
            className={`absolute inset-0 h-full w-full transition-opacity duration-[1200ms] ease-in-out ${
              isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            {isFailed ? (
              <ArchitecturalVisual
                visualKey="project_institutional_civic"
                alt="Monumental contemporary concrete architecture and civic plaza"
                aspectClassName="h-full w-full"
                disableSlideshow
              />
            ) : (
              <img
                src={slide.src}
                srcSet={slide.srcSet}
                sizes="100vw"
                alt={slide.alt}
                loading={idx === 0 ? 'eager' : 'lazy'}
                decoding="async"
                onError={() => handleImageError(idx)}
                className={`h-full w-full object-cover ${
                  slide.objectPositionClass || 'object-center'
                } ${
                  !prefersReducedMotion && isActive
                    ? 'joopman-ken-burns-banner'
                    : isOutgoing
                      ? 'scale-[1.06]'
                      : 'scale-100'
                } ${isPaused ? 'joopman-ken-burns-paused' : ''}`}
              />
            )}

            {/* Subtle dark gradient and lower-left caption bound to this slide layer */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/70 via-black/30 to-transparent sm:h-32"
              aria-hidden="true"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0">
              <div className="mx-auto max-w-[1380px] px-6 pb-4 sm:pb-6 lg:px-12">
                <p className="pr-24 text-xs font-medium tracking-[0.08em] text-white/95 drop-shadow-xs sm:text-sm">
                  {slide.caption}
                </p>
              </div>
            </div>
          </div>
        );
      })}

      {/* Independent lower-right dot indicators */}
      {!prefersReducedMotion && slideCount > 1 && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30">
          <div className="mx-auto flex max-w-[1380px] items-end justify-end px-6 pb-4 sm:pb-6 lg:px-12">
            <div
              className="pointer-events-auto flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1.5 backdrop-blur-xs"
              role="group"
              aria-label="Company story banner slides"
            >
              {ABOUT_STORY_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => {
                    if (idx !== activeIndex) {
                      setPreviousIndex(activeIndex);
                      setActiveIndex(idx);
                    }
                  }}
                  aria-label={`Show slide ${idx + 1}: ${slide.caption}`}
                  aria-pressed={idx === displayedIndex}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === displayedIndex
                      ? 'w-5 bg-[#FFC400]'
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
