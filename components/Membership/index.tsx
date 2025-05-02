"use client";

import Image from "next/image";
import { useLocomotiveScroll } from "@/context/LocomotiveScrollContext";
import { useModal } from "@/context/ModalContext";
import { useEffect } from "react";

const Membership = () => {
  const { scroll } = useLocomotiveScroll();
  const { openWaitlistModal } = useModal();

  useEffect(() => {
    if (!scroll) {
      return;
    }

    document.documentElement.style.setProperty("--membership-progress", "0");

    const handleScroll = (args: any) => {
      if (!args || !args.currentElements) {
        return;
      }

      if (typeof args.currentElements["membership-section"] === "object") {
        const rawProgress = args.currentElements["membership-section"].progress;
        // Adjust progress to scale properly during the 50vh sticky section
        const adjustedProgress = Math.min(rawProgress / 0.5, 1);

        document.documentElement.style.setProperty(
          "--membership-progress",
          adjustedProgress.toString()
        );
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
      document.documentElement.style.removeProperty("--membership-progress");
    };
  }, [scroll]);

  return (
    <div
      className="relative h-[150dvh] w-full overflow-hidden"
      id="membership-sticky-target"
      data-scroll
      data-scroll-id="membership-section"
      data-scroll-repeat
      data-scroll-offset="100%, 0"
    >
      <div
        className="sticky top-0 h-[100dvh] w-full flex items-center overflow-hidden"
        data-scroll
        data-scroll-sticky
        data-scroll-target="#membership-sticky-target"
      >
        <div className="membership-background absolute inset-0 z-0">
          <Image
            src="/images/membership.png"
            alt="Man on stationary bike in a suit"
            layout="fill"
            objectFit="cover"
            quality={90}
            priority
            className="absolute inset-0 z-0"
            style={{
              transform: `scale(calc(1 + 0.1 * var(--membership-progress)))`,
              transition: "transform 0.1s ease",
            }}
          />
        </div>

        <div className="absolute inset-0 bg-black/30 z-10"></div>

        <div
          className="relative z-20 flex flex-col w-full h-full justify-center
                   px-8 lg:px-[17rem]"
        >
          <h2
            className="animate font-h1 text-[6vw] md:text-[5rem] lg:text-[6rem] leading-none mb-4
                     text-left w-full"
            data-scroll
            data-scroll-repeat
          >
            Miami's Only <br />
            Social Wellness Club
          </h2>

          <div
            className="mt-8 flex items-center self-start h-[3.75rem] animate"
            data-scroll
            data-scroll-repeat
          >
            <span className="font-body-text relative mr-[1.1rem] text-[4rem] leading-none">
              (
            </span>
            <button
              onClick={openWaitlistModal}
              className="nav-link text-[20px] uppercase tracking-[0.02em]
                         transition-colors duration-300 hover:text-gray-300"
            >
              Click to join the waiting list
            </button>
            <span className="font-body-text relative ml-[1.1rem] text-[4rem] leading-none">
              )
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Membership;
