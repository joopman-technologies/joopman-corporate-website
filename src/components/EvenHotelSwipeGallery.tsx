import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  Sparkles,
} from 'lucide-react';
import { ProjectGalleryItem } from '../types/cms';

interface EvenHotelSwipeGalleryProps {
  images: ProjectGalleryItem[];
  title?: string;
}

const EVEN_GALLERY_STORAGE_KEY = 'joopman-even-gallery-state';

export function EvenHotelSwipeGallery({
  images,
  title = 'EVEN Hotel Miami Airport',
}: EvenHotelSwipeGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState<number>(() => {
    try {
      const raw = window.sessionStorage.getItem(EVEN_GALLERY_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (typeof parsed?.index === 'number' && parsed.index >= 0 && parsed.index < images.length) {
          return parsed.index;
        }
      }
    } catch {
      // Ignore storage access errors
    }
    return 0;
  });
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(() => {
    try {
      const raw = window.sessionStorage.getItem(EVEN_GALLERY_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return Boolean(parsed?.lightboxOpen);
      }
    } catch {
      // Ignore storage access errors
    }
    return false;
  });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(
        EVEN_GALLERY_STORAGE_KEY,
        JSON.stringify({ index: currentIndex, lightboxOpen })
      );
    } catch {
      // Ignore storage write errors
    }
  }, [currentIndex, lightboxOpen]);

  const containerRef = useRef<HTMLDivElement>(null);
  const pointerStartRef = useRef<{ x: number; y: number; time: number } | null>(null);
  const hasDraggedFarRef = useRef(false);

  const total = images.length;
  const currentImage = images[currentIndex] || images[0];
  const nextIndex = (currentIndex + 1) % total;
  const prevIndex = (currentIndex - 1 + total) % total;

  // Check reduced-motion preference
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      setPrefersReducedMotion(mediaQuery.matches);
      const listener = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
      mediaQuery.addEventListener('change', listener);
      return () => mediaQuery.removeEventListener('change', listener);
    }
  }, []);

  // Preload adjacent images for instant swiping
  useEffect(() => {
    if (total <= 1) return;
    const preloadImg = (src: string) => {
      if (!src) return;
      const img = new Image();
      img.src = src;
    };
    preloadImg(images[nextIndex]?.visualKey);
    preloadImg(images[prevIndex]?.visualKey);
  }, [currentIndex, nextIndex, prevIndex, images, total]);

  const goToNext = useCallback(() => {
    if (isAnimating || total <= 1) return;
    setIsAnimating(true);
    setDragOffset(0);
    setCurrentIndex((prev) => (prev + 1) % total);
    setTimeout(() => setIsAnimating(false), prefersReducedMotion ? 50 : 350);
  }, [isAnimating, total, prefersReducedMotion]);

  const goToPrev = useCallback(() => {
    if (isAnimating || total <= 1) return;
    setIsAnimating(true);
    setDragOffset(0);
    setCurrentIndex((prev) => (prev - 1 + total) % total);
    setTimeout(() => setIsAnimating(false), prefersReducedMotion ? 50 : 350);
  }, [isAnimating, total, prefersReducedMotion]);

  // Keyboard navigation
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (lightboxOpen) {
        if (e.key === 'Escape') {
          setLightboxOpen(false);
        } else if (e.key === 'ArrowRight') {
          goToNext();
        } else if (e.key === 'ArrowLeft') {
          goToPrev();
        }
        return;
      }

      // If focus is inside or page navigation
      if (e.key === 'ArrowRight') {
        goToNext();
      } else if (e.key === 'ArrowLeft') {
        goToPrev();
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, goToNext, goToPrev]);

  // Pointer event handlers (mouse and touch unified)
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isAnimating || total <= 1) return;
    pointerStartRef.current = { x: e.clientX, y: e.clientY, time: Date.now() };
    hasDraggedFarRef.current = false;
    setIsDragging(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture fails
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !pointerStartRef.current) return;
    const deltaX = e.clientX - pointerStartRef.current.x;
    const deltaY = e.clientY - pointerStartRef.current.y;

    if (Math.abs(deltaX) > 8) {
      hasDraggedFarRef.current = true;
    }

    // Natural drag resistance
    setDragOffset(deltaX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !pointerStartRef.current) return;
    setIsDragging(false);

    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore
    }

    const deltaX = dragOffset;
    const containerWidth = containerRef.current?.offsetWidth || 600;
    const threshold = Math.min(120, containerWidth * 0.18);
    const timeElapsed = Date.now() - pointerStartRef.current.time;
    const isQuickFlick = timeElapsed < 250 && Math.abs(deltaX) > 40;

    if (deltaX < -threshold || (isQuickFlick && deltaX < 0)) {
      // Swiped Left -> Move to Next photo
      setIsAnimating(true);
      setDragOffset(-containerWidth * 1.05);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % total);
        setDragOffset(0);
        setIsAnimating(false);
      }, prefersReducedMotion ? 20 : 280);
    } else if (deltaX > threshold || (isQuickFlick && deltaX > 0)) {
      // Swiped Right -> Move to Previous photo
      setIsAnimating(true);
      setDragOffset(containerWidth * 1.05);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev - 1 + total) % total);
        setDragOffset(0);
        setIsAnimating(false);
      }, prefersReducedMotion ? 20 : 280);
    } else {
      // Snap back smoothly
      setDragOffset(0);
    }

    pointerStartRef.current = null;
  };

  const handlePointerCancel = () => {
    setIsDragging(false);
    setDragOffset(0);
    pointerStartRef.current = null;
  };

  // Card click to open full-screen lightbox
  const handleCardClick = () => {
    if (hasDraggedFarRef.current) return;
    setLightboxOpen(true);
  };

  if (!images || images.length === 0) {
    return null;
  }

  // Calculate tilt and scale
  const tiltDegrees = prefersReducedMotion ? 0 : dragOffset * 0.035;
  const isDraggingActive = isDragging && Math.abs(dragOffset) > 0;

  return (
    <section
      aria-label="EVEN Hotel photo gallery"
      className="mt-16 border-t border-[#E5E5E2] pt-14 lg:pt-20"
    >
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-[#E5E5E2] pb-6">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-[#FFC400] uppercase">
            PROJECT ARCHIVE · PHOTOGRAPHY
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#0B0B0C] sm:text-3xl">
            EVEN Hotel Miami Airport Gallery
          </h2>
          <p className="mt-1 text-xs text-[#6B7280]">
            Swipe left or right, use arrow keys, or drag with your cursor to browse high-resolution project photography.
          </p>
        </div>

        {/* Counter and Fullscreen CTA */}
        <div className="flex items-center gap-3">
          <div className="inline-flex items-center gap-1.5 border border-[#E5E5E2] bg-white px-3 py-1.5 font-mono text-xs font-semibold tabular-nums text-[#1A1A1C]">
            <span>{currentIndex + 1}</span>
            <span className="text-neutral-400">/</span>
            <span>{total}</span>
          </div>

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label="Open full-screen photograph gallery view"
            className="inline-flex min-h-[36px] items-center gap-2 border border-[#E5E5E2] bg-white px-3.5 py-1.5 text-xs font-semibold tracking-wider text-[#1A1A1C] transition-colors hover:border-[#0B0B0C] hover:bg-[#F6F6F4] focus-visible:ring-2 focus-visible:ring-[#FFC400] cursor-pointer"
          >
            <Maximize2 className="h-3.5 w-3.5 text-[#FFC400]" aria-hidden="true" />
            <span className="hidden sm:inline">FULLSCREEN</span>
          </button>
        </div>
      </div>

      {/* Swipeable Viewport */}
      <div className="relative mt-8 select-none">
        <div
          ref={containerRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          className={`relative mx-auto w-full overflow-hidden bg-[#0D0D10] shadow-2xl transition-all duration-300 ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
          style={{
            touchAction: 'pan-y', // allow vertical page scrolling while capturing horizontal swipe
          }}
        >
          {/* Subtle Ambient Vignette / Background Frame */}
          <div className="relative flex aspect-[16/10] min-h-[380px] sm:min-h-[520px] lg:min-h-[620px] w-full items-center justify-center p-2 sm:p-4 md:p-6">
            
            {/* Card Beneath (Next Card preview peek during drag) */}
            {total > 1 && (
              <div
                aria-hidden="true"
                className="absolute inset-2 sm:inset-4 md:inset-6 flex items-center justify-center pointer-events-none transition-transform duration-300"
                style={{
                  transform: `scale(${isDraggingActive ? 0.98 : 0.95})`,
                  opacity: isDraggingActive ? 0.75 : 0.35,
                }}
              >
                <img
                  src={dragOffset < 0 ? images[nextIndex]?.visualKey : images[prevIndex]?.visualKey}
                  alt=""
                  loading="lazy"
                  className="max-h-full max-w-full object-contain pointer-events-none"
                />
              </div>
            )}

            {/* Active Card Following Cursor/Finger */}
            <div
              onClick={handleCardClick}
              className="relative z-10 flex h-full w-full items-center justify-center"
              style={{
                transform: `translate3d(${dragOffset}px, 0px, 0px) rotate(${tiltDegrees}deg)`,
                transition: isDragging
                  ? 'none'
                  : prefersReducedMotion
                  ? 'none'
                  : 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
                willChange: 'transform',
              }}
            >
              <img
                src={currentImage.visualKey}
                alt={currentImage.alt}
                draggable={false}
                className="max-h-full max-w-full object-contain pointer-events-none transition-opacity duration-200"
              />

              {/* Cover badge if marked cover */}
              {currentImage.isCover && (
                <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 bg-[#0B0B0C]/85 backdrop-blur-sm px-2.5 py-1 text-[11px] font-semibold tracking-wider text-[#FFC400]">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  <span>COVER SELECTION</span>
                </div>
              )}

              {/* Pre-construction rendering label for CGI renders */}
              {currentImage.isPreConstructionRender && (
                <div className="absolute top-3 left-3 inline-flex items-center bg-[#0B0B0C]/85 backdrop-blur-sm border border-white/15 px-2.5 py-1 text-[11px] font-medium tracking-[0.04em] text-neutral-200">
                  <span>Pre-construction rendering</span>
                </div>
              )}

              {/* Click to Enlarge Prompt Overlay (appears smoothly on hover) */}
              <div className="absolute bottom-3 right-3 hidden sm:inline-flex items-center gap-1.5 bg-[#0B0B0C]/85 backdrop-blur-sm px-3 py-1.5 text-[11px] font-semibold tracking-wider text-white">
                <Maximize2 className="h-3.5 w-3.5 text-[#FFC400]" aria-hidden="true" />
                <span>CLICK TO ENLARGE</span>
              </div>
            </div>
          </div>

          {/* Left Arrow Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goToPrev();
            }}
            aria-label="Previous photograph"
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-none bg-[#0B0B0C]/85 text-white backdrop-blur-md border border-white/10 transition-all hover:bg-[#FFC400] hover:text-black hover:border-[#FFC400] focus-visible:ring-2 focus-visible:ring-[#FFC400] cursor-pointer"
          >
            <ChevronLeft className="h-6 w-6" aria-hidden="true" />
          </button>

          {/* Right Arrow Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goToNext();
            }}
            aria-label="Next photograph"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-none bg-[#0B0B0C]/85 text-white backdrop-blur-md border border-white/10 transition-all hover:bg-[#FFC400] hover:text-black hover:border-[#FFC400] focus-visible:ring-2 focus-visible:ring-[#FFC400] cursor-pointer"
          >
            <ChevronRight className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>

        {/* Caption & Metadata Strip */}
        <div className="mt-4 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 border border-[#E5E5E2] bg-[#F6F6F4] p-4 text-xs text-[#3A3A3E]">
          <div className="space-y-1 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              {currentImage.isPreConstructionRender && (
                <span className="inline-block border border-[#D4D4D0] bg-white px-2 py-0.5 text-[10px] font-semibold tracking-[0.06em] text-[#5C5C60] uppercase">
                  Pre-construction rendering
                </span>
              )}
              <p className="font-semibold text-[#0B0B0C]">
                {currentImage.caption || currentImage.alt}
              </p>
            </div>
            <p className="text-[11px] text-[#6B7280]">
              {currentImage.alt}
            </p>
          </div>

          <div className="shrink-0 font-mono text-[11px] text-[#6B7280]">
            {currentImage.isPreConstructionRender
              ? `Rendering ${currentIndex + 1} of ${total}`
              : `Photograph ${currentIndex + 1} of ${total}`}
          </div>
        </div>

        {/* Small Navigation Dots */}
        <div
          role="tablist"
          aria-label="Photographs pagination"
          className="mt-6 flex flex-wrap items-center justify-center gap-2 px-2"
        >
          {images.map((img, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                key={img.id || idx}
                role="tab"
                aria-selected={isActive}
                aria-label={`View photograph ${idx + 1}: ${img.caption || img.alt}`}
                onClick={() => {
                  if (idx !== currentIndex && !isAnimating) {
                    setIsAnimating(true);
                    setCurrentIndex(idx);
                    setTimeout(() => setIsAnimating(false), prefersReducedMotion ? 50 : 350);
                  }
                }}
                className={`transition-all duration-300 focus-visible:ring-2 focus-visible:ring-[#FFC400] outline-none cursor-pointer ${
                  isActive
                    ? 'h-2 w-8 bg-[#FFC400]'
                    : 'h-2 w-2 rounded-full bg-neutral-300 hover:bg-neutral-500'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Full-Screen Lightbox Modal */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Full-screen view of ${currentImage.alt}`}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#0B0B0C]/96 p-4 sm:p-6 backdrop-blur-md text-white"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-semibold tabular-nums text-[#FFC400]">
                {currentIndex + 1} / {total}
              </span>
              <span className="hidden sm:inline text-neutral-400 text-xs">
                {title}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close full-screen view"
              className="inline-flex items-center gap-2 border border-neutral-700 bg-neutral-900/80 px-4 py-2 text-xs font-semibold tracking-wider text-white transition-colors hover:border-white hover:bg-white hover:text-black focus-visible:ring-2 focus-visible:ring-[#FFC400] cursor-pointer"
            >
              <span>CLOSE (ESC)</span>
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Central High-Resolution View */}
          <div className="relative mx-auto my-auto flex h-full max-h-[76vh] w-full max-w-7xl items-center justify-center p-2">
            <img
              src={currentImage.visualKey}
              alt={currentImage.alt}
              className="max-h-full max-w-full object-contain select-none"
            />

            {/* Left Nav in Lightbox */}
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Previous photograph"
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 flex h-12 w-12 items-center justify-center bg-black/70 border border-white/20 text-white transition-colors hover:bg-[#FFC400] hover:text-black hover:border-[#FFC400] focus-visible:ring-2 focus-visible:ring-[#FFC400] cursor-pointer"
            >
              <ChevronLeft className="h-7 w-7" aria-hidden="true" />
            </button>

            {/* Right Nav in Lightbox */}
            <button
              type="button"
              onClick={goToNext}
              aria-label="Next photograph"
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 flex h-12 w-12 items-center justify-center bg-black/70 border border-white/20 text-white transition-colors hover:bg-[#FFC400] hover:text-black hover:border-[#FFC400] focus-visible:ring-2 focus-visible:ring-[#FFC400] cursor-pointer"
            >
              <ChevronRight className="h-7 w-7" aria-hidden="true" />
            </button>
          </div>

          {/* Bottom Caption & Thumbnails Preview in Lightbox */}
          <div className="border-t border-white/10 pt-4">
            <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
              {currentImage.isPreConstructionRender && (
                <span className="mb-1.5 inline-block border border-white/20 bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.08em] text-neutral-200 uppercase">
                  Pre-construction rendering
                </span>
              )}
              <p className="text-sm font-medium text-neutral-100">
                {currentImage.caption || currentImage.alt}
              </p>
              <p className="mt-1 text-xs text-neutral-400">
                {currentImage.alt}
              </p>
            </div>

            {/* Lightbox Mini Thumbnails Strip */}
            <div className="mt-4 flex items-center justify-center gap-2 overflow-x-auto py-2">
              {images.map((img, idx) => {
                const isActive = idx === currentIndex;
                return (
                  <button
                    key={img.id || idx}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`View photograph ${idx + 1}`}
                    className={`relative h-12 w-16 shrink-0 overflow-hidden border transition-all cursor-pointer ${
                      isActive
                        ? 'border-[#FFC400] ring-2 ring-[#FFC400]'
                        : 'border-neutral-700 opacity-50 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img.visualKey}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
