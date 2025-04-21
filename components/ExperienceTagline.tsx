'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function ExperienceTagline() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const textContainerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const leftParenRef = useRef<HTMLSpanElement>(null);
  const rightParenRef = useRef<HTMLSpanElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    // Create a timeline for the experience section
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=300vh', // 300vh height for the whole experience section
        pin: true,
        scrub: true,
      }
    });

    // Initial states
    gsap.set(contentRef.current, { opacity: 0, x: 100 });
    gsap.set(titleRef.current, { opacity: 0 });
    gsap.set(paragraphRef.current, { opacity: 0 });

    // Phase 1 (0-25%): Background parallax effect starts showing the woman
    timeline.fromTo(bgRef.current, 
      { backgroundPositionY: '0%' },
      { backgroundPositionY: '40%', ease: 'none', duration: 0.25 },
      0
    );
    
    // Phase 2 (25-50%): Fade out the title text and parentheses
    timeline.to([textRef.current, leftParenRef.current, rightParenRef.current], {
      opacity: 0,
      y: -50,
      duration: 0.25,
      stagger: 0.05
    }, 0.25);
    
    // Phase 3 (50-75%): Reveal the title
    timeline.to(contentRef.current, {
      opacity: 1,
      x: 0,
      duration: 0.25
    }, 0.5);
    
    timeline.to(titleRef.current, {
      opacity: 1,
      duration: 0.25
    }, 0.5);
    
    // Phase 4 (75-100%): Reveal the paragraph
    timeline.to(paragraphRef.current, {
      opacity: 1,
      duration: 0.25
    }, 0.75);
    
    // Continue background parallax throughout
    timeline.to(bgRef.current, 
      { backgroundPositionY: '100%', ease: 'none', duration: 0.5 },
      0.5
    );

    return () => {
      timeline.scrollTrigger?.kill();
      timeline.kill();
    };
  }, []);

  return (
    <section 
      ref={sectionRef} 
      id="experience" 
      className="relative h-screen w-full overflow-hidden"
    >
      {/* Fixed background image with parallax */}
      <div 
        ref={bgRef}
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ 
          backgroundImage: 'url(/images/ws-1.jpg)',
          backgroundAttachment: 'fixed'
        }}
      ></div>
      
      {/* Semi-transparent overlay */}
      <div className="absolute inset-0 bg-black/30 z-10"></div>
      
      {/* Centered tagline with parentheses */}
      <div 
        ref={textContainerRef}
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center z-20 flex items-center justify-center"
      >
        <span 
          ref={leftParenRef}
          className="font-condensed text-[120px] leading-[1] font-light text-white mr-4"
        >(</span>
        
        <div 
          ref={textRef} 
          className="max-w-lg"
        >
          <h2 className="font-condensed text-[64px] font-light text-white leading-tight text-center">
            Your key to longevity
            <br />
            lies inside our walls
          </h2>
        </div>
        
        <span 
          ref={rightParenRef}
          className="font-condensed text-[120px] leading-[1] font-light text-white ml-4"
        >)</span>
      </div>
      
      {/* Content that appears on scroll */}
      <div 
        ref={contentRef}
        className="absolute top-1/2 transform -translate-y-1/2 right-[10%] z-20 w-full max-w-xl opacity-0"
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
          ref={paragraphRef}
          className="font-body text-[20px] leading-[30px] font-normal text-white text-right"
        >
          Magna varius viverra lorem tincidunt tortor in malesuada. Quis id blandit ut risus posuere nullam. 
          Pellentesque malesuada volutpat nunc arcu. Magna non posuere euismod massa mollis fusce magna orci. 
          Vel rutrum ultrices egestas sociis.
        </p>
      </div>
    </section>
  );
} 