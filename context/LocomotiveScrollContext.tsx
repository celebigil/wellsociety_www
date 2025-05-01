"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import LocomotiveScroll from "locomotive-scroll";
import "locomotive-scroll/dist/locomotive-scroll.css";

interface LocomotiveScrollContextType {
  scroll: LocomotiveScroll | null;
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
  const [scroll, setScroll] = useState<LocomotiveScroll | null>(null);

  useEffect(() => {
    if (!containerRef.current) {
      console.log("Container ref not available yet");
      return;
    }

    console.log("Initializing Locomotive Scroll");

    // Create the scroll instance
    const locomotiveScroll = new LocomotiveScroll({
      el: containerRef.current,
      smooth: true,
      multiplier: 1,
      lerp: 0.1,
      getDirection: true,
      getSpeed: true,
      class: "is-inview",
    });

    console.log("Locomotive Scroll instance created", locomotiveScroll);
    setScroll(locomotiveScroll);

    // Initial update
    setTimeout(() => {
      locomotiveScroll.update();
      console.log("Initial update called");
    }, 500);

    // Event listeners
    const handleLoad = () => {
      console.log("Updating on load");
      locomotiveScroll.update();
    };

    const handleResize = () => {
      console.log("Updating on resize");
      locomotiveScroll.update();
    };

    window.addEventListener("load", handleLoad);
    window.addEventListener("resize", handleResize);

    return () => {
      console.log("Cleaning up Locomotive Scroll");
      window.removeEventListener("load", handleLoad);
      window.removeEventListener("resize", handleResize);

      locomotiveScroll.destroy();
      setScroll(null);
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
