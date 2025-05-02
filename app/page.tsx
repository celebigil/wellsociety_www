'use client';

import Concierge from '@/components/Concierge';
import Experience from '@/components/Experience';
import Hero from '@/components/Hero';
import Membership from '@/components/Membership';
import MobileHome from '@/components/MobileHome';
import Services from '@/components/Services';
import SideNav from '@/components/SideNav';
import SocialLife from '@/components/SocialLife';
import Team from '@/components/Team';
import WeDont from '@/components/WeDont';
import { useIsMobile } from '@/hooks/useIsMobile';

export default function Home() {
  const isMobile = useIsMobile();

  if (isMobile === null) {
    return null;
  }

  if (isMobile) {
    return <MobileHome />;
  }

  return (
    <>
      <SideNav />
      <main className={`relative`}>
        <section id="hero-video-container" className="relative" data-scroll-section>
          <Hero />
        </section>
        <section id="wedont" className="relative" data-scroll-section>
          <WeDont />
        </section>
        <section id="services" className="relative" data-scroll-section>
          <Services />
        </section>
        <section id="experience" data-anchor="experience" data-scroll-section>
          <Experience />
        </section>
        <section id="membership" className="relative" data-scroll-section>
          <Membership />
        </section>
        <section id="social-life" className="relative" data-scroll-section>
          <SocialLife />
        </section>
        <section id="team" className="relative" data-scroll-section>
          <Team />
        </section>
        <section id="concierge" className="relative" data-scroll-section>
          <Concierge />
        </section>
      </main>
    </>
  );
}
