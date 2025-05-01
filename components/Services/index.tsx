"use client";

import { useEffect, useRef, useState } from "react";
import { useLocomotiveScroll } from "@/context/LocomotiveScrollContext";
import ServicesContent1 from "./ServicesContent1";
import ServicesContent2 from "./ServicesContent2";

const Services = () => {
  const [backgroundColor, setBackgroundColor] = useState("bg-beige");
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
      console.log(args.currentElements);

      // Get progress from the services element using data-scroll-id
      if (typeof args.currentElements["services1-section"] === "object") {
        const rawProgress1 = args.currentElements["services1-section"].progress;

        document.documentElement.style.setProperty(
          "--services1-progress",
          rawProgress1.toString()
        );

        // Background color switch at 50% scroll
        if (rawProgress1 >= 0.9) {
          setBackgroundColor("bg-cyan");
        } else {
          setBackgroundColor("bg-beige");
        }
      }

      if (typeof args.currentElements["services2-section"] === "object") {
        const rawProgress2 = args.currentElements["services2-section"].progress;

        document.documentElement.style.setProperty(
          "--services2-progress",
          rawProgress2.toString()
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
      className={`relative w-full overflow-hidden ${backgroundColor} transition-colors duration-1000`}
      data-scroll
    >
      <div
        className="relative h-[200dvh] w-full top-0 left-0 px-[8rem]"
        id="services1-sticky-target"
        data-scroll-id="services1-section"
        data-scroll-repeat
        data-scroll
        data-scroll-offset="100%, 0"
      >
        <div
          className="relative h-[100dvh] w-full top-0 left-0 px-[8rem] flex justify-center items-center"
          data-scroll
          data-scroll-target="#services1-sticky-target"
          data-scroll-sticky
        >
          <ServicesContent1 className="services-content-1 relative opacity-1 transition-opacity duration-1000 flex flex-row items-center gap-[18rem]" />
        </div>
      </div>

      <div
        className="relative h-[200dvh] w-full top-0 left-0 px-[8rem]"
        id="services2-sticky-target"
        data-scroll-id="services2-section"
        data-scroll-repeat
        data-scroll
        data-scroll-offset="100%, 0"
      >
        <div
          className="relative h-[100dvh] w-full top-0 left-0 px-[8rem] flex justify-center items-center"
          data-scroll
          data-scroll-target="#services2-sticky-target"
          data-scroll-sticky
        >
          <ServicesContent2 className="services-content-2 relative opacity-1 transition-opacity duration-1000 flex flex-row items-center gap-[18rem]" />
        </div>
      </div>
    </div>
  );
};

export default Services;
