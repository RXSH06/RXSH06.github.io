"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/projects";
import Image from "next/image";
import { EASE } from "@/lib/motion";

export function Projects() {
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
              <figure className="my-4 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.10),transparent_72%)]">
                <Image src={project.diagram} width={360} height={220}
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
