'use client';

import { useLocomotiveScroll } from '@/context/LocomotiveScrollContext';
import { useModal } from '@/context/ModalContext';
import { useIsMobile } from '@/hooks/useIsMobile';
import Image from 'next/image';
import { useEffect } from 'react';

const Membership = () => {
  const { scroll } = useLocomotiveScroll();
  const { openWaitlistModal } = useModal();
  const isMobile = useIsMobile();

  useEffect(() => {
    if (!scroll) {
      return;
    }

    document.documentElement.style.setProperty('--membership-progress', '0');

    const handleScroll = (args: any) => {
      if (!args || !args.currentElements) {
        return;
      }

      if (typeof args.currentElements['membership-section'] === 'object') {
        const rawProgress = args.currentElements['membership-section'].progress;
        const adjustedProgress = Math.min(rawProgress / 0.5, 1);

        document.documentElement.style.setProperty(
          '--membership-progress',
          adjustedProgress.toString()
        );
      }
    };

    scroll.on('scroll', handleScroll);

    setTimeout(() => {
      if (scroll) {
        scroll.update();
      }
    }, 1000);

    return () => {
      scroll?.off('scroll', handleScroll);
      document.documentElement.style.removeProperty('--membership-progress');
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
            className="absolute inset-0 z-0 object-right lg:object-left"
            style={{
              transform: `scale(calc(1 + 0.1 * var(--membership-progress)))`,
              transition: 'transform 0.1s ease',
            }}
          />
        </div>

        <div className="absolute inset-0 bg-black/30 z-10"></div>

        <div className="relative z-20 flex flex-col w-full h-full justify-center px-[4rem] lg:px-[17rem]">
          <h2 className="animate font-h2 mb-[8rem]" data-scroll data-scroll-repeat>
            Miami's Only <br />
            Social Wellness Club
          </h2>

          <div className="flex items-center lg:mt-[2rem] animate" data-scroll>
            {isMobile ? (
              <div className="flex items-center justify-center">
                <button
                  onClick={openWaitlistModal}
                  className="text-white flex items-center font-condensed"
                >
                  <span className="mr-2 text-[48px] leading-none">(</span>
                  <span className="text-white leading-none font-din tracking-[0.02em] text-[16px] uppercase">
                    CLICK TO JOIN THE WAITING LIST
                  </span>
                  <span className="ml-2 text-[48px] leading-none">)</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center animate overflow-hidden group">
                <span className="font-condensed relative mr-[1.1rem] text-[48px] lg:text-[3rem] leading-none">
                  (
                </span>
                <button
                  onClick={openWaitlistModal}
                  className="font-din text-[16px] lg:text-[18px] uppercase leading-none tracking-[0.02em] duration-700 lg:group-hover:-translate-y-[27px] lg:h-[27px]"
                >
                  <span className="block leading-normal">Click to join the waiting list</span>
                  <span className="block leading-normal">Click to join the waiting list</span>
                </button>
                <span className="font-condensed relative ml-[1.1rem] text-[48px] lg:text-[3rem] leading-none">
                  )
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Membership;
