"use client";

import { motion } from "framer-motion";
import { EASE } from "@/lib/motion";

export function Experience() {
  const experiences = [
    {
      id: "iisc-associate",
      date: "Oct 2025 - Present",
      company: "Indian Institute of Science",
      role: "Project Associate",
      desc: [
        "Worked on advanced IoT and embedded systems research focused on intelligent, next-generation solutions.",
        "Developed sensor-based monitoring devices using C++ and Arduino for real-time data processing.",
        "Built an AI-enabled robot with speech recognition, face tracking, and facial recognition.",
        "Integrated embedded systems with AI for autonomous interaction, image processing, and real-time decision-making.",
      ],
      tags: ["C++", "Arduino", "IoT", "AI Robotics"],
    },
    {
      id: "iisc-intern",
      date: "May 2025 - Oct 2025",
      company: "Indian Institute of Science (Smart Stem Lab)",
      role: "Project Intern",
      desc: [
        "Collaborated on an advanced IoT research project focused on next-generation embedded and intelligent systems.",
        "Designed and prototyped sensor-based monitoring devices using C++ and Arduino.",
        "Developed and programmed a robot featuring speech recognition (Ollama), face tracking, and facial recognition.",
      ],
      tags: ["C++", "Arduino", "Ollama", "IoT"],
    },
    {
      id: "freelance",
      date: "2024 - Present",
      company: "Freelance",
      role: "Embedded Systems Developer",
      desc: [
        "Prototyped and delivered custom Arduino-based automation solutions.",
        "Designed schematic layouts and built proof-of-concept models for clients.",
        "Build custom PCs for clients, from component selection to assembly and stress testing.",
        "Test custom Android OS builds, flashing ROMs and checking stability and performance across devices.",
      ],
      tags: ["Arduino", "Electronics", "Prototyping", "PC Builds", "Android ROMs"],
    }
  ];

  return (
    <section id="experience" className="py-16 md:py-32 px-6">
      <div className="container mx-auto max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-16"
        >
          <div className="text-xs font-bold tracking-widest text-muted uppercase mb-4">04 / Experience</div>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6">
            Where I&apos;ve <span className="text-starlight">worked</span>
          </h2>
        </motion.div>

        <div className="flex flex-col">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: EASE }}
              className="flex flex-col md:flex-row gap-6 md:gap-12 py-8 group"
            >
              {/* Date & Timeline Column */}
              <div className="md:w-[200px] flex-shrink-0 flex md:flex-col md:text-right md:items-end gap-4 md:gap-0">
                <div className="text-xs font-mono text-muted uppercase tracking-widest mt-1">
                  {exp.date}
                </div>
              </div>

              {/* Dot and Line Column (Hidden on mobile for cleaner look, or adjusted) */}
              <div className="hidden md:flex flex-col items-center relative">
                <div className="h-3 w-3 rounded-full bg-violet-300 ring-4 ring-violet-400/20 shadow-[0_0_12px_rgba(196,181,253,0.8)] z-10 mt-1" />
                {/* Don't draw line for last element */}
                {i !== experiences.length - 1 && (
                  <div className="absolute top-4 bottom-[-64px] w-px bg-white/10" />
                )}
              </div>
              
              {/* Content Column */}
              <div className="panel flex-1 rounded-2xl p-6">
                <h3 className="text-xl font-semibold text-white">{exp.company}</h3>
                <div className="text-violet-300 text-sm font-medium mt-1 mb-4">{exp.role}</div>
                
                <ul className="flex flex-col gap-2 mb-6">
                  {exp.desc.map((item, idx) => (
                    <li key={idx} className="text-zinc-400 text-sm leading-relaxed relative pl-4 before:absolute before:left-0 before:top-2 before:h-1 before:w-1 before:bg-zinc-600 before:rounded-full">
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span key={tag} className="glass-chip px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-zinc-300 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
