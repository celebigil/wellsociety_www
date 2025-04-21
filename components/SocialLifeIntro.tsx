'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { createScrollingSection } from '@/lib/scrollHelpers';

// Benefits array for the sidebar
const benefits = [
  { 
    id: '01', 
    text: 'Boosts the production of collagen and elastin'
  },
  { 
    id: '02', 
    text: 'Reduces fine lines and improves skin texture'
  },
  { 
    id: '03', 
    text: 'Enhances skin barrier function, keeping your skin hydrated'
  },
  { 
    id: '04', 
    text: 'Protects against free radicals'
  },
];

export default function SocialLifeIntro() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const blueBarRef = useRef<HTMLDivElement>(null);
  const benefitRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=300vh',
        pin: true,
        scrub: 1,
        anticipatePin: 1,
      }
    });

    // Initial state
    tl.set(blueBarRef.current, { xPercent: 100 });
    tl.set(benefitRefs.current, { opacity: 0, y: 20 });

    // Phase 1: Headline and initial image (0-25%)
    tl.fromTo(imageRef.current,
      { filter: 'blur(5px)', scale: 1.05, opacity: 1 },
      { filter: 'blur(3px)', scale: 1, duration: 0.3 },
      0
    );
    
    tl.fromTo([headlineRef.current, paragraphRef.current],
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.3, stagger: 0.1 },
      0.1
    );

    // Phase 2: Background snaps to the right and blue panel appears (25-50%)
    tl.to(imageRef.current, {
      x: '-50%', 
      duration: 0.5
    }, 0.25);
    
    tl.to([headlineRef.current, paragraphRef.current], {
      opacity: 0,
      duration: 0.2
    }, 0.25);
    
    tl.to(blueBarRef.current, {
      xPercent: 0,
      duration: 0.5
    }, 0.3);

    // Phase 3: Benefits appear one by one (50-100%)
    benefits.forEach((_, index) => {
      const startPos = 0.5 + (index * 0.125);
      tl.to(benefitRefs.current[index], {
        opacity: 1,
        y: 0,
        duration: 0.2
      }, startPos);
    });

    return () => {
      if (tl.scrollTrigger) tl.scrollTrigger.kill();
      tl.kill();
    };
  }, []);

  return (
    <section 
      ref={sectionRef} 
      id="socialLife" 
      className="relative h-screen w-full overflow-hidden"
    >
      {/* Background image - initially full width */}
      <div 
        ref={imageRef}
        className="absolute inset-0 w-full h-full"
      >
        <img 
          src="/images/ws-3.png"
          alt="Social Life" 
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/50"></div>
      </div>
      
      {/* Initial center content */}
      <div className="relative z-10 h-full w-full flex flex-col items-center justify-center">
        <div className="max-w-xl mx-auto px-8 text-center">
          <h2 
            ref={headlineRef}
            className="font-condensed text-[54px] leading-[1.1] text-white mb-10"
          >
            What's the point of a private jet when your body's stuck in economy?
          </h2>
          <p 
            ref={paragraphRef}
            className="body-text"
          >
            Purus enim commodo venenatis leo varius. Nisi mattis integer lorem sagittis nulla ornare tempor diam 
            faucibus. Id id ultricies faucibus mattis faucibus elementum maecenas magna nunc. Et est urna 
            consectetur ac sit urna. Mi tempus convallis.
          </p>
        </div>
      </div>
      
      {/* Blue sidebar with benefits */}
      <div 
        ref={blueBarRef}
        className="absolute top-0 right-0 w-1/2 h-full bg-[#1c2375] z-20 flex flex-col justify-center items-center px-12"
      >
        {benefits.map((benefit, index) => (
          <div 
            key={benefit.id}
            ref={(el: HTMLDivElement | null) => {
              benefitRefs.current[index] = el;
              return undefined;
            }}
            className="mb-16 opacity-0 text-center"
          >
            <div className="relative flex flex-col items-center">
              {/* Parentheses with number */}
              <div className="text-white text-center mb-6">
                <div className="relative inline-flex justify-center items-center">
                  <span className="text-[80px] font-condensed mr-4">(</span>
                  <span className="text-[30px] font-din font-normal leading-[130%] tracking-[0.6px]">{benefit.id}</span>
                  <span className="text-[80px] font-condensed ml-4">)</span>
                </div>
              </div>
              
              {/* Benefit text */}
              <div className="text-white text-[20px] max-w-[280px] text-center">
                {benefit.text}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
} 