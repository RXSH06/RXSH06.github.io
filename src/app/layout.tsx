import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ScrollProgress } from "@/components/ScrollProgress";
import { CosmosBackground } from "@/components/CosmosBackground";
import { LiquidGlassLayer } from "@/components/LiquidGlassLayer";
import { SmoothScroll } from "@/components/SmoothScroll";
import "lenis/dist/lenis.css";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rishi Kiran P | Embedded Systems & Android ROM Porting",
  description: "Portfolio of Rishi Kiran P, featuring embedded systems, Android ROM ports, voice assistants, and robotics.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0a0a0a] text-zinc-100 min-h-screen`}
      >
        <CosmosBackground />
        <SmoothScroll />
        <LiquidGlassLayer />
        <ScrollProgress />
        {children}
      </body>
    </html>
  );
}
