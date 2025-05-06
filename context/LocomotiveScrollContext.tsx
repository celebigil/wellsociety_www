'use client';

import 'locomotive-scroll/dist/locomotive-scroll.css';
import { createContext, ReactNode, useContext, useEffect, useRef, useState } from 'react';

interface LocomotiveScrollContextType {
  scroll: any | null;
  containerRef: React.RefObject<HTMLDivElement>;
}

const LocomotiveScrollContext = createContext<LocomotiveScrollContextType | undefined>(undefined);

export function LocomotiveScrollProvider({ children }: { children: ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scroll, setScroll] = useState<any | null>(null);

  useEffect(() => {
    let locomotiveScroll: any = null;

    const initScroll = async () => {
      if (!containerRef.current) {
        return;
      }

      try {
        const LocomotiveScroll = (await import('locomotive-scroll')).default;

        locomotiveScroll = new LocomotiveScroll({
          el: containerRef.current,
          smooth: true,
          multiplier: 1,
          lerp: 0.03,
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

        setScroll(locomotiveScroll);

        setTimeout(() => {
          locomotiveScroll.update();
        }, 500);
      } catch (error) {
        console.error('Failed to initialize Locomotive Scroll:', error);
      }
    };

    if (typeof window !== 'undefined') {
      initScroll();
    }

    const handleLoad = () => {
      if (locomotiveScroll) locomotiveScroll.update();
    };

    const handleResize = () => {
      if (locomotiveScroll) locomotiveScroll.update();
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('load', handleLoad);
      window.addEventListener('resize', handleResize);
    }

    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('load', handleLoad);
        window.removeEventListener('resize', handleResize);
      }

      if (locomotiveScroll) {
        locomotiveScroll.destroy();
        setScroll(null);
      }
    };
  }, []);

  return (
    <LocomotiveScrollContext.Provider value={{ scroll, containerRef }}>
      <div ref={containerRef} data-scroll-container className="min-h-screen">
        {children}
      </div>
    </LocomotiveScrollContext.Provider>
  );
}

export function useLocomotiveScroll() {
  const context = useContext(LocomotiveScrollContext);
  if (context === undefined) {
    throw new Error('useLocomotiveScroll must be used within a LocomotiveScrollProvider');
  }
  return context;
}
