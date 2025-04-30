'use client';

import ConciergeForm from '@/components/ConciergeForm';
import CtaFooter from '@/components/CtaFooter';
import ExperienceTagline from '@/components/ExperienceTagline';
import HeroVideoVisuals, { type HeroVideoVisualsHandle } from '@/components/HeroVideoVisuals';
import MembershipHero from '@/components/MembershipHero';
import ServicesRail from '@/components/ServicesRail';
import SideNav from '@/components/SideNav';
import SocialLifeIntro from '@/components/SocialLifeIntro';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const heroVisualsRef = useRef<HeroVideoVisualsHandle>(null);
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!heroVisualsRef.current || !mainRef.current) return;

    const heroTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: mainRef.current,
        start: 'top top',
        end: '+=400%',
        scrub: 1,
        pin: '#hero-video-container',
        pinSpacing: false,
        onUpdate: self => {
          const progress = self.progress;
          let stateIndex = Math.min(4, Math.floor(progress * 5));
          heroVisualsRef.current?.animateToState(stateIndex);
        },
      },
    });

    return () => {
      heroTimeline.scrollTrigger?.kill();
    };
  }, []);

  return (
    <>
      <SideNav />
      <main ref={mainRef} className={`relative`}>
        <div id="hero-video-container" className="h-dvh relative">
          <HeroVideoVisuals ref={heroVisualsRef} />
        </div>
        <section id="services" className="relative z-20 bg-grey h-dvh">
          <ServicesRail />
        </section>

        <section id="experience" data-anchor="experience">
          <ExperienceTagline />
        </section>
        <section id="membership" data-anchor="membership">
          <MembershipHero />
        </section>
        <section id="social" data-anchor="social">
          <SocialLifeIntro />
        </section>
        <section id="concierge" data-anchor="concierge">
          <ConciergeForm />
        </section>
        <section id="footer" data-anchor="footer">
          <CtaFooter />
        </section>
      </main>
    </>
  );
}
