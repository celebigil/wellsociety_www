"use client";

import { useLocomotiveScroll } from "@/context/LocomotiveScrollContext";
import { useEffect, useState } from "react";
import ServicesContent1 from "./ServicesContent1";
import ServicesContent2 from "./ServicesContent2";

const inPersonHighlightsData = [
  "Advanced Diagnostics",
  "Hyperbaric Chamber",
  "Cold Plunge & Sauna",
  "IV & Exosome Therapies",
];

const virtualHighlightsData = [
  "Virtual Consultations",
  "Personalized Protocols",
  "Nationwide Reach",
  "Standardized Quality & Care",
];

const HIGHLIGHT_ITEM_HEIGHT_REM = 5.5;
const numHighlights1 = inPersonHighlightsData.length;
const numHighlights2 = virtualHighlightsData.length;
const totalHighlightScrollDistRem1 =
  numHighlights1 > 1 ? (numHighlights1 - 1) * HIGHLIGHT_ITEM_HEIGHT_REM : 0;
const totalHighlightScrollDistRem2 =
  numHighlights2 > 1 ? (numHighlights2 - 1) * HIGHLIGHT_ITEM_HEIGHT_REM : 0;

const Services = () => {
  const [backgroundColor, setBackgroundColor] = useState("bg-beige");
  const [activeHighlightIndex1, setActiveHighlightIndex1] = useState(0);
  const [activeHighlightIndex2, setActiveHighlightIndex2] = useState(0);
  const { scroll } = useLocomotiveScroll();

  useEffect(() => {
    if (!scroll) {
      return;
    }

    document.documentElement.style.setProperty(
      "--services1-highlights-translateY",
      "0rem"
    );
    document.documentElement.style.setProperty(
      "--services2-highlights-translateY",
      "0rem"
    );

    const handleScroll = (args: any) => {
      if (!args || !args.currentElements) {
        return;
      }

      if (typeof args.currentElements["services1-section"] === "object") {
        const rawProgress1 = args.currentElements["services1-section"].progress;
        const highlightsStickyProgress1 = Math.min(
          1,
          Math.max(0, rawProgress1 / 0.5)
        );
        const translateY1 =
          highlightsStickyProgress1 * -totalHighlightScrollDistRem1;

        const adjustedProgress1 = Math.min(rawProgress1 / 0.8, 1);

        document.documentElement.style.setProperty(
          "--services1-highlights-translateY",
          `${translateY1}rem`
        );
        document.documentElement.style.setProperty(
          "--services1-progress",
          adjustedProgress1.toString()
        );

        const newActiveIndex1 = Math.round(
          highlightsStickyProgress1 * (numHighlights1 - 1)
        );
        setActiveHighlightIndex1(newActiveIndex1);

        if (rawProgress1 >= 0.9) {
          setBackgroundColor("bg-cyan");
        } else {
          setBackgroundColor("bg-beige");
        }
      }

      if (typeof args.currentElements["services2-section"] === "object") {
        const rawProgress2 = args.currentElements["services2-section"].progress;
        const highlightsStickyProgress2 = Math.min(
          1,
          Math.max(0, rawProgress2 / 0.5)
        );
        const translateY2 =
          highlightsStickyProgress2 * -totalHighlightScrollDistRem2;
        const adjustedProgress2 = Math.min(rawProgress2 / 0.8, 1);

        document.documentElement.style.setProperty(
          "--services2-highlights-translateY",
          `${translateY2}rem`
        );
        document.documentElement.style.setProperty(
          "--services2-progress",
          adjustedProgress2.toString()
        );

        const newActiveIndex2 = Math.round(
          highlightsStickyProgress2 * (numHighlights2 - 1)
        );
        setActiveHighlightIndex2(newActiveIndex2);
      }
    };

    scroll.on("scroll", handleScroll);

    setTimeout(() => {
      if (scroll) {
        scroll.update();
      }
    }, 1000);

    return () => {
      scroll?.off("scroll", handleScroll);
      setActiveHighlightIndex1(0);
      setActiveHighlightIndex2(0);
      document.documentElement.style.removeProperty(
        "--services1-highlights-translateY"
      );
      document.documentElement.style.removeProperty(
        "--services2-highlights-translateY"
      );
    };
  }, [scroll]);

  return (
    <div
      className={`relative w-full overflow-hidden ${backgroundColor} transition-colors duration-1000`}
    >
      <div
        className="relative h-[250dvh] w-full top-0 left-0"
        id="services1-sticky-target"
        data-scroll-id="services1-section"
        data-scroll-repeat
        data-scroll
        data-scroll-offset="100%, 0"
      >
        <div
          className="absolute h-[100dvh] w-full top-0 left-0 flex justify-center items-center"
          data-scroll
          data-scroll-target="#services1-sticky-target"
          data-scroll-sticky
        >
          <ServicesContent1
            className="services-content-1 relative opacity-1 transition-opacity duration-1000 flex flex-row items-center gap-[18rem] w-full px-[25px] lg:px-[26rem]"
            activeHighlightIndex={activeHighlightIndex1}
            highlights={inPersonHighlightsData}
          />
        </div>
      </div>

      <div
        className="relative h-[250dvh] w-full top-0 left-0"
        id="services2-sticky-target"
        data-scroll-id="services2-section"
        data-scroll-repeat
        data-scroll
        data-scroll-offset="100%, 0"
      >
        <div
          className="absolute h-[100dvh] w-full top-0 left-0 flex justify-center items-center"
          data-scroll
          data-scroll-target="#services2-sticky-target"
          data-scroll-sticky
        >
          <ServicesContent2
            className="services-content-2 relative opacity-1 transition-opacity duration-1000 flex flex-row items-center gap-[18rem] w-full px-[25px] lg:px-[26rem]"
            activeHighlightIndex={activeHighlightIndex2}
            highlights={virtualHighlightsData}
          />
        </div>
      </div>
    </div>
  );
};

export default Services;
