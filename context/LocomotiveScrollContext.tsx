"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import "locomotive-scroll/dist/locomotive-scroll.css";

interface LocomotiveScrollContextType {
  scroll: any | null;
  containerRef: React.RefObject<HTMLDivElement>;
}

const LocomotiveScrollContext = createContext<
  LocomotiveScrollContextType | undefined
>(undefined);

export function LocomotiveScrollProvider({
  children,
}: {
  children: ReactNode;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scroll, setScroll] = useState<any | null>(null);

  useEffect(() => {
    // Dynamically import Locomotive Scroll only on the client side
    let locomotiveScroll: any = null;

    const initScroll = async () => {
      if (!containerRef.current) {
        console.log("Container ref not available yet");
        return;
      }

      console.log("Initializing Locomotive Scroll");

      try {
        // Dynamic import to avoid SSR issues
        const LocomotiveScroll = (await import("locomotive-scroll")).default;

        // Create the scroll instance
        locomotiveScroll = new LocomotiveScroll({
          el: containerRef.current,
          smooth: true,
          multiplier: 1,
          lerp: 0.1,
          getDirection: true,
          getSpeed: true,
          class: "is-inview",
          smartphone: {
            smooth: true,
          },
          tablet: {
            smooth: true,
          },
        });

        console.log("Locomotive Scroll instance created", locomotiveScroll);
        setScroll(locomotiveScroll);

        // Initial update
        setTimeout(() => {
          locomotiveScroll.update();
          console.log("Initial update called");
        }, 500);
      } catch (error) {
        console.error("Failed to initialize Locomotive Scroll:", error);
      }
    };

    // Only run on client-side
    if (typeof window !== "undefined") {
      initScroll();
    }

    // Event listeners (only on client)
    const handleLoad = () => {
      console.log("Updating on load");
      if (locomotiveScroll) locomotiveScroll.update();
    };

    const handleResize = () => {
      console.log("Updating on resize");
      if (locomotiveScroll) locomotiveScroll.update();
    };

    if (typeof window !== "undefined") {
      window.addEventListener("load", handleLoad);
      window.addEventListener("resize", handleResize);
    }

    return () => {
      console.log("Cleaning up Locomotive Scroll");
      if (typeof window !== "undefined") {
        window.removeEventListener("load", handleLoad);
        window.removeEventListener("resize", handleResize);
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
    throw new Error(
      "useLocomotiveScroll must be used within a LocomotiveScrollProvider"
    );
  }
  return context;
}
