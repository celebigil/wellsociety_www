'use client';

import Logo from '@/components/Logo';
import { useLenis } from '@/hooks/useLenis';
import { gsap } from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TextPlugin } from 'gsap/TextPlugin';
import React, { useEffect } from 'react';
import './globals.css';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, TextPlugin);

export default function RootLayout({ children }: { children: React.ReactNode }) {
  useLenis();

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
    <html lang="en">
      <body>
        <Logo />
        {children}
      </body>
    </html>
  );
}
