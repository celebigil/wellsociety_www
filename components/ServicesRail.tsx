'use client';

import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const services = [
  { id: 'hyperbaric', name: 'HYPERBARIC' },
  { id: 'iv', name: 'IV THERAPY' },
  { id: 'cryo', name: 'CRYOTHERAPY' },
  { id: 'vo2max', name: 'VO2 MAX' },
  { id: 'diagnostics', name: 'DIAGNOSTICS' },
  { id: 'peptide', name: 'PEPTIDE THERAPY' },
  { id: 'redlight', name: 'RED LIGHT THERAPY' },
];

export default function ServicesRail() {
  const sectionRef = useRef<HTMLElement>(null);
  const logoContainerRef = useRef<HTMLDivElement>(null);
  const wellTextRef = useRef<HTMLSpanElement>(null);
  const societyTextRef = useRef<HTMLSpanElement>(null);
  const serviceItemsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!sectionRef.current) return;

    // Create ScrollTrigger for the section
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=300vh', // Increased to 300vh height for the whole services section
        pin: true,
        scrub: true,
        snap: {
          snapTo: services.map((_, i) => i / (services.length - 1)),
          duration: { min: 0.2, max: 0.4 },
          delay: 0.1,
        },
      }
    });

    // Set initial state for all service items
    gsap.set(serviceItemsRef.current, {
      opacity: 0.4,
      y: 20,
      filter: 'blur(2px)',
    });

    // Set initial active state
    gsap.set(serviceItemsRef.current[0], {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
    });

    // Create animations for each service, adjusted for 300vh total scroll
    services.forEach((_, index) => {
      // Calculate progress point to distribute evenly across 300vh scroll space
      const progress = index / (services.length - 1);
      
      // Reset all items
      timeline.to(serviceItemsRef.current, {
        opacity: 0.4,
        y: 20,
        filter: 'blur(2px)',
        duration: 0.2,
      }, progress);
      
      // Activate current item
      timeline.to(serviceItemsRef.current[index], {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.2,
        onStart: () => setActiveIndex(index),
      }, progress);
    });

    return () => {
      timeline.scrollTrigger?.kill();
      timeline.kill();
    };
  }, []);

  return (
    <section 
      ref={sectionRef} 
      id="services" 
      className="relative h-screen w-full overflow-hidden bg-blue"
    >
      {/* Logo with services */}
      <div 
        ref={logoContainerRef} 
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 flex items-center justify-center"
      >
        <span 
          ref={wellTextRef} 
          className="font-condensed text-[84px] leading-[1] font-light text-white"
        >
          Well
        </span>
        
        <div className="relative mx-4 h-[300px] flex items-center justify-center">
          <span className="font-condensed text-[84px] leading-[1] font-light text-white absolute left-0">(</span>
          
          <div className="text-center flex flex-col items-center justify-center h-full w-[300px] px-10">
            {services.map((service, index) => (
              <span
                key={service.id}
                ref={(el) => {
                  serviceItemsRef.current[index] = el;
                }}
                className={`font-din text-[28px] absolute transition-opacity duration-300 uppercase tracking-wide text-white ${
                  activeIndex === index ? "opacity-100" : "opacity-40"
                }`}
              >
                {service.name}
              </span>
            ))}
          </div>
          
          <span className="font-condensed text-[84px] leading-[1] font-light text-white absolute right-0">)</span>
        </div>
        
        <span 
          ref={societyTextRef} 
          className="font-condensed text-[84px] leading-[1] font-light text-white"
        >
          Society
        </span>
        <sup className="text-sm font-light align-super ml-1 text-white">TM</sup>
      </div>
      
      {/* Progress counter at bottom */}
      <div className="absolute bottom-10 left-0 right-0 text-center z-30">
        <p className="font-din text-[16px] text-white/70">
          {String(activeIndex + 1).padStart(2, '0')}/{String(services.length).padStart(2, '0')}
        </p>
      </div>
    </section>
  );
} 