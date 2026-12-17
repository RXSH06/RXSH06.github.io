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
  ];

  const appliedSkills = [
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
            Technologies I <span className="text-starlight">work with</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.05, ease: EASE }}
              className="panel group flex flex-col items-center justify-center px-2 py-6 sm:px-4 rounded-2xl transition-colors text-center"
            >
              <div className="text-base sm:text-lg font-semibold text-zinc-200 mb-2">{skill.name}</div>
              <div className="text-[10px] sm:text-xs font-medium uppercase tracking-wider text-muted">{skill.level}</div>
            </motion.div>
          ))}
        </div>

        <h3 className="mt-12 mb-5 text-xl font-semibold text-white">Skills in my GitHub projects</h3>
        <div className="flex flex-wrap gap-3">
          {appliedSkills.map(({ name, repo }) => (
            <a
              key={name}
              href={`https://github.com/RXSH06/${repo}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`See ${name} in ${repo} on GitHub`}
              className="glass-chip inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm text-zinc-200 hover:text-violet-300 focus-visible:outline-violet-300"
            >
              {name} <ArrowUpRight size={15} className="text-violet-300" aria-hidden="true" />
            </a>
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
