"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useMagnetic } from "@/hooks/useMagnetic";
import { EASE } from "@/lib/motion";

const headline = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const headlineLine = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

const fadeIn = (delay: number) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: EASE },
});

export function Hero() {
  const { scrollY } = useScroll();
  const scrollCueOpacity = useTransform(scrollY, [0, 200], [1, 0]);

  const primaryRef = useRef<HTMLAnchorElement>(null);
  const secondaryRef = useRef<HTMLAnchorElement>(null);
  const tertiaryRef = useRef<HTMLAnchorElement>(null);
  const primaryCta = useMagnetic(primaryRef, 0.2);
  const secondaryCta = useMagnetic(secondaryRef, 0.2);
  const tertiaryCta = useMagnetic(tertiaryRef, 0.2);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-20 text-center selection:bg-zinc-800"
    >
      {/* The galaxy is CosmosBackground, fixed behind the whole page from the
          layout. This scrim keeps the copy legible over its bright core. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 55% 42% at 50% 42%, rgba(3, 4, 10, 0.6), transparent 75%)",
        }}
      />

      <div className="relative z-10 flex max-w-5xl flex-col items-center">
        <motion.div
          {...fadeIn(0)}
          className="glass mb-8 inline-flex items-center rounded-full px-4 py-1.5 text-xs font-medium text-zinc-200"
        >
          <span className="mr-2 h-1.5 w-1.5 rounded-full bg-violet-300 shadow-[0_0_8px_rgba(196,181,253,0.8)]" />
          Available for opportunities
        </motion.div>

        <motion.h1
          initial="hidden"
          animate="visible"
          variants={headline}
          className="text-balance text-5xl font-semibold tracking-tighter text-white sm:text-7xl lg:text-8xl [text-shadow:0_2px_30px_rgba(0,0,0,0.6)]"
        >
          <motion.span variants={headlineLine} className="block mb-4 text-4xl sm:text-6xl text-zinc-300 font-medium">
            I&apos;m Rishi Kiran P.
          </motion.span>
          <motion.span variants={headlineLine} className="block">
            Building intelligent
          </motion.span>
          <motion.span variants={headlineLine} className="block text-starlight">
            embedded systems
          </motion.span>
        </motion.h1>

        <motion.p
          {...fadeIn(0.4)}
          className="mt-8 max-w-2xl text-lg text-zinc-300 leading-relaxed [text-shadow:0_1px_16px_rgba(0,0,0,0.8)]"
        >
          Engineering graduate specializing in Embedded Systems, IoT & System Programming.
          Building next-gen solutions at the intersection of hardware and software.
        </motion.p>

        <motion.div {...fadeIn(0.5)} className="mt-10 flex flex-col sm:flex-row items-center gap-4">
          <a
            ref={primaryRef}
            onMouseMove={primaryCta.onMouseMove}
            onMouseLeave={primaryCta.onMouseLeave}
            href="#projects"
            className="flex h-12 items-center justify-center rounded-full bg-white px-8 text-sm font-medium text-black transition-[background-color,transform] duration-300 ease-out hover:bg-zinc-200"
          >
            View Projects
          </a>
          <a
            ref={secondaryRef}
            onMouseMove={secondaryCta.onMouseMove}
            onMouseLeave={secondaryCta.onMouseLeave}
            href="#contact"
            className="glass flex h-12 items-center justify-center rounded-full px-8 text-sm font-medium text-white"
          >
            Get In Touch
          </a>
          <a
            ref={tertiaryRef}
            onMouseMove={tertiaryCta.onMouseMove}
            onMouseLeave={tertiaryCta.onMouseLeave}
            href="/Rishi_Kiran_P.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="glass flex h-12 items-center justify-center rounded-full px-8 text-sm font-medium text-violet-200"
          >
            Download Resume
          </a>
        </motion.div>
      </div>

      <motion.div
        style={{ opacity: scrollCueOpacity }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-zinc-500"
      >
        <span className="text-[10px] font-medium uppercase tracking-[0.2em]">Scroll</span>
        <div className="h-8 w-px bg-gradient-to-b from-zinc-500 to-transparent" />
      </motion.div>
    </section>
  );
}
