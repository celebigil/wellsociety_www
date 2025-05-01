"use client";

import { useEffect, useRef } from "react";
import { useLocomotiveScroll } from "@/context/LocomotiveScrollContext";
import Image from "next/image";

const Experience = () => {
  const { scroll } = useLocomotiveScroll();
  const horizontalRef = useRef<HTMLDivElement>(null);

  // Set up scroll tracking
  useEffect(() => {
    console.log("Experience effect running, scroll instance:", scroll);

    // Wait for Locomotive Scroll instance to be ready
    if (!scroll) {
      console.log("No Locomotive Scroll instance available yet");
      return;
    }

    // Initialize CSS variable
    document.documentElement.style.setProperty("--experience-progress", "0");

    // Watch scroll and update progress using Locomotive's built-in progress tracking
    const handleScroll = (args: any) => {
      if (!args || !args.currentElements) {
        return;
      }

      // Get progress from the experience element using data-scroll-id
      if (typeof args.currentElements["experience-section"] === "object") {
        // Get progress value (0 to 1)
        const rawProgress = args.currentElements["experience-section"].progress;

        // Calculate adjusted progress
        const adjustedProgress = Math.min(rawProgress, 1);

        document.documentElement.style.setProperty(
          "--experience-progress",
          adjustedProgress.toString()
        );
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
      className="relative h-[250dvh] w-full overflow-hidden"
      id="experience-sticky-target"
      data-scroll
      data-scroll-id="experience-section"
      data-scroll-repeat
      data-scroll-offset="100%, 0"
    >
      <div
        className="sticky top-0 h-[100dvh] w-full flex items-center overflow-hidden"
        data-scroll
        data-scroll-sticky
        data-scroll-target="#experience-sticky-target"
      >
        {/* Background image with zoom effect */}
        <div className="experience-background absolute top-0 left-0 w-full h-full">
          <Image
            src="/images/experience.png"
            alt="Well Society Experience"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Horizontal scroll container */}
        <div className="experience-horizontal-wrapper w-full h-full">
          <div className="experience-horizontal-container" ref={horizontalRef}>
            <div className="experience-content-wrapper">
              {/* First Section */}
              <section className="experience-section min-w-[100vw] h-[100dvh] flex items-center">
                <div className="max-w-[77rem] px-[8rem]">
                  <h2 className="font-h2 mb-[8rem]">
                    Wellness wasn't enough — so we engineered this.
                  </h2>
                </div>
              </section>

              {/* Second Section */}
              <section className="experience-section min-w-[100vw] h-[100dvh] flex items-center">
                <div className="max-w-[77rem] px-[8rem]">
                  <h2 className="font-h2 mb-[8rem]">
                    Fast-moving, forward-thinking, and built to keep up.
                  </h2>
                  <p className="font-body-text">
                    Our members design their lives around performance. Here,
                    wellness isn't a routine; it's a competitive edge. At Well
                    Society, cellular health technologies, hyperbaric chambers,
                    and peptide therapies live alongside curated lounges,
                    connection-driven events, and spaces designed to restore
                    your vitality and expand your network.
                  </p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experience;
