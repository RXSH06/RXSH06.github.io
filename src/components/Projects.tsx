"use client";

import { motion } from "framer-motion";
import { Cpu, Wifi, Activity, Mic, MonitorPlay, CarFront } from "lucide-react";
import { EASE } from "@/lib/motion";

export function Projects() {
  // Wide and narrow cards alternate row by row (2+1, 1+2, 2+1) so the grid zig-zags.
  const projects = [
    {
      id: "01",
      title: "Vehicle Safety & Monitoring",
      date: "Designed 2025",
      desc: "IoT-enabled vehicle monitoring with automated safety features and real-time sensor alerts.",
      tags: ["C++", "IoT", "Sensors", "Arduino"],
      icon: <Activity className="w-8 h-8 text-zinc-400" />,
      colSpan: "md:col-span-2",
    },
    {
      id: "02",
      title: "Automatic High / Low Beam",
      desc: "A light sensor reads ambient light and oncoming headlights, and the controller switches between high and low beam automatically so other drivers aren't dazzled.",
      tags: ["Arduino", "LDR Sensor", "Relay", "Automotive"],
      icon: <CarFront className="w-8 h-8 text-zinc-400" />,
      colSpan: "md:col-span-1",
    },
    {
      id: "03",
      title: "ESP32 Voice Assistant",
      desc: "ESP32-S3 voice assistant with on-device wake word, I2S mic and speaker — hands-free smart-home control via Home Assistant.",
      tags: ["ESP32-S3", "ESPHome", "I2S Audio", "Wake Word"],
      icon: <Mic className="w-8 h-8 text-zinc-400" />,
      colSpan: "md:col-span-1",
    },
    {
      id: "04",
      title: "Screen-Synced Ambient Light",
      desc: "WLED on an ESP32 drives WS2812B LEDs behind the monitor while HyperHDR captures the screen edges and streams matching colours over Wi-Fi in real time.",
      tags: ["ESP32", "WLED", "HyperHDR", "WS2812B"],
      icon: <MonitorPlay className="w-8 h-8 text-zinc-400" />,
      colSpan: "md:col-span-2",
    },
    {
      id: "05",
      title: "Agriculture Modernization",
      date: "Designed 2025",
      desc: "Remote crop monitoring system preventing weather damage with real-time sensor tracking.",
      tags: ["IoT", "Sensors", "Arduino", "Remote"],
      icon: <Cpu className="w-8 h-8 text-zinc-400" />,
      colSpan: "md:col-span-2",
    },
    {
      id: "06",
      title: "Grey-water Detection",
      date: "Designed 2025",
      desc: "Arduino-based water quality monitoring with cloud notifications for treatment status.",
      tags: ["Arduino", "Sensors", "Cloud"],
      icon: <Wifi className="w-8 h-8 text-zinc-400" />,
      colSpan: "md:col-span-1",
    },
  ];

  return (
    <section id="projects" className="py-32 px-6">
      <div className="container mx-auto max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-16"
        >
          <div className="text-xs font-bold tracking-widest text-zinc-500 uppercase mb-4">02 / Projects</div>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-6">
            Featured <span className="text-starlight">work</span>
          </h2>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[minmax(320px,auto)]">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: EASE }}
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
                <span className="font-mono text-xs tracking-[0.25em] text-violet-200/60">{project.id}</span>
              </div>

              <div className="z-10 mt-auto">
                <div className="flex justify-between items-end">
                  <div>
                    <div className="glass-chip mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl">
                      {project.icon}
                    </div>
                    <h3 className="text-2xl font-semibold text-white mb-2">{project.title}</h3>
                    <p className="text-zinc-400 text-sm leading-relaxed max-w-md">{project.desc}</p>
                    {project.date && (
                      <div className="mt-4 text-xs font-mono text-zinc-600 uppercase tracking-widest">{project.date}</div>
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
