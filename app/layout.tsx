import React from "react";
import Logo from "@/components/Logo";
import { Metadata } from "next";
import "./globals.css";
import ClientLayout from "./client-layout";

// Metadata can only be exported from a server component
export const metadata: Metadata = {
  title: "Well (Society)",
  description:
    "This is wellness reimagined as a lifestyle — where performance meets culture.",
  viewport: "width=device-width, initial-scale=1",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
