"use client";

import CircularText from "@/components/CircularText";
import Logo from "@/components/Logo";
import { ArrowDown } from "@/components/icons/ArrowDown";
import { LocomotiveScrollProvider } from "@/context/LocomotiveScrollContext";
import { ModalProvider } from "@/context/ModalContext";
import { useIsMobile } from "@/hooks/useIsMobile";
import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";
import React, { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, TextPlugin);

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const isMobile = useIsMobile();
  const arrowContainerRef = useRef<HTMLDivElement>(null);
  const animationTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const inactivityTimerRef = useRef<NodeJS.Timeout | null>(null);
  const hasScrolledRef = useRef<boolean>(false);

  useEffect(() => {
    const cleanup = () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("touchstart", handleInteractionStart);
      if (inactivityTimerRef.current) {
        clearTimeout(inactivityTimerRef.current);
      }
      if (animationTimelineRef.current) {
        animationTimelineRef.current.kill();
        animationTimelineRef.current = null;
      }
      if (arrowContainerRef.current) {
        gsap.set(arrowContainerRef.current, { clearProps: "transform" });
      }
    };

    const handleInteractionStart = () => {
      if (!hasScrolledRef.current) {
        hasScrolledRef.current = true;
      }
      if (animationTimelineRef.current?.isActive()) {
        animationTimelineRef.current.pause().progress(0);
      }
    };

    const handleScroll = () => {
      startAnimationTimer();
    };

    const startAnimationTimer = () => {
      if (inactivityTimerRef.current) {
        clearTimeout(inactivityTimerRef.current);
      }
      const timeoutDuration = hasScrolledRef.current ? 20000 : 5000;
      inactivityTimerRef.current = setTimeout(() => {
        if (isMobile === true && animationTimelineRef.current) {
          animationTimelineRef.current.play();
        }
      }, timeoutDuration);
    };

    if (isMobile === true && arrowContainerRef.current) {
      hasScrolledRef.current = false;

      animationTimelineRef.current = gsap
        .timeline({ paused: true, repeat: -1, yoyo: true })
        .to(arrowContainerRef.current, {
          y: -10,
          duration: 0.8,
          ease: "sine.inOut",
        });

      window.addEventListener("scroll", handleScroll, { passive: true });
      window.addEventListener("touchstart", handleInteractionStart, {
        passive: true,
      });

      startAnimationTimer();

      return cleanup;
    } else {
      cleanup();
    }
  }, [isMobile]);

  useEffect(() => {
    const resizeObserver = new ResizeObserver(() => {
      if (window.innerWidth >= 768) {
        ScrollTrigger.refresh();
      }
    });
    resizeObserver.observe(document.body);
    return () => resizeObserver.disconnect();
  }, []);

  return (
    <>
      <Logo />
      <LocomotiveScrollProvider>
        <ModalProvider>{children}</ModalProvider>
      </LocomotiveScrollProvider>

      {isMobile === false && (
        <CircularText
          text="AGE ON YOUR OWN TERMS * "
          className="circular-text"
        />
      )}
      {isMobile === true && (
        <div
          ref={arrowContainerRef}
          className="fixed bottom-0 left-1/2 transform -translate-x-1/2 pb-[32px] z-50 pointer-events-none"
        >
          <ArrowDown className="w-20 h-20" />
        </div>
      )}
    </>
  );
}
