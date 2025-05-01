"use client";

import { useEffect, useRef, useState } from "react";
import { useLocomotiveScroll } from "@/context/LocomotiveScrollContext";
import Image from "next/image";

const inPersonHighlights = [
  "ADVANCED DIAGNOSTICS",
  "HYPERBARIC CHAMBER",
  "COLD PLUNGE & SAUNA",
  "IV & EXOSOME THERAPIES",
];

const virtualHighlights = [
  "VIRTUAL CONSULTATIONS",
  "PERSONALIZED PROTOCOLS",
  "NATIONWIDE REACH",
  "STANDARDIZED QUALITY & CARE",
];

const Services = () => {
  const [bgColor, setBgColor] = useState("bg-beige");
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

        // Change background at halfway point
        if (rawProgress >= 0.5) {
          setBgColor("bg-cyan");
        } else {
          setBgColor("bg-beige");
        }

        // Show first content in first half
        if (contentRef1.current) {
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
      className={`relative h-[500dvh] w-full overflow-hidden ${bgColor} transition-colors duration-1000`}
      ref={stickyTargetRef}
      id="services-sticky-target"
      data-scroll
      data-scroll-id="services-section"
      data-scroll-repeat
      data-scroll-offset="100%, 0"
    >
      <div
        className="absolute h-[100dvh] w-full top-0 left-0 flex items-center"
        data-scroll
        data-scroll-sticky
        data-scroll-target="#services-sticky-target"
      >
        {/* First Content Block - In-person services */}
        <div
          ref={contentRef1}
          className="services-content-1 relative max-w-[80rem] mx-auto px-8 opacity-0 transition-opacity duration-1000 flex"
        >
          <div className="w-2/3 pr-8">
            <h2 className="font-h2 mb-8">
              The future of wellness has a guest list
              <br />
              <span className="text-[3rem]">— And it starts in Miami</span>
            </h2>

            <p className="font-body-text max-w-[77rem] mb-16">
              Designed for those who expect their biology to keep up with their
              ambition, we've created a high-performance ecosystem where
              bio-optimization and deep personal care are non-negotiables. Our
              team of MDs and performance experts combine advanced diagnostics
              with breakthrough interventions to help you feel sharper, recover
              faster, and live longer.
            </p>

            <div className="key-highlights mt-12">
              <h3 className="font-din font-medium mb-6">KEY HIGHLIGHTS:</h3>

              <div className="flex items-center">
                <span className="text-[5rem] mr-8">(</span>
                <div className="highlights-carousel relative overflow-hidden h-[5rem] flex-1">
                  <div
                    className="in-person-highlights relative inline-flex flex-col"
                    data-scroll
                    data-scroll-repeat
                    data-scroll-offset="10%, 0"
                  >
                    {inPersonHighlights.map((highlight, index) => (
                      <span
                        key={index}
                        className="block pb-[2rem] font-h1"
                        data-scroll
                        data-scroll-repeat
                        data-scroll-offset="10%, 0"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
                <span className="text-[5rem] ml-8">)</span>
              </div>
            </div>
          </div>

          <div className="w-1/3 relative">
            <div className="absolute top-0 right-0">
              <Image
                src="/images/services-1.png"
                alt="In-person services"
                width={400}
                height={600}
                className="object-contain"
              />
            </div>
          </div>
        </div>

        {/* Second Content Block - Virtual services */}
        <div
          ref={contentRef2}
          className="services-content-2 relative max-w-[80rem] mx-auto px-8 opacity-0 transition-opacity duration-1000 flex"
        >
          <div className="w-2/3 pr-8">
            <h2 className="font-h2 mb-8">
              Premium Wellness That Reaches
              <br />
              Beyond Zip Codes
            </h2>

            <p className="font-body-text max-w-[77rem] mb-16">
              Our virtual practice delivers lab-based protocols, premium
              peptides, and personalized wellness — all with the rigor of
              in-clinic care. This is a new standard in remote health, delivered
              to your door.
            </p>

            <div className="key-highlights mt-12">
              <h3 className="font-din font-medium mb-6">KEY HIGHLIGHTS:</h3>

              <div className="flex items-center">
                <span className="text-[5rem] mr-8">(</span>
                <div className="highlights-carousel relative overflow-hidden h-[5rem] flex-1">
                  <div
                    className="virtual-highlights relative inline-flex flex-col"
                    data-scroll
                    data-scroll-repeat
                    data-scroll-offset="10%, 0"
                  >
                    {virtualHighlights.map((highlight, index) => (
                      <span
                        key={index}
                        className="block pb-[2rem] font-h1"
                        data-scroll
                        data-scroll-repeat
                        data-scroll-offset="10%, 0"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
                <span className="text-[5rem] ml-8">)</span>
              </div>
            </div>
          </div>

          <div className="w-1/3 relative">
            <div className="absolute top-0 right-0">
              <Image
                src="/images/services-2.png"
                alt="Virtual services"
                width={400}
                height={600}
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
