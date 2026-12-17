"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { EASE } from "@/lib/motion";

export function Education() {
  const education = [
    {
      id: "bms",
      degree: "Bachelor of Engineering, Electronics and Telecommunication",
      school: "BMS Institute of Technology & Management",
      date: "2023 - 2025 (April)",
    },
    {
      id: "msr",
      degree: "Diploma in Electronics and Communication Engineering",
      school: "MS Ramaiah Polytechnic",
      date: "2018 - 2022",
    },
  ];

  return (
    <section id="education" className="py-16 md:py-32 px-6">
      <div className="container mx-auto max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-16"
        >
          <div className="text-xs font-bold tracking-widest text-muted uppercase mb-4">05 / Education</div>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6">
            Academic <span className="text-starlight">background</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {education.map((edu, i) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: EASE }}
              className="panel flex flex-col p-8 rounded-3xl transition-colors"
            >
              <div className="glass-chip mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl text-violet-300">
                <GraduationCap size={24} />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2 leading-snug">{edu.degree}</h3>
              <div className="text-zinc-400 font-medium mb-4">{edu.school}</div>
              <div className="mt-auto text-xs font-mono text-muted uppercase tracking-widest">
                {edu.date}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
