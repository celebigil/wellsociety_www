"use client";

import { useEffect, useRef, useState } from "react";
import { useLocomotiveScroll } from "@/context/LocomotiveScrollContext";

const carouselWords = [
  "basic wellness",
  "surface level",
  "green juice",
  "fluff",
  "average",
  "trends",
  "yoga",
];

const WeDont = () => {
  const stickyTargetRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const { scroll } = useLocomotiveScroll();

  // Set up scroll tracking
  useEffect(() => {
    console.log("WeDont effect running, scroll instance:", scroll);

    // Wait for Locomotive Scroll instance to be ready
    if (!scroll) {
      console.log("No Locomotive Scroll instance available yet");
      return;
    }

    // Initialize CSS variable
    document.documentElement.style.setProperty("--wedont-scroll-progress", "0");

    // Watch scroll and update progress using Locomotive's built-in progress tracking
    const handleScroll = (args: any) => {
      if (!args || !args.currentElements) {
        return;
      }

      // Get progress from the WeDont element using data-scroll-id
      if (typeof args.currentElements["wedont-section"] === "object") {
        // Get progress value (0 to 1)
        const rawProgress = args.currentElements["wedont-section"].progress;

        // Calculate adjusted progress similar to Hero component
        const adjustedProgress = Math.min(rawProgress / 0.5, 1);

        document.documentElement.style.setProperty(
          "--wedont-scroll-progress",
          adjustedProgress.toString()
        );

        // Show content when 50% scrolled
        if (contentRef.current) {
          if (rawProgress >= 0.5) {
            contentRef.current.classList.add("opacity-100");
            contentRef.current.classList.remove("opacity-0");
          } else {
            contentRef.current.classList.remove("opacity-100");
            contentRef.current.classList.add("opacity-0");
          }
        }
      }
    };

    // Register scroll event handler
    scroll.on("scroll", handleScroll);

    // Force a scroll update to initialize values
    setTimeout(() => {
      if (scroll) {
        scroll.update();
      }
    }, 1000);

    return () => {
      // Cleanup
    };
  }, [scroll]);

  return (
    <div
      className="relative h-[250dvh] w-full bg-blue text-white overflow-hidden"
      ref={stickyTargetRef}
      id="wedont-sticky-target"
      data-scroll
      data-scroll-id="wedont-section"
      data-scroll-repeat
      data-scroll-offset="100%, 0"
    >
      <div
        className="absolute h-[100dvh] w-full top-0 left-0 flex items-center justify-center"
        data-scroll
        data-scroll-sticky
        data-scroll-target="#wedont-sticky-target"
      >
        <div className="wedont-content relative max-w-[80rem] mx-auto px-8">
          <h2
            className="relative font-h1 text-[24px] md:text-[8.4rem] flex items-baseline justify-center h-[7rem] z-10 whitespace-nowrap"
            data-scroll
            data-scroll-repeat
            data-scroll-offset="10%, 0"
          >
            <span className="mr-[1.5rem]">We don't do&nbsp;</span>
            <span className="relative flex top-[0.1em]">
              <span className="relative text-[1.1em] top-[-0.1em]">(</span>
              <span className="words-carousel relative text-center px-[3rem]">
                <div
                  className="words relative inline-flex flex-col"
                  data-scrolll
                >
                  {carouselWords.map((word, index) => (
                    <span
                      key={index}
                      className={`block pb-[2rem]`}
                      data-scroll
                      data-scroll-repeat
                      data-scroll-offset="10%, 0"
                    >
                      {word}
                    </span>
                  ))}
                </div>
              </span>
              <span className="text-[1.1em]">)</span>
            </span>
          </h2>
          <div
            ref={contentRef}
            className="relative z-50 mt-[12rem] opacity-0 transition-opacity duration-1000"
          >
            <p className="font-body-text max-w-[77rem] mx-auto text-center">
              We see aging as optional and optimization as essential. If you're
              not interested in average, you're in the right place.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeDont;
