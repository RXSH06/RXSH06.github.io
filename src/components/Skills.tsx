"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { EASE } from "@/lib/motion";

export function Skills() {
  const skills = [
    { name: "C / C++", level: "Expert" },
    { name: "Python", level: "Advanced" },
    { name: "Arduino", level: "Expert" },
    { name: "Linux / Shell", level: "Advanced" },
    { name: "IoT Protocols", level: "Advanced" },
    { name: "Docker", level: "Intermediate" },
    { name: "Android Modding", level: "Advanced" },
    { name: "PCB Design", level: "Intermediate" },
    { name: "Custom PC Builds", level: "Advanced" },
    { name: "Android OS Testing", level: "Advanced" },
    { name: "ROM Porting", repo: "PIPA" },
    { name: "Smali Patching", repo: "RN10PRO" },
    { name: "Gemini Live API", repo: "sora-desktop-assistant" },
    { name: "TypeScript", repo: "RXSH06.github.io" },
    { name: "React & Next.js", repo: "RXSH06.github.io" },
    { name: "GitHub Actions", repo: "RXSH06.github.io" },
  ];

  return (
    <section id="skills" className="py-16 md:py-32 px-6">
      <div className="container mx-auto max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-16"
        >
          <div className="text-xs font-bold tracking-widest text-muted uppercase mb-4">03 / Skills</div>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6">
            What I <span className="text-starlight">use</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.05, ease: EASE }}
              className="panel relative group flex flex-col items-center justify-center px-2 py-6 sm:px-4 rounded-2xl transition-colors text-center"
            >
              <div className="text-base sm:text-lg font-semibold text-zinc-200 mb-2">{skill.name}</div>
              {skill.repo ? (
                <a
                  href={`https://github.com/RXSH06/${skill.repo}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`See ${skill.name} in ${skill.repo} on GitHub`}
                  className="inline-flex items-center gap-1 text-xs text-violet-300 hover:text-white after:absolute after:inset-0"
                >
                  GitHub <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              ) : (
                <span className="text-[10px] sm:text-xs font-medium uppercase tracking-wider text-muted">{skill.level}</span>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex justify-center gap-6 md:gap-8 mt-24 flex-wrap"
        >
          <div className="panel rounded-2xl px-10 py-8 text-center">
            <div className="text-5xl font-medium tracking-tight text-starlight">30+</div>
            <div className="font-mono text-[11px] tracking-[0.25em] text-muted uppercase mt-3">Technologies</div>
          </div>
          <div className="panel rounded-2xl px-10 py-8 text-center">
            <div className="text-5xl font-medium tracking-tight text-starlight">9+</div>
            <div className="font-mono text-[11px] tracking-[0.25em] text-muted uppercase mt-3">Projects</div>
          </div>
          <div className="panel rounded-2xl px-10 py-8 text-center">
            <div className="text-5xl font-medium tracking-tight text-starlight">2+</div>
            <div className="font-mono text-[11px] tracking-[0.25em] text-muted uppercase mt-3">Years Exp</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
