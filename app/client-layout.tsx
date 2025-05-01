"use client";

import Logo from "@/components/Logo";
import { LocomotiveScrollProvider } from "@/context/LocomotiveScrollContext";
import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";
import React, { useEffect } from "react";
import CircularText from "@/components/CircularText";

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, TextPlugin);

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const resizeObserver = new ResizeObserver(() => {
      ScrollTrigger.refresh();
    });

    resizeObserver.observe(document.body);

    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <>
      <Logo />
      <LocomotiveScrollProvider>{children}</LocomotiveScrollProvider>
      <CircularText text="AGE ON YOUR OWN TERMS * " className="circular-text" />
    </>
  );
}
