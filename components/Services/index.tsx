"use client";

import { useEffect, useRef, useState } from "react";
import { useLocomotiveScroll } from "@/context/LocomotiveScrollContext";
import ServicesContent1 from "./ServicesContent1";
import ServicesContent2 from "./ServicesContent2";

const Services = () => {
  const [backgroundColor, setBackgroundColor] = useState("bg-beige");
  const stickyTargetRef = useRef<HTMLDivElement>(null);
  const contentRef1 = useRef<HTMLDivElement>(null);
  const contentRef2 = useRef<HTMLDivElement>(null);
  const { scroll } = useLocomotiveScroll();

  // Set up scroll tracking
  useEffect(() => {
    console.log("Services effect running, scroll instance:", scroll);

    // Wait for Locomotive Scroll instance to be ready
    if (!scroll) {
      console.log("No Locomotive Scroll instance available yet");
      return;
    }

    // Initialize CSS variables
    document.documentElement.style.setProperty(
      "--services-first-highlights-progress",
      "0"
    );
    document.documentElement.style.setProperty(
      "--services-second-highlights-progress",
      "0"
    );

    // Watch scroll and update progress using Locomotive's built-in progress tracking
    const handleScroll = (args: any) => {
      if (!args || !args.currentElements) {
        return;
      }

      // Get progress from the services element using data-scroll-id
      if (typeof args.currentElements["services-section"] === "object") {
        // Get progress value (0 to 1)
        const rawProgress = args.currentElements["services-section"].progress;

        // First highlights carousel (0-50% of scroll)
        const firstHighlightsProgress = Math.min(rawProgress / 0.5, 1);

        // Second highlights carousel (50-100% of scroll)
        const secondHighlightsProgress = Math.max(
          0,
          Math.min((rawProgress - 0.5) / 0.5, 1)
        );

        document.documentElement.style.setProperty(
          "--services-first-highlights-progress",
          firstHighlightsProgress.toString()
        );

        document.documentElement.style.setProperty(
          "--services-second-highlights-progress",
          secondHighlightsProgress.toString()
        );

        // Background color switch at 50% scroll
        if (rawProgress >= 0.5) {
          setBackgroundColor("bg-cyan");
        } else {
          setBackgroundColor("bg-beige");
        }

        // Show first content in first half
        /*if (contentRef1.current) {
          if (rawProgress >= 0.1 && rawProgress <= 0.6) {
            contentRef1.current.classList.add("opacity-100");
            contentRef1.current.classList.remove("opacity-0");
          } else {
            contentRef1.current.classList.remove("opacity-100");
            contentRef1.current.classList.add("opacity-0");
          }
        }

        // Show second content in second half
        if (contentRef2.current) {
          if (rawProgress >= 0.6) {
            contentRef2.current.classList.add("opacity-100");
            contentRef2.current.classList.remove("opacity-0");
          } else {
            contentRef2.current.classList.remove("opacity-100");
            contentRef2.current.classList.add("opacity-0");
          }
        }*/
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
      className={`relative w-full overflow-hidden ${backgroundColor} transition-colors duration-300`}
      ref={stickyTargetRef}
      data-scroll
    >
      <div
        className="relative h-[200dvh] w-full top-0 left-0 container px-[8rem]"
        id="services1-sticky-target"
        data-scroll-id="services1-section"
        data-scroll-repeat
        data-scroll
      >
        <div
          className="relative h-[100dvh] w-full top-0 left-0 container px-[8rem]"
          data-scroll
          data-scroll-target="#services1-sticky-target"
          data-scroll-sticky
        >
          <ServicesContent1 className="services-content-1 relative top-0 left-0 opacity-1 transition-opacity duration-1000 flex flex-row items-center gap-[18rem]" />
        </div>
      </div>

      <div
        className="relative h-[200dvh] w-full top-0 left-0 container px-[8rem]"
        id="services2-sticky-target"
        data-scroll-id="services2-section"
        data-scroll-repeat
        data-scroll
      >
        <div
          className="relative h-[100dvh] w-full top-0 left-0 container px-[8rem]"
          data-scroll
          data-scroll-target="#services2-sticky-target"
          data-scroll-sticky
        >
          <ServicesContent2 className="services-content-2 relative top-0 left-0 opacity-1 transition-opacity duration-1000 flex flex-row items-center gap-[18rem]" />
        </div>
      </div>
    </div>
  );
};

export default Services;
