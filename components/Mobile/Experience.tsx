'use client';

import { useLocomotiveScroll } from '@/context/LocomotiveScrollContext';
import Image from 'next/image';
import { useEffect, useRef } from 'react';

const Experience = () => {
  const stickyContentRef = useRef<HTMLDivElement>(null);
  const initialContentRef = useRef<HTMLDivElement>(null);
  const detailContentRef = useRef<HTMLDivElement>(null);
  const { scroll } = useLocomotiveScroll();

  useEffect(() => {
    if (!scroll || !initialContentRef.current || !detailContentRef.current) {
      return;
    }

    const initialDiv = initialContentRef.current;
    const detailDiv = detailContentRef.current;

    document.documentElement.style.setProperty('--mobile-experience-progress', '0');
    initialDiv.style.opacity = '1';
    detailDiv.style.opacity = '0';

    const handleScroll = (args: any) => {
      if (
        !args ||
        !args.currentElements ||
        typeof args.currentElements['mobile-experience'] !== 'object'
      ) {
        return;
      }

      const rawProgress = args.currentElements['mobile-experience'].progress;
      const stickyProgress = Math.min(1, Math.max(0, rawProgress / 0.4));

      document.documentElement.style.setProperty(
        '--mobile-experience-progress',
        stickyProgress.toString()
      );

      const initialOpacity = 1 - stickyProgress * 1.5;
      initialDiv.style.opacity = `${Math.max(0, initialOpacity)}`;

      const detailOpacity = (stickyProgress - 0.3) * 2;
      detailDiv.style.opacity = `${Math.min(1, Math.max(0, detailOpacity))}`;
    };

    scroll.on('scroll', handleScroll);
    setTimeout(() => scroll?.update(), 500);

    return () => {
      scroll?.off('scroll', handleScroll);
      if (initialContentRef.current) {
        initialContentRef.current.style.opacity = '1';
      }
      if (detailContentRef.current) {
        detailContentRef.current.style.opacity = '0';
      }
    };
  }, [scroll]);

  return (
    <div
      className="h-[250dvh] w-full relative"
      id="mobile-experience-sticky-target"
      data-scroll
      data-scroll-id="mobile-experience"
      data-scroll-repeat
      data-scroll-offset="100%, 0"
    >
      <div
        ref={stickyContentRef}
        className="sticky top-0 h-dvh w-full overflow-hidden"
        data-scroll
        data-scroll-sticky
        data-scroll-target="#mobile-experience-sticky-target"
      >
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/ws-1.jpg"
            alt="Well Society Experience"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Content */}
        <div className="relative z-10 w-full h-full flex flex-col justify-center items-center">
          <div
            ref={initialContentRef}
            className="text-center px-6 mobile-experience-initial-content animate"
            data-scroll
            style={{
              willChange: 'transform, opacity',
              transform: 'translateY(calc(var(--mobile-experience-progress, 0) * -75%))',
            }}
          >
            <h2 className="text-[18px] font-condensed font-light mb-14 text-black">Experience</h2>

            <div className="text-center max-w-2xl h-[10rem]">
              <p className="text-black flex items-center font-condensed justify-center">
                <span className="mr-2 text-[48px] leading-none">(</span>
                <span className="text-black leading-none text-[24px]">
                  Your key to longevity lies inside our walls
                </span>
                <span className="ml-2 text-[48px] leading-none">)</span>
              </p>
            </div>
          </div>

          <div
            ref={detailContentRef}
            className="absolute top-0 left-0 w-full h-full flex flex-col items-center px-[6rem] pt-[22rem] pointer-events-none mobile-experience-detail-content"
            data-scroll
            style={{
              willChange: 'transform, opacity',
              transform: 'translateY(calc((1 - var(--mobile-experience-progress, 0)) * 50%))',
            }}
          >
            <div className="text-right">
              <h2 className="text-[18px] font-condensed mb-16 text-black">Experience</h2>
              <h3 className="text-black font-condensed text-[32px] mb-20 leading-none">
                Habitant tincid matt a<br />
                venentis enim alp
              </h3>
              <p className="text-black text-[18px] font-body">
                Magna varius viverra lorem tincidunt tortor in malesuada. Quis id blandit ut risus
                posuere nullam. Pellentesque malesuada volutpat nunc arcu. Magna non posuere euismod
                massa mollis fusce magna orci. Vel rutrum ultrices egestas sociis.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experience;
