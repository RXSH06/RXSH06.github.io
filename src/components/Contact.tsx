"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, CheckCircle } from "lucide-react";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { useMagnetic } from "@/hooks/useMagnetic";
import { EASE } from "@/lib/motion";

export function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const whatsappRef = useRef<HTMLAnchorElement>(null);
  const linkedinRef = useRef<HTMLAnchorElement>(null);
  const submitRef = useRef<HTMLButtonElement>(null);
  const whatsapp = useMagnetic(whatsappRef, 0.2);
  const linkedin = useMagnetic(linkedinRef, 0.2);
  const submit = useMagnetic(submitRef, 0.1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setError("Contact form isn't configured yet — email me directly instead.");
      return;
    }

    setIsSending(true);
    setError(null);
    try {
      await emailjs.sendForm(serviceId, templateId, formRef.current, publicKey);
      setIsSubmitted(true);
      formRef.current.reset();
    } catch {
      setError("Something went wrong sending your message. Please try again or email me directly.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="py-32 px-6">
      <div className="container mx-auto max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-16 text-center md:text-left"
        >
          <div className="text-xs font-bold tracking-widest text-zinc-500 uppercase mb-4">06 / Contact</div>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6">
            Let&apos;s talk about <span className="text-starlight">your project</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: EASE }}
            className="flex flex-col gap-8"
          >
            <div className="group flex items-start gap-4">
              <div className="glass-chip flex h-12 w-12 items-center justify-center rounded-xl text-zinc-400 group-hover:text-white transition-all">
                <Phone size={20} />
              </div>
              <div>
                <div className="text-xs font-bold tracking-widest text-zinc-500 uppercase mb-1">WhatsApp</div>
                <a
                  ref={whatsappRef}
                  onMouseMove={whatsapp.onMouseMove}
                  onMouseLeave={whatsapp.onMouseLeave}
                  href="https://wa.me/916362479951"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-lg font-medium text-white hover:text-violet-300 transition-[color,transform] duration-300 ease-out"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="group flex items-start gap-4">
              <div className="glass-chip flex h-12 w-12 items-center justify-center rounded-xl text-zinc-400 group-hover:text-white transition-all">
                <MapPin size={20} />
              </div>
              <div>
                <div className="text-xs font-bold tracking-widest text-zinc-500 uppercase mb-1">Location</div>
                <div className="text-lg font-medium text-white">Bangalore, India</div>
              </div>
            </div>

            <div className="group flex items-start gap-4">
              <div className="glass-chip flex h-12 w-12 items-center justify-center rounded-xl text-zinc-400 group-hover:text-white transition-all">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </div>
              <div>
                <div className="text-xs font-bold tracking-widest text-zinc-500 uppercase mb-1">LinkedIn</div>
                <a
                  ref={linkedinRef}
                  onMouseMove={linkedin.onMouseMove}
                  onMouseLeave={linkedin.onMouseLeave}
                  href="https://www.linkedin.com/in/rishi-kiran-489aa6268/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-lg font-medium text-white hover:text-violet-300 transition-[color,transform] duration-300 ease-out"
                >
                  Connect on LinkedIn
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
            className="panel p-8 rounded-3xl h-full flex flex-col justify-center"
          >
            {isSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center text-center py-12"
              >
                <div className="h-16 w-16 bg-violet-400/20 text-violet-300 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle size={32} />
                </div>
                <h3 className="text-2xl font-semibold text-white mb-2">Message Sent!</h3>
                <p className="text-zinc-400 max-w-sm">Thank you for reaching out. I&apos;ll get back to you as soon as possible.</p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="mt-8 text-sm font-medium text-zinc-500 hover:text-white transition-colors"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form ref={formRef} className="flex flex-col gap-6" onSubmit={handleSubmit}>
                <div>
                  <label className="block text-xs font-bold tracking-widest text-zinc-500 uppercase mb-2">Name</label>
                  <input type="text" name="user_name" className="glass-chip w-full rounded-xl px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-300/60" placeholder="John Doe" required />
                </div>
                <div>
                  <label className="block text-xs font-bold tracking-widest text-zinc-500 uppercase mb-2">Email</label>
                  <input type="email" name="user_email" className="glass-chip w-full rounded-xl px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-300/60" placeholder="john@example.com" required />
                </div>
                <div>
                  <label className="block text-xs font-bold tracking-widest text-zinc-500 uppercase mb-2">Message</label>
                  <textarea rows={4} name="message" className="glass-chip w-full rounded-xl px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-300/60 resize-none" placeholder="Tell me about your project..." required />
                </div>
                {error && <p className="text-sm text-red-400">{error}</p>}
                <button
                  ref={submitRef}
                  onMouseMove={submit.onMouseMove}
                  onMouseLeave={submit.onMouseLeave}
                  type="submit"
                  disabled={isSending}
                  className="w-full bg-white text-black font-semibold rounded-xl px-4 py-3 mt-2 transition-[background-color,transform] duration-300 ease-out hover:bg-zinc-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSending ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
