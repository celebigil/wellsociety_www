"use client";

import Experience from "@/components/Experience";
import SideNav from "@/components/SideNav";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WeDont from "@/components/WeDont";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  return (
    <>
      <SideNav />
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
        <section id="services" className="relative" data-scroll-section>
          <Services />
        </section>
        <section id="experience" data-anchor="experience" data-scroll-section>
          <Experience />
        </section>
      </main>
    </>
  );
}
