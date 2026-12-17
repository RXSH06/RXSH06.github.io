"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Pause, Play, ArrowRight } from "lucide-react";
import { projects } from "@/lib/projects";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { EASE } from "@/lib/motion";

const motionQuery = "(prefers-reduced-motion: reduce)";

function watchMotionPreference(update: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", update);
  return () => media.removeEventListener("change", update);
}

function ProjectStories() {
  const container = useRef<HTMLDivElement>(null);
  const visible = useInView(container, { amount: 0.5 });
  const reduced = useSyncExternalStore(
    watchMotionPreference,
    () => window.matchMedia(motionQuery).matches,
    () => true,
  );
  const [index, setIndex] = useState(0);
  const [manualPlay, setManualPlay] = useState<boolean | null>(null);
  const playing = manualPlay ?? !reduced;
  const next = () => setIndex(current => (current + 1) % projects.length);

  useEffect(() => {
    if (!visible || !playing) return;
    const timer = window.setTimeout(next, 8000);
    return () => window.clearTimeout(timer);
  }, [index, playing, visible]);

  return (
    <div ref={container}>
      <div className="mb-2 flex items-center gap-1 text-sm font-medium tracking-normal text-violet-200">
        <span className="mr-auto">{projects[index].name}</span>
        <button type="button" className="glass-chip grid size-10 place-items-center rounded-full hover:text-white"
          aria-label={playing ? "Pause project stories" : "Play project stories"}
          onClick={() => setManualPlay(!playing)}>
          {playing ? <Pause size={16} /> : <Play size={16} />}
        </button>
        <button type="button" className="glass-chip grid size-10 place-items-center rounded-full hover:text-white"
          aria-label="Next project story" onClick={next}>
          <ArrowRight size={17} />
        </button>
      </div>
      <div className="grid" aria-live={playing ? "off" : "polite"}>
        {projects.map((project, i) => (
          <p key={project.diagram} aria-hidden={index !== i}
            className={`col-start-1 row-start-1 motion-safe:transition-opacity motion-safe:duration-500 ${index === i ? "opacity-100" : "pointer-events-none select-none opacity-0"}`}>
            {project.story}
          </p>
        ))}
      </div>
    </div>
  );
}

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
            About <span className="text-starlight">me</span>
          </h2>
          <p className="text-lg text-zinc-400 max-w-2xl">
            Bangalore, India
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
              <ProjectStories />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.25, ease: EASE }}
              className="panel flex flex-col gap-6 rounded-3xl p-8 text-zinc-300 leading-relaxed"
            >
              <p>
                I graduated from <strong className="text-zinc-200 font-semibold">BMS Institute of Technology & Management</strong> and now work as a <strong className="text-zinc-200 font-semibold">Project Associate at IISc</strong>, where I develop sensor systems.
              </p>
              <p>
                I use Arduino and ESP32 boards to monitor crops and water quality, test vehicle safety features, and sync LEDs with my screen. I also port Android ROMs and build voice assistants for Linux and home automation. In robotics, I use C++ and Python to help robots recognize faces and respond to spoken commands.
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
