"use client";

import { useLocomotiveScroll } from "@/context/LocomotiveScrollContext";
import { useEffect, useRef } from "react";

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

  useEffect(() => {
    if (!scroll) {
      return;
    }

    document.documentElement.style.setProperty("--wedont-scroll-progress", "0");

    const handleScroll = (args: any) => {
      if (!args || !args.currentElements) {
        return;
      }

      if (typeof args.currentElements["wedont-section"] === "object") {
        const rawProgress = args.currentElements["wedont-section"].progress;

        const adjustedProgress = Math.min(rawProgress / 0.5, 1);

        document.documentElement.style.setProperty(
          "--wedont-scroll-progress",
          adjustedProgress.toString()
        );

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

    scroll.on("scroll", handleScroll);

    setTimeout(() => {
      if (scroll) {
        scroll.update();
      }
    }, 1000);

    return () => {};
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
        data-scroll-repeat
        data-scroll-sticky
        data-scroll-target="#wedont-sticky-target"
      >
        <div
          className="wedont-content relative max-w-[80rem] mx-auto px-8"
          data-scroll
          data-scroll-repeat
        >
          <h2
            className="animate relative font-h1 text-[24px] md:text-[8.4rem] flex items-baseline justify-center h-[13rem] z-10 whitespace-nowrap"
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
            className="relative z-50 mt-[12rem] opacity-0 transition-opacity duration-1000 hidden lg:block"
          >
            <p className="font-body-text max-w-[77rem] mx-auto text-center ">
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
