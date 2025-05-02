"use client";

import { useLocomotiveScroll } from "@/context/LocomotiveScrollContext";
import Image from "next/image";
import { useEffect, useRef } from "react";

const Experience = () => {
  const { scroll } = useLocomotiveScroll();
  const horizontalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!scroll) {
      return;
    }

    document.documentElement.style.setProperty("--experience-progress", "0");
    document.documentElement.style.setProperty(
      "--experience-section1-opacity",
      "1"
    );
    document.documentElement.style.setProperty(
      "--experience-section1-blur",
      "0"
    );
    document.documentElement.style.setProperty(
      "--experience-section2-opacity",
      "0"
    );
    document.documentElement.style.setProperty(
      "--experience-section2-blur",
      "1"
    );

    const handleScroll = (args: any) => {
      if (!args || !args.currentElements) {
        return;
      }

      if (typeof args.currentElements["experience-section"] === "object") {
        const rawProgress = args.currentElements["experience-section"].progress;
        const adjustedProgress = Math.min(rawProgress / 0.5, 1);

        document.documentElement.style.setProperty(
          "--experience-progress",
          adjustedProgress.toString()
        );

        // First section: visible immediately, then fade out and blur from 0.3 to 0.5
        let section1Opacity = 0;
        let section1Blur = 1;

        if (rawProgress < 0.01) {
          // Start fully visible and unblurred right away
          section1Opacity = 1;
          section1Blur = 0;
        } else if (rawProgress >= 0.3 && rawProgress <= 0.5) {
          // Fade out and blur (0.3 to 0.5)
          section1Opacity = 1 - (rawProgress - 0.3) / 0.2;
          section1Blur = (rawProgress - 0.3) / 0.2;
        } else if (rawProgress >= 0.01 && rawProgress < 0.3) {
          // Stay visible between 0.01 and 0.3
          section1Opacity = 1;
          section1Blur = 0;
        } else if (rawProgress > 0.5) {
          // Stay invisible after 0.5
          section1Opacity = 0;
          section1Blur = 1;
        }

        // Second section: fade in and unblur from 0.3 to 0.5, then stay visible
        let section2Opacity = 0;
        let section2Blur = 1;

        if (rawProgress >= 0.3 && rawProgress <= 0.5) {
          // Fade in and unblur (0.3 to 0.5)
          section2Opacity = (rawProgress - 0.3) / 0.2;
          section2Blur = 1 - (rawProgress - 0.3) / 0.2;
        } else if (rawProgress > 0.5) {
          // Stay visible after 0.5
          section2Opacity = 1;
          section2Blur = 0;
        }

        document.documentElement.style.setProperty(
          "--experience-section1-opacity",
          section1Opacity.toString()
        );
        document.documentElement.style.setProperty(
          "--experience-section1-blur",
          section1Blur.toString()
        );
        document.documentElement.style.setProperty(
          "--experience-section2-opacity",
          section2Opacity.toString()
        );
        document.documentElement.style.setProperty(
          "--experience-section2-blur",
          section2Blur.toString()
        );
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
        <div className="experience-background absolute top-0 left-0 w-full h-full">
          <Image
            src="/images/exp.png"
            alt="Well Society Experience"
            fill
            className="object-cover animate"
            data-scroll
          />
        </div>
        {/* Horizontal scroll container */}
        <div className="experience-horizontal-wrapper w-full h-full">
          <div className="experience-horizontal-container" ref={horizontalRef}>
            <div className="experience-content-wrapper">
              {/* First Section */}
              <section className="experience-section first-section min-w-[100vw] h-[100dvh] flex items-center">
                <div className="ml-auto max-w-[77rem] px-[8rem]">
                  <h2
                    className="font-h2 mb-[8rem]"
                    data-scroll
                    data-scroll-repeat
                  >
                    Wellness wasn't enough — so we engineered this.
                  </h2>
                </div>
              </section>

              {/* Second Section */}
              <section className="experience-section second-section min-w-[100vw] h-[100dvh] flex items-center">
                <div className="max-w-[77rem]  m-auto">
                  <h2
                    className="font-h2 mb-[8rem]"
                    data-scroll
                    data-scroll-repeat
                  >
                    Fast-moving, forward-thinking, and built to keep up.
                  </h2>
                  <p
                    className="font-body-text px-[8rem]"
                    data-scroll
                    data-scroll-repeat
                  >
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
