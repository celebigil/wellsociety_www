'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function ExperienceStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    // Create a timeline for the content section
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      }
    });

    // Continue background parallax effect
    gsap.to(bgRef.current, {
      backgroundPositionY: '30%',
      ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      }
    });

    // Fade in content as we scroll
    timeline.fromTo(titleRef.current, {
      opacity: 0,
      x: 50
    }, {
      opacity: 1,
      x: 0,
      duration: 0.4
    }, 0);

    timeline.fromTo(textRef.current, {
      opacity: 0,
      x: 50
    }, {
      opacity: 1,
      x: 0,
      duration: 0.4
    }, 0.2);

    return () => {
      timeline.scrollTrigger?.kill();
    };
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="relative min-h-[70vh] w-full py-24 overflow-hidden"
    >
      {/* Background with same image as tagline */}
      <div 
        ref={bgRef}
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ 
          backgroundImage: 'url(/images/ws-1.jpg)',
          backgroundAttachment: 'fixed'
        }}
      ></div>
      
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/30 z-10"></div>
      
      <div className="container mx-auto px-6 relative z-20">
        <div className="flex flex-col md:flex-row justify-end items-center md:items-start h-full">
          <div 
            ref={contentRef}
            className="w-full md:w-1/2 md:pl-12 mt-8 md:mt-0"
          >
            <h2 
              ref={titleRef}
              className="font-condensed text-[64px] font-light text-white mb-8 text-right"
            >
              Habitant tincid matt
              <br />
              a venenatis enim alp
            </h2>
            
            <p 
              ref={textRef}
              className="font-body text-[20px] leading-[30px] font-normal text-white text-right"
            >
              Magna varius viverra lorem tincidunt tortor in malesuada. Quis id blandit ut risus posuere nullam. 
              Pellentesque malesuada volutpat nunc arcu. Magna non posuere euismod massa mollis fusce magna orci. 
              Vel rutrum ultrices egestas sociis.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
} 