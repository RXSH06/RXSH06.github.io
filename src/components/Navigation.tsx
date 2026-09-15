"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useMagnetic } from "@/hooks/useMagnetic";
import { EASE } from "@/lib/motion";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const cta = useMagnetic(ctaRef, 0.25);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter((el): el is Element => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[padding] duration-500 ease-out ${
        scrolled ? "py-4" : "py-6"
      }`}
    >
      {/* Frosted backdrop that fades out below the bar rather than ending on a
          hard edge, so the header melts into whatever is scrolling under it. */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 -bottom-8 bg-[#0a0a0a]/75 backdrop-blur-xl transition-opacity duration-500 [mask-image:linear-gradient(to_bottom,black_55%,transparent)] ${
          scrolled ? "opacity-100" : "opacity-0"
        }`}
      />
      <div className="relative container mx-auto px-6 max-w-7xl flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-2 group">
          <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 transition-transform group-hover:scale-110">
            {/* R - Vertical Stem */}
            <path d="M35 25V75" stroke="white" strokeWidth="12" strokeLinecap="round" />
            {/* R - Top Loop */}
            <path d="M35 25H55C66.0457 25 75 33.9543 75 45C75 56.0457 66.0457 65 55 65H35" stroke="white" strokeWidth="12" strokeLinecap="round" />
            {/* R - Diagonal Leg */}
            <path d="M50 60L70 75" stroke="white" strokeWidth="12" strokeLinecap="round" />
            {/* Lavender Accent Dot */}
            <circle cx="75" cy="25" r="8" fill="#c4b5fd" />
          </svg>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`relative text-sm font-medium transition-colors duration-300 ${
                active === link.href ? "text-white" : "text-zinc-400 hover:text-white"
              }`}
            >
              {link.name}
              {active === link.href && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute -bottom-1.5 left-0 right-0 h-px bg-violet-300"
                  transition={{ duration: 0.4, ease: EASE }}
                />
              )}
            </a>
          ))}
          <a
            ref={ctaRef}
            onMouseMove={cta.onMouseMove}
            onMouseLeave={cta.onMouseLeave}
            href="#contact"
            className="text-sm font-medium bg-white text-black px-4 py-2 rounded-full transition-[background-color,transform] duration-300 ease-out hover:bg-zinc-200"
          >
            Get In Touch
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
          className="md:hidden flex flex-col gap-1.5 p-2 z-50"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <div className={`w-6 h-[2px] bg-white transition-transform ${mobileMenuOpen ? "rotate-45 translate-y-[8px]" : ""}`} />
          <div className={`w-6 h-[2px] bg-white transition-opacity ${mobileMenuOpen ? "opacity-0" : ""}`} />
          <div className={`w-6 h-[2px] bg-white transition-transform ${mobileMenuOpen ? "-rotate-45 -translate-y-[8px]" : ""}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="glass glass-solid fixed inset-0 z-40 flex items-center justify-center rounded-none border-0">
          <nav className="flex flex-col items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-2xl font-semibold text-white hover:text-zinc-400 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
