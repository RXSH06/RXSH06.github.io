"use client";

import { motion } from "framer-motion";
import { Cpu, Wifi, Activity, Mic, MonitorPlay, CarFront, Tablet, Smartphone, Bot, ArrowUpRight } from "lucide-react";
import { EASE } from "@/lib/motion";

export function Projects() {
  const projects = [
    {
      title: "Porting ROM for Redmi Note 10 Pro (sweet / sweetin)",
      desc: "I built tools to package RXSH OS 4.0 and port MagicOS 10 to the Redmi Note 10 Pro, with patches for display brightness, 120 Hz refresh and camera compatibility.",
      tags: ["RN10PRO", "RXSH OS", "MagicOS"],
      icon: <Smartphone className="w-8 h-8 text-zinc-400" />,
      colSpan: "md:col-span-2",
      repo: "RN10PRO",
    },
    {
      title: "Porting ROM for Xiaomi Pad 6 (pipa)",
      desc: "I paired HyperOS 3 from the Pad 6S Pro and an Android 16 MagicOS image with the Pad 6 hardware stack in two separate ports.",
      tags: ["PIPA", "HyperOS", "MagicOS"],
      icon: <Tablet className="w-8 h-8 text-zinc-400" />,
      colSpan: "md:col-span-1",
      repo: "PIPA",
    },
    {
      title: "Sora Desktop Assistant",
      desc: "Sora listens locally for a wake word on Ubuntu, then uses Gemini Live for real-time voice conversations. It asks before sending messages or deleting files.",
      tags: ["Linux", "Python", "TypeScript", "Gemini Live"],
      icon: <Bot className="w-8 h-8 text-zinc-400" />,
      colSpan: "md:col-span-3",
      repo: "sora-desktop-assistant",
    },
    {
      title: "Automatic High / Low Beam",
      desc: "A light sensor reads ambient light and oncoming headlights, and the controller switches between high and low beam automatically so other drivers aren't dazzled.",
      tags: ["Arduino", "LDR Sensor", "Relay", "Automotive"],
      icon: <CarFront className="w-8 h-8 text-zinc-400" />,
      colSpan: "md:col-span-1",
    },
    {
      title: "ESP32 Voice Assistant",
      desc: "ESP32-S3 voice assistant with on-device wake word, I2S mic and speaker — hands-free smart-home control via Home Assistant.",
      tags: ["ESP32-S3", "ESPHome", "I2S Audio", "Wake Word"],
      icon: <Mic className="w-8 h-8 text-zinc-400" />,
      colSpan: "md:col-span-2",
    },
    {
      title: "Screen-Synced Ambient Light",
      desc: "WLED on an ESP32 drives WS2812B LEDs behind the monitor while HyperHDR captures the screen edges and streams matching colours over Wi-Fi in real time.",
      tags: ["ESP32", "WLED", "HyperHDR", "WS2812B"],
      icon: <MonitorPlay className="w-8 h-8 text-zinc-400" />,
      colSpan: "md:col-span-2",
    },
    {
      title: "Vehicle Safety & Monitoring",
      date: "Designed 2025",
      desc: "IoT-enabled vehicle monitoring with automated safety features and real-time sensor alerts.",
      tags: ["C++", "IoT", "Sensors", "Arduino"],
      icon: <Activity className="w-8 h-8 text-zinc-400" />,
      colSpan: "md:col-span-1",
    },
    {
      title: "Agriculture Modernization",
      date: "Designed 2025",
      desc: "Remote crop monitoring system preventing weather damage with real-time sensor tracking.",
      tags: ["IoT", "Sensors", "Arduino", "Remote"],
      icon: <Cpu className="w-8 h-8 text-zinc-400" />,
      colSpan: "md:col-span-2",
    },
    {
      title: "Grey-water Detection",
      date: "Designed 2025",
      desc: "Arduino-based water quality monitoring with cloud notifications for treatment status.",
      tags: ["Arduino", "Sensors", "Cloud"],
      icon: <Wifi className="w-8 h-8 text-zinc-400" />,
      colSpan: "md:col-span-1",
    },
  ];

  return (
    <section id="projects" className="py-16 md:py-32 px-6">
      <div className="container mx-auto max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-16 flex flex-wrap items-end justify-between gap-5"
        >
          <div>
            <div className="text-xs font-bold tracking-widest text-muted uppercase mb-4">02 / Projects</div>
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-white">
              Featured <span className="text-starlight">work</span>
            </h2>
          </div>
          <a
            href="https://github.com/RXSH06"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-chip inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm text-zinc-200 hover:text-violet-300 focus-visible:outline-violet-300"
          >
            GitHub @RXSH06 <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[minmax(320px,auto)]">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.1, ease: EASE }}
              className={`panel relative flex flex-col justify-between overflow-hidden rounded-3xl p-8 ${project.colSpan}`}
            >
              <div className="flex justify-between items-start z-10">
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span key={tag} className="glass-chip px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-zinc-300 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="font-mono text-xs tracking-[0.25em] text-violet-200/60">{String(i + 1).padStart(2, "0")}</span>
              </div>

              <div className="z-10 mt-auto">
                <div className="flex justify-between items-end">
                  <div>
                    <div className="glass-chip mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl">
                      {project.icon}
                    </div>
                    <h3 className="text-2xl font-semibold text-white mb-2">{project.title}</h3>
                    <p className="text-zinc-400 text-sm leading-relaxed max-w-2xl">{project.desc}</p>
                    {project.repo && (
                      <a
                        href={`https://github.com/RXSH06/${project.repo}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.repo} on GitHub`}
                        className="mt-4 inline-flex items-center gap-1 py-2 text-sm font-medium text-violet-300 hover:text-white focus-visible:outline-violet-300"
                      >
                        View on GitHub <ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                    )}
                    {project.date && (
                      <div className="mt-4 text-xs font-mono text-muted uppercase tracking-widest">{project.date}</div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
