"use client";

import { useEffect, useRef, useState } from "react";
import { useLocomotiveScroll } from "@/context/LocomotiveScrollContext";
import Image from "next/image";

const inPersonHighlights = [
  "Advanced Diagnostics",
  "Hyperbaric Chamber",
  "Cold Plunge & Sauna",
  "IV & Exosome Therapies",
];

const virtualHighlights = [
  "Virtual Consultations",
  "Personalized Protocols",
  "Nationwide Reach",
  "Standardized Quality & Care",
];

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
      className={`relative h-[500dvh] w-full overflow-hidden ${backgroundColor} transition-colors duration-300`}
      ref={stickyTargetRef}
      id="services-sticky-target"
      data-scroll
      data-scroll-id="services-section"
      data-scroll-repeat
      data-scroll-offset="100%, 0"
    >
      <div
        className="relative h-[100dvh] w-full top-0 left-0 container px-[8rem]"
        data-scroll
        data-scroll-sticky
        data-scroll-target="#services-sticky-target"
      >
        <div className="relative m-auto">
          <div
            ref={contentRef1}
            className="services-content-1 absolute top-0 left-0 opacity-0 transition-opacity duration-1000 flex flex-row items-center gap-[18rem]"
          >
            <div className="content-left max-w-[62rem]">
              <h2 className="font-h2 mb-[10.6rem]">
                The future of wellness has a guest list
                <br />
                <span>— And it starts in Miami</span>
              </h2>

              <p className="font-body-text mb-[10.6rem]">
                Designed for those who expect their biology to keep up with
                their ambition, we've created a high-performance ecosystem where
                bio-optimization and deep personal care are non-negotiables. Our
                team of MDs and performance experts combine advanced diagnostics
                with breakthrough interventions to help you feel sharper,
                recover faster, and live longer.
              </p>

              <div className="key-highlights">
                <h3 className="font-din text-[22px] font-medium uppercase mb-[2rem] text-black">
                  KEY HIGHLIGHTS:
                </h3>

                <div className="highlights-carousel relative overflow-hidden h-[5rem]">
                  <div className="in-person-highlights relative inline-flex flex-col">
                    {inPersonHighlights.map((highlight, index) => (
                      <span
                        key={index}
                        className="block pb-[2rem] font-body-text"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="content-right">
              <Image
                src="/images/services-1.png"
                alt="Advanced wellness services"
                width={500}
                height={500}
                className="w-auto h-auto object-contain"
              />
            </div>
          </div>

          {/* Second Content Block - Virtual services */}
          <div
            ref={contentRef2}
            className="services-content-2 absolute top-0 left-0 opacity-0 transition-opacity duration-1000 flex flex-row items-center gap-[18rem]"
          >
            <div className="content-left max-w-[62rem]">
              <h2 className="font-h2 mb-[10.6rem]">
                Premium Wellness That Reaches Beyond Zip Codes
              </h2>

              <p className="font-body-text mb-[10.6rem]">
                Our virtual practice delivers lab-based protocols, premium
                peptides, and personalized wellness — all with the rigor of
                in-clinic care. This is a new standard in remote health,
                delivered to your door.
              </p>

              <div className="key-highlights">
                <h3 className="font-din text-[22px] font-medium uppercase mb-[2rem] text-black">
                  KEY HIGHLIGHTS:
                </h3>

                <div className="highlights-carousel relative overflow-hidden h-[5rem]">
                  <div className="virtual-highlights relative inline-flex flex-col">
                    {virtualHighlights.map((highlight, index) => (
                      <span
                        key={index}
                        className="block pb-[2rem] font-body-text"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="content-right">
              <Image
                src="/images/services-2.png"
                alt="Premium virtual wellness services"
                width={500}
                height={500}
                className="w-auto h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
