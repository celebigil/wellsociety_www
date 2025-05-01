"use client";

import { useEffect, useRef } from "react";
import LocomotiveScroll from "locomotive-scroll";
import "locomotive-scroll/dist/locomotive-scroll.css";

export function useLocomotiveScroll() {
  const scrollRef = useRef<LocomotiveScroll | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Wait until DOM is ready and containerRef is set
    if (!containerRef.current) return;

    // Create the scroll instance
    const scroll = new LocomotiveScroll({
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

    // Save the instance to our ref
    scrollRef.current = scroll;

    // Debug logging to see if the instance is created
    console.log("Locomotive Scroll instance created", scroll);

    // When page loads, refresh Locomotive Scroll
    const handleLoad = () => {
      console.log("Refreshing Locomotive Scroll on load");
      scroll.update();
    };

    // When window gets resized, update Locomotive Scroll
    const handleResize = () => {
      console.log("Refreshing Locomotive Scroll on resize");
      scroll.update();
    };

    window.addEventListener("load", handleLoad);
    window.addEventListener("resize", handleResize);

    // Initial update
    setTimeout(() => {
      scroll.update();
    }, 500);

    return () => {
      // Clean up event listeners
      window.removeEventListener("load", handleLoad);
      window.removeEventListener("resize", handleResize);

      // Destroy scroll instance
      if (scroll) {
        scroll.destroy();
      }
      scrollRef.current = null;
    };
  }, []);

  return { scrollRef, containerRef };
}
