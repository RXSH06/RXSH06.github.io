"use client";

import { Mail, Phone } from "lucide-react";
import { useRef } from "react";
import { useMagnetic } from "@/hooks/useMagnetic";

export function Footer() {
  const githubRef = useRef<HTMLAnchorElement>(null);
  const linkedinRef = useRef<HTMLAnchorElement>(null);
  const whatsappRef = useRef<HTMLAnchorElement>(null);
  const emailRef = useRef<HTMLAnchorElement>(null);
  const github = useMagnetic(githubRef, 0.3);
  const linkedin = useMagnetic(linkedinRef, 0.3);
  const whatsapp = useMagnetic(whatsappRef, 0.3);
  const email = useMagnetic(emailRef, 0.3);

  return (
    <footer className="px-6 pb-10 pt-4">
      <div className="panel container mx-auto max-w-6xl rounded-3xl px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-xs font-mono uppercase tracking-widest text-muted">
          © 2026 — Designed & Developed by Rishi Kiran P
        </p>

        <div className="flex items-center gap-5">
          <a
            ref={githubRef}
            onMouseMove={github.onMouseMove}
            onMouseLeave={github.onMouseLeave}
            aria-label="GitHub"
            href="https://github.com/RXSH06"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted hover:text-violet-300 transition-[color,transform] duration-300 ease-out"
          >
            <svg width="20" height="20" viewBox="0 0 98 96" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" clipRule="evenodd" d="M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z" />
            </svg>
          </a>
          <a
            ref={linkedinRef}
            onMouseMove={linkedin.onMouseMove}
            onMouseLeave={linkedin.onMouseLeave}
            href="https://www.linkedin.com/in/rishi-kiran-489aa6268/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted hover:text-violet-300 transition-[color,transform] duration-300 ease-out"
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
            className="text-muted hover:text-violet-300 transition-[color,transform] duration-300 ease-out"
            aria-label="WhatsApp"
          >
            <Phone size={20} />
          </a>
          <a
            ref={emailRef}
            onMouseMove={email.onMouseMove}
            onMouseLeave={email.onMouseLeave}
            href="mailto:rishikiran7777@gmail.com"
            className="text-muted hover:text-violet-300 transition-[color,transform] duration-300 ease-out"
            aria-label="Email"
          >
            <Mail size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
