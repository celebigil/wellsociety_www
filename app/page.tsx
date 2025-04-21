'use client';

import HeroVideo from '@/components/HeroVideo';
import ServicesRail from '@/components/ServicesRail';
import ExperienceTagline from '@/components/ExperienceTagline';
import MembershipHero from '@/components/MembershipHero';
import SocialLifeIntro from '@/components/SocialLifeIntro';
import ConciergeForm from '@/components/ConciergeForm';
import CtaFooter from '@/components/CtaFooter';
import SideNav from '@/components/SideNav';

export default function Home() {
  return (
    <main className="relative">
      <SideNav />
      
      <HeroVideo />
      <ServicesRail />
      <ExperienceTagline />
      <MembershipHero />
      <SocialLifeIntro />
      <ConciergeForm />
      <CtaFooter />
    </main>
  );
} 