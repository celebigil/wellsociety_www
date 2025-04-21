'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { createScrollingSection } from '@/lib/scrollHelpers';

export default function ConciergeForm() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const timeline = createScrollingSection(
      sectionRef.current, 
      'top bottom-=20%', 
      'bottom top+=20%', 
      (tl) => {
        // Animate background color fade in
        tl.fromTo(bgRef.current,
          { opacity: 0.8 },
          { opacity: 1, duration: 0.4 },
          0
        );
        
        // Animate video scaling and blur
        tl.fromTo(videoRef.current,
          { scale: 0.9, filter: 'blur(8px)' },
          { scale: 1, filter: 'blur(0px)', duration: 0.6 },
          0
        );
        
        // Animate content fade in slightly after
        tl.fromTo(contentRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.4 },
          0.3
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
      id="concierge" 
      className="relative min-h-[60vh] w-full py-24 overflow-hidden"
    >
      {/* Blue background */}
      <div 
        ref={bgRef}
        className="absolute inset-0 bg-blue z-0"
      ></div>
      
      {/* Video with blend mode */}
      <div 
        ref={videoRef}
        className="absolute inset-0 z-10"
        style={{ mixBlendMode: 'luminosity' }}
      >
        <iframe 
          src="https://player.vimeo.com/video/1077375229?h=8c174c993e&autoplay=1&loop=1&background=1&muted=1" 
          className="absolute w-full h-full object-cover"
          allow="autoplay; fullscreen; picture-in-picture" 
          loading="eager"
          title="Concierge video"
        ></iframe>
      </div>
      
      <div 
        ref={contentRef}
        className="container mx-auto px-6 relative z-20 max-w-4xl"
      >
        <h3 className="font-condensed text-[48px] text-white text-center mb-8">
          Personalized Concierge
        </h3>
        
        <p className="body-text text-center mb-12 max-w-2xl mx-auto">
          Our dedicated concierge team is available around the clock to accommodate your every need. 
          Whether it's scheduling a specialized treatment, arranging transportation, or securing 
          reservations at exclusive venues, we're here to ensure your experience is effortless.
        </p>
        
        <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <input 
              type="text" 
              placeholder="Your Name" 
              className="w-full bg-white/10 border border-white/20 rounded-lg px-6 py-4 text-white font-din focus:outline-none focus:border-gold"
            />
          </div>
          
          <div>
            <input 
              type="email" 
              placeholder="Email Address" 
              className="w-full bg-white/10 border border-white/20 rounded-lg px-6 py-4 text-white font-din focus:outline-none focus:border-gold"
            />
          </div>
          
          <div>
            <input 
              type="tel" 
              placeholder="Phone Number" 
              className="w-full bg-white/10 border border-white/20 rounded-lg px-6 py-4 text-white font-din focus:outline-none focus:border-gold"
            />
          </div>
          
          <div className="md:col-span-2">
            <textarea 
              placeholder="How can our concierge team assist you?" 
              rows={4}
              className="w-full bg-white/10 border border-white/20 rounded-lg px-6 py-4 text-white font-din focus:outline-none focus:border-gold"
            ></textarea>
          </div>
          
          <div className="md:col-span-2 text-center">
            <button 
              type="submit" 
              className="bg-gold text-blue font-din text-[18px] font-medium px-12 py-4 rounded-lg inline-block hover:bg-white transition-colors duration-300"
            >
              Submit Request
            </button>
          </div>
        </form>
      </div>
    </section>
  );
} 