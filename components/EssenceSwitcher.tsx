'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { createPinnedSection } from '@/lib/scrollHelpers';

export default function EssenceSwitcher() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLDivElement>(null);
  const logoContainerRef = useRef<HTMLDivElement>(null);
  const wellTextRef = useRef<HTMLSpanElement>(null);
  const societyTextRef = useRef<HTMLSpanElement>(null);
  const essenceContainerRef = useRef<HTMLDivElement>(null);
  const essenceTextRef = useRef<HTMLDivElement>(null);
  const bodyTextRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const timeline = createPinnedSection(sectionRef.current, '150vh', (tl) => {
      // First 0-33%: Continue to shrink video in parentheses 
      // and prepare for transition to "OUR ESSENCE"
      tl.to(videoRef.current, {
        opacity: 0,
        scale: 0,
        duration: 0.33
      }, 0);
      
      // Make sure elements start in the right position (matching end of HeroVideo)
      gsap.set([wellTextRef.current, societyTextRef.current], {
        x: (i) => i === 0 ? '-5vw' : '5vw'
      });
      
      gsap.set(essenceContainerRef.current, {
        width: '240px',
        opacity: 1
      });
      
      // Second 33-55%: Reveal "OUR ESSENCE" text
      tl.fromTo(essenceTextRef.current, 
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.22 },
        0.33
      );
      
      // Final 55-100%: Fade in body text
      tl.fromTo(bodyTextRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.45 },
        0.55
      );
    });

    return () => {
      timeline.scrollTrigger?.kill();
      timeline.kill();
    };
  }, []);

  return (
    <section ref={sectionRef} id="essence" className="relative h-screen w-full overflow-hidden bg-grey">
      {/* Video container that fades out */}
      <div 
        ref={videoRef} 
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-[70vh] w-[240px] h-[64px] rounded-[100px] overflow-hidden scale-[0.12] z-10"
      >
        <div className="relative w-full h-full">
          <iframe 
            src="https://player.vimeo.com/video/1077372009?h=08f5193e23&autoplay=1&loop=1&background=1&muted=1" 
            className="absolute w-full h-full object-cover"
            allow="autoplay; fullscreen; picture-in-picture" 
            loading="eager"
            title="Essence video"
          ></iframe>
        </div>
      </div>
      
      {/* Logo container continuing from HeroVideo */}
      <div 
        ref={logoContainerRef} 
        className="absolute top-[30vh] left-1/2 transform -translate-x-1/2 z-20 flex items-center whitespace-nowrap"
      >
        <span ref={wellTextRef} className="font-condensed text-[64px] font-light text-black translate-x-[-5vw]">Well</span>
        
        <div 
          ref={essenceContainerRef}
          className="w-[240px] h-[64px] mx-2 relative"
        >
          <span className="font-condensed text-[64px] font-light text-black absolute left-0">(</span>
          <div 
            ref={essenceTextRef}
            className="absolute inset-0 flex items-center justify-center"
          >
            <h2 className="font-din text-[24px] font-medium text-black uppercase tracking-wider">
              Our Essence
            </h2>
          </div>
          <span className="font-condensed text-[64px] font-light text-black absolute right-0">)</span>
        </div>
        
        <span ref={societyTextRef} className="font-condensed text-[64px] font-light text-black translate-x-[5vw]">Society</span>
        <sup className="text-sm font-light align-super ml-1">TM</sup>
      </div>
      
      {/* Body text */}
      <div className="absolute bottom-[20%] left-1/2 transform -translate-x-1/2 w-[80%] max-w-3xl z-10">
        <p 
          ref={bodyTextRef} 
          className="text-black body-text text-center opacity-0"
        >
          The Well Society is a private sanctuary designed for those who seek the highest standards in health, wellness, and lifestyle. We blend cutting-edge medical science with luxurious experiences, creating an exclusive environment where longevity meets luxury.
        </p>
      </div>
    </section>
  );
} 