'use client';

import { gsap } from 'gsap';
import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

export interface HeroVideoVisualsHandle {
  animateToState: (index: number) => void;
}

interface HeroVideoVisualsProps {}

const HeroVideoVisuals = forwardRef<HeroVideoVisualsHandle, HeroVideoVisualsProps>((props, ref) => {
  const visualContainerRef = useRef<HTMLDivElement>(null);
  const videoContainerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const logoContainerRef = useRef<HTMLDivElement>(null);
  const wellTextRef = useRef<HTMLSpanElement>(null);
  const societyTextRef = useRef<HTMLSpanElement>(null);
  const parenthesesRef = useRef<HTMLDivElement>(null);
  const essenceTextRef = useRef<HTMLSpanElement>(null);
  const bodyTextRef = useRef<HTMLParagraphElement>(null);
  const grayBgRef = useRef<HTMLDivElement>(null);
  const tmRef = useRef<HTMLElement>(null);
  const initialTextRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  const durationPerPhase = 1;

  useEffect(() => {
    if (!visualContainerRef.current) return;

    const iframeElement = videoContainerRef.current?.querySelector('iframe') ?? null;

    if (!timelineRef.current) {
      const visualElementsRefs = [
        videoContainerRef,
        initialTextRef,
        overlayRef,
        logoContainerRef,
        wellTextRef,
        societyTextRef,
        parenthesesRef,
        essenceTextRef,
        bodyTextRef,
        grayBgRef,
        tmRef,
      ];
      if (visualElementsRefs.some(ref => !ref.current)) {
        console.error('HeroVideoVisuals: One or more visual element refs not found.');
        return;
      }

      const timeline = gsap.timeline({ paused: true });

      const parenChars = parenthesesRef.current
        ? Array.from(parenthesesRef.current.children).filter(
            el => el.tagName === 'SPAN' && (el.textContent === '(' || el.textContent === ')')
          )
        : [];

      gsap.set(videoContainerRef.current, {
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        opacity: 1,
        clipPath: 'inset(0 0 0 0 round 0)',
        zIndex: 0,
      });
      gsap.set(overlayRef.current, { opacity: 1 });
      gsap.set(logoContainerRef.current, { opacity: 0 });
      gsap.set(parenthesesRef.current, {
        position: 'absolute',
        top: '50%',
        left: '50%',
        xPercent: -50,
        yPercent: -50,
        width: '15vw',
        height: '8.85vw',
        opacity: 1,
      });
      gsap.set(societyTextRef.current, {
        position: 'absolute',
        top: '50%',
        left: '50%',
        xPercent: -50,
        yPercent: -50,
        opacity: 1,
        color: '#FFF',
      });
      gsap.set(wellTextRef.current, {
        position: 'absolute',
        top: '50%',
        left: 'auto',
        right: 'calc(50% + 7.5vw + 2vw)',
        xPercent: 0,
        yPercent: -50,
        opacity: 1,
        color: '#FFF',
      });
      gsap.set(tmRef.current, {
        position: 'absolute',
        top: '50%',
        left: 'calc(50% + 7.5vw + 0.5vw)',
        xPercent: 0,
        yPercent: -50,
        opacity: 1,
      });
      gsap.set(grayBgRef.current, { opacity: 0 });
      gsap.set(essenceTextRef.current, { opacity: 0, y: 30 });
      gsap.set(bodyTextRef.current, { opacity: 0, y: 30 });

      timeline.addLabel('state0End', 0);
      timeline.to(initialTextRef.current, { opacity: 0 }, 0);
      timeline.to(logoContainerRef.current, { opacity: 1 }, 0);

      timeline.addLabel('state1End', durationPerPhase);
      timeline.to(
        videoContainerRef.current,
        {
          top: '50%',
          left: '50%',
          xPercent: -50,
          yPercent: -50,
          width: '25vw',
          height: '8.85vw',
          clipPath: 'inset(0 round 4.425vw)',
          zIndex: 15,
        },
        0
      );
      if (iframeElement) {
        timeline.to(iframeElement, { height: '200%', minHeight: 'auto' }, 0);
      }
      timeline.to(overlayRef.current, { opacity: 0 }, 0);
      timeline.to(parenthesesRef.current, { width: 'calc(25vw + 8rem)' }, 0);
      timeline.to(wellTextRef.current, { right: '50%', xPercent: -110, color: '#000' }, 0);
      timeline.to(societyTextRef.current, { left: '50%', xPercent: 70, color: '#000' }, 0);
      timeline.to(tmRef.current, { opacity: 0 }, 0);
      timeline.to(grayBgRef.current, { opacity: 1 }, 0);
      timeline.to(parenChars, { color: '#000', stagger: 0.05 }, 0.1);
      timeline.to({}, { duration: durationPerPhase }, 0);

      timeline.addLabel('state2End', durationPerPhase * 2);
      timeline.to(videoContainerRef.current, { opacity: 0, y: '-3vh' }, durationPerPhase);
      timeline.to(essenceTextRef.current, { opacity: 1, y: 0 }, durationPerPhase + 0.1);
      timeline.to({}, { duration: durationPerPhase }, durationPerPhase);

      timeline.addLabel('state3End', durationPerPhase * 3);
      timeline.to(bodyTextRef.current, { opacity: 1, y: 0 }, durationPerPhase * 2);
      timeline.to({}, { duration: durationPerPhase }, durationPerPhase * 2);

      timeline.addLabel('state4End', durationPerPhase * 4);
      timeline.to(
        grayBgRef.current,
        {
          yPercent: -100,
          duration: durationPerPhase * 0.8,
          ease: 'power2.in',
        },
        durationPerPhase * 3
      );
      timeline.to(
        essenceTextRef.current,
        {
          opacity: 0,
          yPercent: -200,
          duration: durationPerPhase * 0.5,
          ease: 'power1.in',
        },
        durationPerPhase * 3
      );
      timeline.to(
        bodyTextRef.current,
        {
          opacity: 0,
          yPercent: -200,
          duration: durationPerPhase * 0.5,
          ease: 'power1.in',
        },
        durationPerPhase * 3 + 0.1
      );
      timeline.to(
        wellTextRef.current,
        { color: '#FFF', duration: durationPerPhase * 0.5 },
        durationPerPhase * 3
      );
      timeline.to(
        societyTextRef.current,
        { color: '#FFF', duration: durationPerPhase * 0.5 },
        durationPerPhase * 3
      );
      timeline.to(
        parenChars,
        { color: '#FFF', duration: durationPerPhase * 0.5 },
        durationPerPhase * 3
      );

      timeline.to({}, { duration: durationPerPhase }, durationPerPhase * 3);

      timelineRef.current = timeline;
    }
  }, []);

  useImperativeHandle(ref, () => ({
    animateToState: (index: number) => {
      if (timelineRef.current) {
        const targetTime =
          timelineRef.current.labels[`state${index}End`] ?? index * durationPerPhase;
        timelineRef.current.tweenTo(targetTime, {
          duration: 0.8,
          ease: 'power1.inOut',
        });
      }
    },
  }));

  return (
    <div ref={visualContainerRef} className="fixed inset-0 z-10 pointer-events-none">
      <div
        ref={grayBgRef}
        className="absolute inset-0 bg-grey z-0 opacity-0 pointer-events-auto"
      ></div>
      <div ref={overlayRef} className="absolute inset-0 bg-black/70 z-1"></div>
      <div ref={videoContainerRef} style={{ position: 'absolute', overflow: 'hidden' }}>
        <iframe
          src="https://player.vimeo.com/video/1077372009?h=08f5193e23&autoplay=1&loop=1&background=1&muted=1"
          className="absolute top-1/2 left-1/2 w-dvw h-[56.25vw] min-w-[177.77vh] min-h-[100dvh] transform translate-x-[-50%] translate-y-[-50%] pointer-events-none -z-100"
          allow="autoplay; fullscreen; picture-in-picture"
          loading="eager"
          title="Hero video"
        ></iframe>
      </div>
      <div
        ref={initialTextRef}
        className="grid place-content-center z-50 relative h-full w-full pr-[15vw]"
      >
        <h1 className="text-white text-[8.85vw] leading-none font-light">Well (Society) ™</h1>
      </div>
      <div
        ref={logoContainerRef}
        id="hero-logo-container"
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 w-full h-auto"
      >
        <span
          ref={wellTextRef}
          id="hero-well-text"
          className="font-condensed text-[8.85vw] leading-none font-light text-white absolute"
        >
          Well
        </span>
        <div
          ref={parenthesesRef}
          id="hero-parentheses-container"
          className="h-[8.85vw] w-0 opacity-0 overflow-hidden relative flex justify-center items-center z-10"
        >
          <span
            id="hero-paren-open"
            className="font-condensed text-[8.85vw] font-light text-white absolute left-0 "
          >
            (
          </span>
          <span
            ref={essenceTextRef}
            className="font-din text-[24px] font-medium tracking-wider uppercase opacity-0 text-black"
          >
            Our Essence
          </span>
          <span
            id="hero-paren-close"
            className="font-condensed text-[8.85vw] leading-none font-light text-white absolute right-0 "
          >
            )
          </span>
        </div>
        <span
          ref={societyTextRef}
          id="hero-society-text"
          className="font-condensed text-[8.85vw] leading-none font-light text-white absolute"
        >
          Society
        </span>
        <sup ref={tmRef} className="text-sm font-light align-super ml-1 text-white">
          TM
        </sup>
      </div>
      <div className="absolute bottom-[20%] left-1/2 transform -translate-x-1/2 w-[80%] max-w-3xl z-20 pointer-events-auto">
        <p
          ref={bodyTextRef}
          className="text-black body-text text-center opacity-0 translate-y-full"
        >
          The Well Society is a private sanctuary designed for those who seek the highest standards
          in health, wellness, and lifestyle. We blend cutting-edge medical science with luxurious
          experiences, creating an exclusive environment where longevity meets luxury.
        </p>
      </div>
    </div>
  );
});

export default HeroVideoVisuals;
