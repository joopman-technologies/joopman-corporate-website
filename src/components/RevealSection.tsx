import React, { useEffect, useRef, useState } from 'react';
import { TopoBackgroundLayer, TopoSurface } from './TopoBackgroundLayer';
import { usePrefersReducedMotion } from '../lib/motion';

interface RevealSectionProps {
  children: React.ReactNode;
  className?: string;
  as?: 'section' | 'div' | 'article';
  id?: string;
  topo?: TopoSurface;
  topoDelay?: number;
}

export function RevealSection({
  children,
  className = '',
  as: Tag = 'section',
  id,
  topo,
  topoDelay = 0,
}: RevealSectionProps) {
  const ref = useRef<HTMLElement | null>(null);
  const prefersReduced = usePrefersReducedMotion();
  const [visible, setVisible] = useState(() => Boolean(topo));

  useEffect(() => {
    if (topo) {
      setVisible(true);
      return;
    }

    if (
      prefersReduced ||
      typeof window === 'undefined' ||
      typeof window.IntersectionObserver !== 'function'
    ) {
      setVisible(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [topo, prefersReduced]);

  if (topo) {
    return (
      <Tag
        id={id}
        ref={ref as React.RefObject<any>}
        className={`relative isolate overflow-hidden ${className}`}
      >
        <TopoBackgroundLayer surface={topo} delaySeconds={topoDelay} />
        <div className="relative z-10">{children}</div>
      </Tag>
    );
  }

  return (
    <Tag
      id={id}
      ref={ref as React.RefObject<any>}
      className={`transition-[opacity,transform] duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      } ${className}`}
    >
      {children}
    </Tag>
  );
}
