'use client';

import Concierge from '@/components/Concierge';
import Hero from '@/components/Hero';
import Experience from '@/components/Mobile/Experience';
import Membership from '@/components/Mobile/Membership';
import SocialLife from '@/components/Mobile/SocialLife';
import WeDont from '@/components/WeDont';

const MobileHome = () => {
  return (
    <main className={`relative`}>
      <section id="hero-video-container" className="relative" data-scroll-section>
        <Hero />
      </section>
      <section id="wedont" className="relative" data-scroll-section>
        <WeDont />
      </section>
      <section id="experience" className="relative" data-scroll-section>
        <Experience />
      </section>
      <section id="membership" className="relative" data-scroll-section>
        <Membership />
      </section>
      <section id="social-life" className="relative" data-scroll-section>
        <SocialLife />
      </section>
      <section id="concierge" className="relative" data-scroll-section>
        <Concierge />
      </section>
    </main>
  );
};

export default MobileHome;
