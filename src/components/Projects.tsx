"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Activity, AudioLines, Bell, CarFront, Cloud, Cpu, Droplet, House, Layers, Lightbulb, Mic, MonitorPlay, Smartphone, Sprout, Sun, Tablet, Wifi, Wrench } from "lucide-react";
import { EASE } from "@/lib/motion";

export function Projects() {
  const projects = [
    {
      name: "Akatsuki",
      title: "Porting ROM for Redmi Note 10 Pro (sweet / sweetin)",
      flow: [{ icon: Layers, label: "Donor OS" }, { icon: Wrench, label: "Patches" }, { icon: Smartphone, label: "Redmi" }],
      desc: "I built tools to package RXSH OS 4.0 and port MagicOS 10 to the Redmi Note 10 Pro, with patches for display brightness, 120 Hz refresh and camera compatibility.",
      tags: ["RN10PRO", "RXSH OS", "MagicOS"],
      repo: "RN10PRO",
    },
    {
      name: "Tsukimi",
      title: "Porting ROM for Xiaomi Pad 6 (pipa)",
      flow: [{ icon: Layers, label: "Donor OS" }, { icon: Cpu, label: "Hardware" }, { icon: Tablet, label: "Pad 6" }],
      desc: "I paired HyperOS 3 from the Pad 6S Pro and an Android 16 MagicOS image with the Pad 6 hardware stack in two separate ports.",
      tags: ["PIPA", "HyperOS", "MagicOS"],
      repo: "PIPA",
    },
    {
      name: "Sora",
      title: "Desktop Assistant",
      flow: [{ icon: Mic, label: "Wake word" }, { icon: AudioLines, label: "Gemini Live" }, { icon: MonitorPlay, label: "Ubuntu" }],
      desc: "Sora listens locally for a wake word on Ubuntu, then uses Gemini Live for real-time voice conversations. It asks before sending messages or deleting files.",
      tags: ["Linux", "Python", "TypeScript", "Gemini Live"],
      repo: "sora-desktop-assistant",
    },
    {
      name: "Hotaru",
      title: "Automatic High / Low Beam",
      flow: [{ icon: Sun, label: "Light" }, { icon: Cpu, label: "Arduino" }, { icon: CarFront, label: "Beams" }],
      desc: "A light sensor reads ambient light and oncoming headlights, and the controller switches between high and low beam automatically so other drivers aren't dazzled.",
      tags: ["Arduino", "LDR Sensor", "Relay", "Automotive"],
    },
    {
      name: "Koe",
      title: "ESP32 Voice Assistant",
      flow: [{ icon: Mic, label: "Voice" }, { icon: Cpu, label: "ESP32" }, { icon: House, label: "Home" }],
      desc: "ESP32-S3 voice assistant with on-device wake word, I2S mic and speaker — hands-free smart-home control via Home Assistant.",
      tags: ["ESP32-S3", "ESPHome", "I2S Audio", "Wake Word"],
    },
    {
      name: "Niji",
      title: "Screen-Synced Ambient Light",
      flow: [{ icon: MonitorPlay, label: "Screen" }, { icon: Wifi, label: "WLED" }, { icon: Lightbulb, label: "LEDs" }],
      desc: "WLED on an ESP32 drives WS2812B LEDs behind the monitor while HyperHDR captures the screen edges and streams matching colours over Wi-Fi in real time.",
      tags: ["ESP32", "WLED", "HyperHDR", "WS2812B"],
    },
    {
      name: "Mamori",
      title: "Vehicle Safety & Monitoring",
      flow: [{ icon: CarFront, label: "Vehicle" }, { icon: Activity, label: "Sensors" }, { icon: Bell, label: "Alerts" }],
      date: "Designed 2025",
      desc: "IoT-enabled vehicle monitoring with automated safety features and real-time sensor alerts.",
      tags: ["C++", "IoT", "Sensors", "Arduino"],
    },
    {
      name: "Minori",
      title: "Remote Crop Monitoring",
      flow: [{ icon: Sprout, label: "Crops" }, { icon: Cpu, label: "Sensors" }, { icon: MonitorPlay, label: "Monitor" }],
      date: "Designed 2025",
      desc: "Remote crop monitoring system preventing weather damage with real-time sensor tracking.",
      tags: ["IoT", "Sensors", "Arduino", "Remote"],
    },
    {
      name: "Shizuku",
      title: "Greywater Monitoring",
      flow: [{ icon: Droplet, label: "Water" }, { icon: Cpu, label: "Arduino" }, { icon: Cloud, label: "Cloud" }],
      date: "Designed 2025",
      desc: "Arduino-based water quality monitoring with cloud notifications for treatment status.",
      tags: ["Arduino", "Sensors", "Cloud"],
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
              My <span className="text-starlight">projects</span>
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.1, ease: EASE }}
              className="panel relative flex flex-col rounded-3xl p-5 sm:p-6"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-3xl font-semibold tracking-tight text-starlight">{project.name}</h3>
                <span className="font-mono text-xs tracking-widest text-muted">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <p className="mt-2 min-h-12 font-medium text-zinc-200">{project.title}</p>
              <figure
                aria-label={project.flow.map(step => step.label).join(" → ")}
                className="my-5 grid grid-cols-3 rounded-2xl border border-violet-300/15 bg-indigo-950/25 py-5 [background-image:radial-gradient(#a5b4fc20_1px,transparent_1px)] [background-size:12px_12px]"
              >
                {project.flow.map(({ icon: Icon, label }, index) => (
                  <div key={label} className="relative flex flex-col items-center gap-2">
                    {index < 2 && (
                      <svg aria-hidden="true" viewBox="0 0 40 10" className="absolute left-full top-5 w-[38%] -translate-x-1/2 -translate-y-1/2 text-violet-300" fill="none" stroke="currentColor" strokeWidth="1.7">
                        <path d="M0 5H38M32 1L38 5L32 9" />
                      </svg>
                    )}
                    <span className="grid size-10 place-items-center rounded-xl border border-violet-300/30 bg-[#17162c] text-violet-200">
                      <Icon size={21} aria-hidden="true" />
                    </span>
                    <span className="text-[11px] font-medium text-zinc-200">{label}</span>
                  </div>
                ))}
              </figure>
              <p className="mb-5 text-sm leading-relaxed text-zinc-300">{project.desc}</p>
              <div className="mt-auto flex flex-wrap gap-2">
                {project.tags.map(tag => (
                  <span key={tag} className="glass-chip rounded px-2 py-1 text-xs text-muted">{tag}</span>
                ))}
              </div>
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
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
