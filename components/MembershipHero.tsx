'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { createScrollingSection } from '@/lib/scrollHelpers';

export default function MembershipHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const timeline = createScrollingSection(
      sectionRef.current, 
      'top bottom-=20%', 
      'bottom top+=30%', 
      (tl) => {
        // Background fade in
        tl.fromTo(sectionRef.current,
          { backgroundColor: '#1c2375', opacity: 0.8 },
          { opacity: 1, duration: 0.5 },
          0
        );
        
        // Container slides up with easeOutBack
        tl.fromTo(containerRef.current,
          { y: '10vh' },
          { y: 0, duration: 0.5, ease: 'power2.out' },
          0
        );
        
        // Text elements slow fade
        tl.fromTo(headlineRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
          0.2
        );
        
        // Image slow fade in
        tl.fromTo(imageRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 1, ease: 'power2.out' },
          0.3
        );
        
        // CTA button fade in
        tl.fromTo(ctaRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
          0.5
        );
      }
    );

    return () => {
      timeline.scrollTrigger?.kill();
      timeline.kill();
    };
  }, []);

  return (
    <section 
      ref={sectionRef} 
      id="membership" 
      className="relative h-[150vh] w-full bg-[#1c2375] overflow-hidden flex items-center"
    >
      <div 
        ref={containerRef}
        className="container mx-auto px-6 relative z-10 flex flex-col items-center"
      >
        {/* Content */}
        <div className="w-full max-w-2xl mx-auto">
          <h1 
            ref={headlineRef}
            className="font-condensed text-[64px] lg:text-[80px] text-white text-center leading-tight mb-20"
          >
            Miami's Only<br/>
            Social Wellness Club
          </h1>
        </div>
        
        {/* Woman Image - Full width as background */}
        <div className="absolute top-0 right-0 h-full w-1/2 overflow-hidden flex items-center justify-center">
          <img 
            ref={imageRef}
            src="/images/ws-2.png" 
            alt="Well Society Member" 
            className="h-auto max-h-[90%] w-auto object-contain"
          />
        </div>
        
        {/* CTA Button */}
        <div 
          ref={ctaRef}
          className="mt-auto mb-20"
        >
          <div className="text-white text-center font-din text-[30px] font-medium leading-[130%] tracking-[0.6px] flex items-center">
            <span className="mr-3">(</span>
            CLICK TO JOIN THE WAITING LIST
            <span className="ml-3">)</span>
          </div>
        </div>
      </div>
    </section>
  );
} 