"use client";

import { useLocomotiveScroll } from "@/context/LocomotiveScrollContext";
import Image from "next/image";
import { useEffect, useRef } from "react";

const socialLifeItems = [
  { number: "01", text: "Elevate your self-care routine" },
  { number: "02", text: "Exclusive access to wellness tech" },
  { number: "03", text: "Expert guidance from MDs" },
  { number: "04", text: "Events that celebrate a life well lived" },
];

const SocialLife = () => {
  const stickyContentRef = useRef<HTMLDivElement>(null);
  const initialContentRef = useRef<HTMLDivElement>(null);
  const listContentRef = useRef<HTMLDivElement>(null);
  const { scroll } = useLocomotiveScroll();

  useEffect(() => {
    if (!scroll || !initialContentRef.current || !listContentRef.current) {
      return;
    }

    const initialDiv = initialContentRef.current;
    const listDiv = listContentRef.current;

    document.documentElement.style.setProperty("--social-life-progress", "0");
    initialDiv.style.opacity = "1";
    listDiv.style.opacity = "0";

    const handleScroll = (args: any) => {
      if (
        !args ||
        !args.currentElements ||
        typeof args.currentElements["social-life"] !== "object"
      ) {
        return;
      }

      const rawProgress = args.currentElements["social-life"].progress;
      const stickyProgress = Math.min(1, Math.max(0, rawProgress / 0.4));

      document.documentElement.style.setProperty(
        "--social-life-progress",
        stickyProgress.toString()
      );

      const initialOpacity = 1 - stickyProgress * 1.5;
      initialDiv.style.opacity = `${Math.max(0, initialOpacity)}`;

      const listOpacity = (stickyProgress - 0.3) * 2;
      listDiv.style.opacity = `${Math.min(1, Math.max(0, listOpacity))}`;
    };

    scroll.on("scroll", handleScroll);
    setTimeout(() => scroll?.update(), 500);

    return () => {
      scroll?.off("scroll", handleScroll);
      if (initialContentRef.current) {
        initialContentRef.current.style.opacity = "1";
      }
      if (listContentRef.current) {
        listContentRef.current.style.opacity = "0";
      }
    };
  }, [scroll]);

  return (
    <div
      className="h-[250dvh] w-full relative"
      id="social-life-sticky-target"
      data-scroll
      data-scroll-id="social-life"
      data-scroll-repeat
      data-scroll-offset="100%, 0"
    >
      <div
        ref={stickyContentRef}
        className="sticky top-0 h-dvh w-full overflow-hidden"
        data-scroll
        data-scroll-sticky
        data-scroll-target="#social-life-sticky-target"
      >
        <div
          className="absolute top-0 left-0 w-full h-full animate"
          data-scroll
        >
          <Image
            src="/images/social-life.png"
            alt="Woman in blue suit walking on a beach"
            layout="fill"
            objectFit="cover"
            quality={90}
            priority
            className="absolute inset-0 z-0"
          />
        </div>

        <div className="relative z-20 w-full h-full flex flex-col justify-center px-8 lg:px-[23rem]">
          <div
            ref={initialContentRef}
            className="w-full social-life-initial-content animate"
            data-scroll
            style={{
              willChange: "transform, opacity",
              transform:
                "translateY(calc(var(--social-life-progress, 0) * -75%))",
            }}
          >
            <h2 className="font-h2 mb-[8.5rem] text-black">
              Where Ambition Gets <br /> Supported, Sharpened, and Extended
            </h2>
            <p className="font-body-text text-black max-w-[72rem]">
              Inside Well Society, you'll meet like-minded members on the same
              path — high-achievers who feel their health and purpose go hand in
              hand.
            </p>
          </div>

          <div
            ref={listContentRef}
            className="absolute top-0 left-0 w-full h-full flex flex-col justify-center px-8 lg:px-[23rem] pointer-events-none social-life-list-content"
            data-scroll
            style={{
              willChange: "transform, opacity",
              transform:
                "translateY(calc((1 - var(--social-life-progress, 0)) * 50%))",
            }}
          >
            <ul className="space-y-[10rem]" style={{ pointerEvents: "auto" }}>
              {socialLifeItems.map((item, index) => (
                <li key={index} className="flex items-center text-black">
                  <span className="text-[10rem] font-light leading-none mr-4">
                    {" "}
                    ({" "}
                  </span>
                  <span className="font-din text-[30px] mt-[2rem] font-medium">
                    {item.number}
                  </span>
                  <span className="text-[10rem] font-light leading-none ml-4">
                    {" "}
                    ){" "}
                  </span>
                  <span className="font-body text-[20px] mt-[1.5rem] ml-16">
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocialLife;
