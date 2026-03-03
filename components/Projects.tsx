"use client";

import { motion } from "motion/react";
import { projects } from "@/data/portfolio";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-mono text-[10px] uppercase tracking-[3px] text-neutral-600 mb-3">
              Projects
            </p>
            <h2
              className="font-serif text-[clamp(32px,5vw,52px)] tracking-[-1.5px] text-white leading-tight"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              Things I've built
            </h2>
          </motion.div>

          <motion.a
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            href="https://github.com/nnamdiuzoigwe"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-neutral-500 border border-neutral-800 px-3.5 py-2 rounded-lg hover:text-white hover:border-neutral-600 transition-all self-start sm:self-auto"
          >
            View all on GitHub →
          </motion.a>
        </div>

        {/* Projects grid — lg:3 cols */}
        <div className="grid grid-cols-1 md:grid-cols-2  gap-5">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
