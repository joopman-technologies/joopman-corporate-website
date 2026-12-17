import React, { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'motion/react';
import {
  MOTION_DURATION,
  MOTION_EASE,
  STAGGER_DELAY,
  useDesktopMotionEnabled,
  usePrefersReducedMotion,
} from '../lib/motion';

const IN_VIEW_OPTIONS = {
  once: true,
  amount: 'some',
  margin: '0px 0px -24px 0px',
} as const;

const supportsObserver =
  typeof window !== 'undefined' && typeof window.IntersectionObserver === 'function';

interface RevealBlockProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
}

export function RevealBlock({
  children,
  className = '',
  delay = 0,
  y = 24,
  duration = MOTION_DURATION.reveal,
}: RevealBlockProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = usePrefersReducedMotion();
  const isInView = useInView(ref, IN_VIEW_OPTIONS);

  const shouldAnimate = supportsObserver && !prefersReduced;
  const revealed = !shouldAnimate || isInView;

  return (
    <motion.div
      ref={ref}
      initial={shouldAnimate ? { opacity: 0, y } : false}
      animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{
        duration: prefersReduced ? 0 : duration,
        delay: prefersReduced ? 0 : delay,
        ease: MOTION_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGridProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delayChildren?: number;
  role?: string;
  'aria-label'?: string;
}

export function StaggerGrid({
  children,
  className = '',
  stagger = STAGGER_DELAY,
  delayChildren = 0,
  role,
  'aria-label': ariaLabel,
}: StaggerGridProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = usePrefersReducedMotion();
  const isInView = useInView(ref, IN_VIEW_OPTIONS);

  const shouldAnimate = supportsObserver && !prefersReduced;
  const revealed = !shouldAnimate || isInView;

  return (
    <motion.div
      ref={ref}
      role={role}
      aria-label={ariaLabel}
      initial={shouldAnimate ? 'hidden' : false}
      animate={revealed ? 'visible' : 'hidden'}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: prefersReduced ? 0 : stagger,
            delayChildren: prefersReduced ? 0 : delayChildren,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
  y?: number;
  duration?: number;
}

export function StaggerItem({
  children,
  className = '',
  y = 24,
  duration = MOTION_DURATION.card,
}: StaggerItemProps) {
  const prefersReduced = usePrefersReducedMotion();

  if (prefersReduced || !supportsObserver) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration,
            ease: MOTION_EASE,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ImageRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function ImageReveal({
  children,
  className = '',
  delay = 0,
}: ImageRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = usePrefersReducedMotion();
  const isInView = useInView(ref, IN_VIEW_OPTIONS);

  const shouldAnimate = supportsObserver && !prefersReduced;
  const revealed = !shouldAnimate || isInView;

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        initial={
          shouldAnimate
            ? { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.06 }
            : false
        }
        animate={
          revealed
            ? { clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }
            : { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.06 }
        }
        transition={{
          duration: prefersReduced ? 0 : MOTION_DURATION.image,
          delay: prefersReduced ? 0 : delay,
          ease: MOTION_EASE,
        }}
        style={{ willChange: revealed ? 'auto' : 'clip-path, transform' }}
        className="h-full w-full"
      >
        {children}
      </motion.div>
    </div>
  );
}

interface ParallaxFrameProps {
  children: React.ReactNode;
  className?: string;
  mode?: 'hero' | 'section';
  maxOffset?: number;
}

export function ParallaxFrame({
  children,
  className = '',
  mode = 'section',
  maxOffset = 32,
}: ParallaxFrameProps) {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const desktopEnabled = useDesktopMotionEnabled();
  const capped = Math.min(Math.max(maxOffset, 0), 40);

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: mode === 'hero' ? ['start start', 'end start'] : ['start end', 'end start'],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    mode === 'hero' ? [0, capped] : [-capped, capped]
  );

  return (
    <div ref={outerRef} className={`relative overflow-hidden ${className}`}>
      <motion.div
        style={
          desktopEnabled
            ? { y, willChange: 'transform', scale: mode === 'hero' ? 1.05 : 1.09 }
            : undefined
        }
        className="h-full w-full"
      >
        {children}
      </motion.div>
    </div>
  );
}
