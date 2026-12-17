"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { EASE } from "@/lib/motion";

export function Projects() {
  const projects = [
    {
      name: "Ishoku · sweet",
      japanese: "移植",
      meaning: "Software porting",
      diagram: "sweet",
      alt: "RXSH OS or MagicOS is patched for the Redmi display and camera.",
      title: "Redmi Note 10 Pro ROM ports (sweet / sweetin)",
      desc: "I built tools to package RXSH OS 4.0 and port MagicOS 10 to the Redmi Note 10 Pro, with patches for display brightness, 120 Hz refresh and camera compatibility.",
      tags: ["RN10PRO", "RXSH OS", "MagicOS"],
      repo: "RN10PRO",
    },
    {
      name: "Ishoku · pipa",
      japanese: "移植",
      meaning: "Software porting",
      diagram: "pipa",
      alt: "HyperOS or MagicOS userspace sits above the Pad 6 vendor and boot layers.",
      title: "Xiaomi Pad 6 ROM ports (pipa)",
      desc: "I paired HyperOS 3 from the Pad 6S Pro and an Android 16 MagicOS image with the Pad 6 hardware stack in two separate ports.",
      tags: ["PIPA", "HyperOS", "MagicOS"],
      repo: "PIPA",
    },
    {
      name: "Taiwa",
      japanese: "対話",
      meaning: "Dialogue",
      diagram: "sora",
      alt: "A local wake word starts a two-way audio session with Gemini Live on Ubuntu.",
      title: "Sora Desktop Assistant",
      desc: "Sora listens locally for a wake word on Ubuntu, then uses Gemini Live for real-time voice conversations. It asks before sending messages or deleting files.",
      tags: ["Linux", "Python", "TypeScript", "Gemini Live"],
      repo: "sora-desktop-assistant",
    },
    {
      name: "Chōkō",
      japanese: "調光",
      meaning: "Light control",
      diagram: "beam",
      alt: "A light sensor triggers the switch from high to low beam when headlights approach.",
      title: "Automatic High / Low Beam",
      desc: "A light sensor reads ambient light and oncoming headlights, and the controller switches between high and low beam automatically so other drivers aren't dazzled.",
      tags: ["Arduino", "LDR Sensor", "Relay", "Automotive"],
    },
    {
      name: "Koe",
      japanese: "声",
      meaning: "Voice",
      diagram: "voice",
      alt: "An I2S microphone and speaker connect to an ESP32-S3 running ESPHome for Home Assistant.",
      title: "ESP32 Voice Assistant",
      desc: "ESP32-S3 voice assistant with on-device wake word, I2S mic and speaker — hands-free smart-home control via Home Assistant.",
      tags: ["ESP32-S3", "ESPHome", "I2S Audio", "Wake Word"],
    },
    {
      name: "Irodori",
      japanese: "彩り",
      meaning: "Color",
      diagram: "light",
      alt: "HyperHDR samples screen edges and sends colors over Wi-Fi to an ESP32 LED strip.",
      title: "Screen-Synced Ambient Light",
      desc: "WLED on an ESP32 drives WS2812B LEDs behind the monitor while HyperHDR captures the screen edges and streams matching colours over Wi-Fi in real time.",
      tags: ["ESP32", "WLED", "HyperHDR", "WS2812B"],
    },
    {
      name: "Mimamori",
      japanese: "見守り",
      meaning: "Watching over",
      diagram: "car",
      alt: "Vehicle sensors report to an Arduino that triggers safety alerts.",
      title: "Vehicle Safety & Monitoring",
      date: "Designed 2025",
      desc: "IoT-enabled vehicle monitoring with automated safety features and real-time sensor alerts.",
      tags: ["C++", "IoT", "Sensors", "Arduino"],
    },
    {
      name: "Saibai",
      japanese: "栽培",
      meaning: "Cultivation",
      diagram: "crop",
      alt: "Field sensors relay crop conditions to a remote monitor.",
      title: "Remote Crop Monitoring",
      date: "Designed 2025",
      desc: "Remote crop monitoring system preventing weather damage with real-time sensor tracking.",
      tags: ["IoT", "Sensors", "Arduino", "Remote"],
    },
    {
      name: "Suishitsu",
      japanese: "水質",
      meaning: "Water quality",
      diagram: "water",
      alt: "A water probe feeds an Arduino that reports treatment status to the cloud.",
      title: "Greywater Monitoring",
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
              <p className="mt-1 text-sm text-violet-200">
                <span lang="ja">{project.japanese}</span> · {project.meaning}
              </p>
              <p className="mt-3 min-h-12 font-medium text-zinc-200">{project.title}</p>
              <figure className="my-4 overflow-hidden rounded-2xl border border-violet-300/20">
                <Image src={`/diagrams/${project.diagram}.svg`} width={360} height={220}
                  alt={project.alt} className="w-full" unoptimized />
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
