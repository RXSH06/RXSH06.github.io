"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { EASE } from "@/lib/motion";

export function About() {
  const tags = [
    "Embedded Systems", "Software Dev", "Android", "Linux",
    "IoT", "Robotics", "Automation", "Problem Solving"
  ];

  return (
    <section id="about" className="py-16 md:py-32 px-6">
      <div className="container mx-auto max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-16"
        >
          <div className="text-xs font-bold tracking-widest text-muted uppercase mb-4">01 / About</div>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6">
            Turning ideas into <span className="text-starlight">intelligent systems</span>
          </h2>
          <p className="text-lg text-zinc-400 max-w-2xl">
            Hardware meets software — building the future of embedded tech at India&apos;s premier research institute.
          </p>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
            className="panel w-full max-w-sm mx-auto md:mx-0 md:w-[38%] lg:w-[34%] shrink-0 rounded-3xl p-2"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              <Image
                src="/rishi-kiran.jpg"
                alt="Rishi Kiran P."
                fill
                sizes="(min-width: 768px) 34vw, 384px"
                className="object-cover object-[50%_45%]"
              />
            </div>
          </motion.div>

          <div className="flex flex-1 flex-col gap-10">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
              className="text-2xl md:text-3xl font-medium leading-snug tracking-tight text-white"
            >
              I build intelligent embedded systems at the intersection of <span className="text-muted">hardware and software</span>, creating next-gen <span className="text-muted">IoT and robotics</span> solutions.
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.25, ease: EASE }}
              className="panel flex flex-col gap-6 rounded-3xl p-8 text-zinc-300 leading-relaxed"
            >
              <p>
                Engineering graduate from <strong className="text-zinc-200 font-semibold">BMS Institute of Technology & Management</strong> specializing in Embedded Systems, IoT, and System Programming. Currently a <strong className="text-zinc-200 font-semibold">Project Associate at IISc</strong>, developing sensor-driven intelligent systems bridging hardware and software.
              </p>
              <p>
                Expertise spans C++, Python, Arduino, microcontrollers, Linux, Docker, and AI-enabled robotics — from real-time monitoring devices to autonomous robots with speech and facial recognition.
              </p>

              <div className="flex flex-wrap gap-2 mt-4">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="glass-chip px-3 py-1.5 text-xs font-medium uppercase tracking-wider text-zinc-300 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
