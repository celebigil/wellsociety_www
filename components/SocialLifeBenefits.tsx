'use client';

import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { TextPlugin } from 'gsap/TextPlugin';
import { createSnapSection } from '@/lib/scrollHelpers';

gsap.registerPlugin(TextPlugin);

const benefits = [
  { 
    id: 1, 
    title: 'Exclusive Events', 
    description: 'Access members-only galas, art viewings, and wellness retreats at prestigious locations worldwide.' 
  },
  { 
    id: 2, 
    title: 'Thought Leadership', 
    description: 'Intimate seminars with pioneering researchers and visionaries at the forefront of longevity science.' 
  },
  { 
    id: 3, 
    title: 'Curated Connections', 
    description: 'Thoughtfully facilitated introductions to fellow members with aligned interests and complementary expertise.' 
  },
  { 
    id: 4, 
    title: 'Global Network', 
    description: 'Reciprocal privileges with select partner clubs and wellness facilities in major cities around the world.' 
  },
];

export default function SocialLifeBenefits() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const numberRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!sectionRef.current) return;

    const timeline = createSnapSection(sectionRef.current, benefits.length, (tl) => {
      // Image pans right as we scroll
      tl.fromTo(imageRef.current,
        { x: '0%' },
        { x: '25%', duration: 1 },
        0
      );
      
      // Blue panel slides in from right on start
      tl.fromTo(panelRef.current,
        { x: '100%' },
        { x: '0%', duration: 0.3 },
        0
      );
      
      // For each benefit step
      benefits.forEach((_, index) => {
        const position = index / benefits.length;
        
        // Reset all items
        if (index > 0) {
          tl.set(contentRefs.current, {
            opacity: 0,
            x: -20,
          }, position);
        }
        
        // Animate the current item in
        tl.to(contentRefs.current[index], {
          opacity: 1,
          x: 0,
          duration: 0.3,
          onStart: () => setActiveIndex(index),
        }, position);
        
        // Count up the number
        tl.to(numberRefs.current[index], {
          text: {
            value: (index + 1).toString().padStart(2, '0'),
            delimiter: ''
          },
          duration: 0.8,
          ease: 'power2.inOut'
        }, position);
      });
    });

    return () => {
      timeline.scrollTrigger?.kill();
      timeline.kill();
    };
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="relative h-screen w-full overflow-hidden bg-black"
    >
      {/* Image side - left side */}
      <div className="absolute inset-y-0 left-0 w-1/2 h-full overflow-hidden">
        <img 
          ref={imageRef}
          src="/images/ws-3.png" 
          alt="Social Life at Well Society" 
          className="absolute h-full w-auto max-w-none object-cover"
          style={{ objectPosition: 'left center' }}
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>
      
      {/* Content side - blue panel on right */}
      <div 
        ref={panelRef}
        className="absolute inset-y-0 right-0 w-1/2 bg-blue px-12 py-20 flex flex-col justify-center"
      >
        <h3 className="font-condensed text-[40px] text-white mb-12">
          Member Benefits
        </h3>
        
        {benefits.map((benefit, index) => (
          <div 
            key={benefit.id}
            ref={(el: HTMLDivElement | null) => {
              contentRefs.current[index] = el;
              return undefined;
            }}
            className={`mb-10 transition-opacity duration-300 ${activeIndex === index ? 'opacity-100' : 'opacity-0'}`}
          >
            <div className="flex items-center mb-4">
              <span 
                ref={(el: HTMLSpanElement | null) => {
                  numberRefs.current[index] = el;
                  return undefined;
                }}
                className="font-din text-gold text-[32px] mr-4 w-12 font-medium"
              >
                00
              </span>
              <h4 className="font-condensed text-[32px] text-white">
                {benefit.title}
              </h4>
            </div>
            <p className="body-text ml-16">
              {benefit.description}
            </p>
          </div>
        ))}
        
        <div className="mt-auto flex justify-end">
          <div className="font-din text-gold">
            {activeIndex + 1} / {benefits.length}
          </div>
        </div>
      </div>
    </section>
  );
} 