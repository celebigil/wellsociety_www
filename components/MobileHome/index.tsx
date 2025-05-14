"use client";

import Concierge from "@/components/Concierge";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Membership from "@/components/Membership";
import SocialLife from "@/components/SocialLife";
import WeDont from "@/components/WeDont";
import Services from "../Services";

const MobileHome = () => {
  return (
    <main className={`relative`}>
      <section
        id="hero-video-container"
        className="relative"
        data-scroll-section
      >
        <Hero />
      </section>
      <section id="wedont" className="relative" data-scroll-section>
        <WeDont />
      </section>

      <section id="concierge" className="relative" data-scroll-section>
        <Concierge />
      </section>
    </main>
  );
};

export default MobileHome;
