'use client';

import LocomotiveScroll from 'locomotive-scroll';
import 'locomotive-scroll/dist/locomotive-scroll.css';
import { useEffect, useRef } from 'react';

export function useLocomotiveScroll() {
  const scrollRef = useRef<LocomotiveScroll | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const scroll = new LocomotiveScroll({
      el: containerRef.current,
      smooth: true,
      multiplier: 1,
      lerp: 0.1,
      getDirection: true,
      getSpeed: true,
      class: 'is-inview',
      smartphone: {
        smooth: true,
      },
      tablet: {
        smooth: true,
      },
    });

    scrollRef.current = scroll;

    const handleLoad = () => {
      scroll.update();
    };

    const handleResize = () => {
      scroll.update();
    };

    window.addEventListener('load', handleLoad);
    window.addEventListener('resize', handleResize);

    setTimeout(() => {
      scroll.update();
    }, 500);

    return () => {
      window.removeEventListener('load', handleLoad);
      window.removeEventListener('resize', handleResize);

      if (scroll) {
        scroll.destroy();
      }
      scrollRef.current = null;
    };
  }, []);

  return { scrollRef, containerRef };
}
