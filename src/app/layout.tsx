import type { Metadata, Viewport } from "next";
import "./globals.css";

import ClientProviders from "@/components/layout/ClientProviders";
import Navbar from "@/components/layout/Navbar";

/* ── SEO Metadata ── */
export const metadata: Metadata = {
  title: {
    default: "Ezhil Suvinarasu | World-Class Software Engineer",
    template: "%s | Ezhil Suvinarasu",
  },
  description:
    "Ezhil Suvinarasu — Information Technology Student & Full Stack Developer specializing in AI-powered solutions, React, TypeScript, and Node.js.",
  keywords: [
    "Ezhil Suvinarasu",
    "Full Stack Developer",
    "React",
    "TypeScript",
    "Next.js",
    "AI Engineer",
    "Portfolio",
  ],
  authors: [{ name: "Ezhil Suvinarasu" }],
  openGraph: {
    title: "Ezhil Suvinarasu | Full Stack Developer & AI Enthusiast",
    description: "Engineering intelligent software for real-world impact.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0e0e0f",
  width: "device-width",
  initialScale: 1,
};

/* ── Root Layout ── */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="font-body-md text-body-md bg-[#0e0e0f] text-[#e5e2e3] antialiased">
        <ClientProviders>
          <Navbar />
          {children}
        </ClientProviders>
      </body>
    </html>
  );
}
