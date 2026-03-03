"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { FiGithub, FiExternalLink } from "react-icons/fi";

interface Project {
  title: string;
  desc: string;
  tags: string[];
  image: string;
  github: string;
  live: string;
  featured: boolean;
}

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col bg-neutral-900/50 border border-neutral-800/60 rounded-2xl overflow-hidden hover:border-neutral-700 transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,0,0,0.4)]"
    >
      {/* Featured badge */}
      {project.featured && (
        <div className="absolute top-3 left-3 z-10 font-mono text-[10px] text-blue-400 bg-blue-950/80 border border-blue-800/60 px-2.5 py-1 rounded-full backdrop-blur-sm">
          ★ Featured
        </div>
      )}

      {/* Image */}
      <div className="relative overflow-hidden aspect-video">
        <Image
          src={project.image}
          alt={project.title}
          height={400}
          width={500}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/20 to-transparent" />

        {/* Hover action buttons */}
        
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-mono text-sm font-medium text-white group-hover:text-blue-300 transition-colors">
            {project.title}
          </h3>
          <div className="flex gap-2 ml-2 flex-shrink-0">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-600 hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <FiGithub size={14} />
            </a>
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-600 hover:text-white transition-colors"
              aria-label="Live site"
            >
              <FiExternalLink size={14} />
            </a>
          </div>
        </div>

        <p className="font-mono text-xs text-neutral-500 leading-relaxed flex-1 mb-4">
          {project.desc}
        </p>

        <div className="flex flex-wrap gap-1.5 mt-auto">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[10px] text-neutral-500 bg-neutral-800/80 border border-neutral-700/50 px-2 py-0.5 rounded"
            >
              {tag}
            </span>
          ))}
        </div>

          <div className="mt-6 flex  w-full items-center gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-2 w-full justify-center gitfont-mono text-xs text-white bg-black/70 border border-white/10 backdrop-blur-sm px-4 py-3 rounded-lg hover:bg-black/90 transition-colors"
          >
            <FiGithub size={13} />
            GitHub
          </a>
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center w-full justify-center gap-2 font-mono text-xs text-black bg-white px-4 py-3 rounded-lg hover:bg-neutral-200 transition-colors"
          >
            <FiExternalLink size={13} />
            Live
          </a>
        </div>
      </div>
    </motion.article>
  );
}
