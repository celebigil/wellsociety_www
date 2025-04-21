'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function HeroVideo() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLDivElement>(null);
  const videoContainerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const logoContainerRef = useRef<HTMLDivElement>(null);
  const wellTextRef = useRef<HTMLSpanElement>(null);
  const societyTextRef = useRef<HTMLSpanElement>(null);
  const parenthesesRef = useRef<HTMLDivElement>(null);
  const essenceTextRef = useRef<HTMLSpanElement>(null);
  const bodyTextRef = useRef<HTMLParagraphElement>(null);
  const grayBgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    // Create a single ScrollTrigger for the entire hero section
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=300vh', // Increased to 300vh height for the whole animation sequence
        pin: true,
        scrub: true,
      }
    });

    // Initial state
    gsap.set(parenthesesRef.current, { width: 0, opacity: 0 });
    gsap.set(grayBgRef.current, { opacity: 0 });
    gsap.set(essenceTextRef.current, { opacity: 0 });
    
    // Adjust animation points to spread across 300vh
    
    // First phase (0-15%): Move logo elements to prepare for video in parentheses
    timeline.to([wellTextRef.current, societyTextRef.current], {
      x: (i) => i === 0 ? '-5vw' : '5vw',
      duration: 0.15,
    }, 0);
    
    timeline.to(logoContainerRef.current, {
      y: '-15vh',
      duration: 0.15,
    }, 0);

    // Show parentheses
    timeline.to(parenthesesRef.current, {
      width: '240px',
      opacity: 1,
      duration: 0.15,
    }, 0);
    
    // Shrink video to fit in parentheses
    timeline.to(videoContainerRef.current, {
      scale: 0.12,
      width: '240px',
      height: '64px',
      borderRadius: '100px',
      duration: 0.15,
    }, 0);
    
    // Second phase (15-35%): Start transitioning to gray bg
    timeline.to(grayBgRef.current, {
      opacity: 1,
      duration: 0.2,
    }, 0.15);
    
    // Change text color to black as gray bg appears
    timeline.to([wellTextRef.current, societyTextRef.current], {
      color: '#000',
      duration: 0.2,
    }, 0.15);
    
    // Fade out the video
    timeline.to(videoContainerRef.current, {
      opacity: 0,
      duration: 0.2,
    }, 0.35);
    
    // Third phase (35-60%): Show "OUR ESSENCE" text
    timeline.to(essenceTextRef.current, {
      opacity: 1,
      duration: 0.25,
    }, 0.35);
    
    // Fourth phase (60-100%): Show body text
    timeline.to(bodyTextRef.current, {
      opacity: 1,
      y: 0,
      duration: 0.4,
    }, 0.6);

    return () => {
      timeline.scrollTrigger?.kill();
      timeline.kill();
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative h-screen w-full overflow-hidden">
      {/* Video background */}
      <div ref={videoRef} className="absolute inset-0 z-0">
        <div className="relative w-full h-full">
          <iframe 
            src="https://player.vimeo.com/video/1077372009?h=08f5193e23&autoplay=1&loop=1&background=1&muted=1" 
            className="absolute w-full h-full object-cover"
            allow="autoplay; fullscreen; picture-in-picture" 
            loading="eager"
            title="Hero video"
          ></iframe>
        </div>
      </div>
      
      {/* Gray background that fades in */}
      <div 
        ref={grayBgRef}
        className="absolute inset-0 bg-grey z-5 opacity-0"
      ></div>
      
      {/* Dark overlay */}
      <div 
        ref={overlayRef} 
        className="absolute inset-0 bg-black/70 z-10"
      ></div>
      
      {/* Video container that shrinks into parentheses */}
      <div
        ref={videoContainerRef}
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full overflow-hidden z-15"
      >
        <iframe 
          src="https://player.vimeo.com/video/1077372009?h=08f5193e23&autoplay=1&loop=1&background=1&muted=1" 
          className="absolute w-full h-full object-cover"
          allow="autoplay; fullscreen; picture-in-picture" 
          loading="eager"
          title="Parentheses video"
        ></iframe>
      </div>
      
      {/* Logo */}
      <div 
        ref={logoContainerRef} 
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 flex items-center whitespace-nowrap"
      >
        <span ref={wellTextRef} className="font-condensed text-[64px] font-light text-white">Well</span>
        
        <div 
          ref={parenthesesRef}
          className="w-0 h-[64px] mx-2 opacity-0 overflow-hidden relative flex justify-center items-center"
        >
          <span className="font-condensed text-[64px] font-light text-white absolute left-0">(</span>
          <span 
            ref={essenceTextRef} 
            className="font-din text-[24px] font-medium tracking-wider uppercase opacity-0 text-black"
          >
            Our Essence
          </span>
          <span className="font-condensed text-[64px] font-light text-white absolute right-0">)</span>
        </div>
        
        <span ref={societyTextRef} className="font-condensed text-[64px] font-light text-white">Society</span>
        <sup className="text-sm font-light align-super ml-1">TM</sup>
      </div>
      
      {/* Body text */}
      <div className="absolute bottom-[20%] left-1/2 transform -translate-x-1/2 w-[80%] max-w-3xl z-20">
        <p 
          ref={bodyTextRef} 
          className="text-black body-text text-center opacity-0 translate-y-8"
        >
          The Well Society is a private sanctuary designed for those who seek the highest standards in health, wellness, and lifestyle. We blend cutting-edge medical science with luxurious experiences, creating an exclusive environment where longevity meets luxury.
        </p>
      </div>
    </section>
  );
} 