"use client";

import { Mail, Phone } from "lucide-react";
import { useRef } from "react";
import { useMagnetic } from "@/hooks/useMagnetic";

export function Footer() {
  const linkedinRef = useRef<HTMLAnchorElement>(null);
  const whatsappRef = useRef<HTMLAnchorElement>(null);
  const emailRef = useRef<HTMLAnchorElement>(null);
  const linkedin = useMagnetic(linkedinRef, 0.3);
  const whatsapp = useMagnetic(whatsappRef, 0.3);
  const email = useMagnetic(emailRef, 0.3);

  return (
    <footer className="px-6 pb-10 pt-4">
      <div className="panel container mx-auto max-w-6xl rounded-3xl px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-xs font-mono uppercase tracking-widest text-zinc-600">
          © 2026 — Designed & Developed by Rishi Kiran P
        </p>

        <div className="flex items-center gap-6">
          <a
            href="https://github.com/RXSH06"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-zinc-400 hover:text-violet-300"
          >
            GitHub
          </a>
          <a
            ref={linkedinRef}
            onMouseMove={linkedin.onMouseMove}
            onMouseLeave={linkedin.onMouseLeave}
            href="https://www.linkedin.com/in/rishi-kiran-489aa6268/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-500 hover:text-violet-300 transition-[color,transform] duration-300 ease-out"
            aria-label="LinkedIn"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
          </a>
          <a
            ref={whatsappRef}
            onMouseMove={whatsapp.onMouseMove}
            onMouseLeave={whatsapp.onMouseLeave}
            href="https://wa.me/916362479951"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-500 hover:text-violet-300 transition-[color,transform] duration-300 ease-out"
            aria-label="WhatsApp"
          >
            <Phone size={20} />
          </a>
          <a
            ref={emailRef}
            onMouseMove={email.onMouseMove}
            onMouseLeave={email.onMouseLeave}
            href="mailto:rishikiran7777@gmail.com"
            className="text-zinc-500 hover:text-white transition-[color,transform] duration-300 ease-out"
            aria-label="Email"
          >
            <Mail size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
