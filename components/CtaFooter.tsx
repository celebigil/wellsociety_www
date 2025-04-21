'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { createScrollingSection } from '@/lib/scrollHelpers';

export default function CtaFooter() {
  const sectionRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const timeline = createScrollingSection(
      sectionRef.current, 
      'top bottom-=20%', 
      'bottom top', 
      (tl) => {
        // Animate CTA sliding up and fading in
        tl.fromTo(ctaRef.current,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5 },
          0
        );
        
        // Add scroll trigger for footer visibility
        gsap.fromTo(footerRef.current,
          { opacity: 0 },
          { 
            opacity: 1, 
            duration: 0.3,
            scrollTrigger: {
              trigger: ctaRef.current,
              start: 'top 20%',
              toggleActions: 'play none none reverse'
            }
          }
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
      id="cta" 
      className="relative min-h-[50vh] w-full pt-24 pb-16 bg-black overflow-hidden"
    >
      {/* CTA Section */}
      <div 
        ref={ctaRef}
        className="container mx-auto px-6 text-center mb-20"
      >
        <h3 className="font-condensed text-[56px] text-gold mb-6">
          Join The Well Society
        </h3>
        <p className="body-text max-w-2xl mx-auto mb-12">
          Take the first step toward a life of enhanced longevity, luxury, and well-being. Our 
          membership consultants are ready to discuss how The Well Society can transform your approach 
          to health and lifestyle.
        </p>
        <a 
          href="#" 
          className="bg-blue text-white font-din text-[18px] font-medium px-16 py-5 rounded-lg inline-block hover:bg-blue/80 transition-colors duration-300"
        >
          Request Membership Information
        </a>
      </div>
      
      {/* Footer */}
      <div 
        ref={footerRef}
        className="border-t border-white/10 pt-12 mt-auto"
      >
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <h4 className="font-condensed text-[32px] text-white">WELL SOCIETY</h4>
            </div>
            
            <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-12">
              <a href="#" className="font-din text-[14px] text-white/80 hover:text-gold">Privacy Policy</a>
              <a href="#" className="font-din text-[14px] text-white/80 hover:text-gold">Terms of Service</a>
              <a href="#" className="font-din text-[14px] text-white/80 hover:text-gold">Contact</a>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <p className="font-din text-[14px] text-white/60">
              © 2023 The Well Society. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
} 