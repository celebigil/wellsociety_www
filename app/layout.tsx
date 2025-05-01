"use client";

import Logo from "@/components/Logo";
import { LocomotiveScrollProvider } from "@/context/LocomotiveScrollContext";
import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";
import React, { useEffect } from "react";
import "./globals.css";
import CircularText from "@/components/CircularText";
import Head from "next/head";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, TextPlugin);

export default function RootLayout({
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
    <html lang="en">
      <body>
        <Head>
          <title>Well (Society)</title>
          <meta
            name="description"
            content="This is wellness reimagined as a lifestyle — where performance meets culture."
          />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <link rel="icon" href="/favicon.ico" />
        </Head>
        <Logo />
        <LocomotiveScrollProvider>{children}</LocomotiveScrollProvider>
        <CircularText
          text="AGE ON YOUR OWN TERMS * "
          className="circular-text"
        />
      </body>
    </html>
  );
}
