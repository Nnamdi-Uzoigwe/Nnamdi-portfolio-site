"use client";

import { motion } from "motion/react";
import { FiGithub, FiTwitter, FiLinkedin } from "react-icons/fi";
import { personal } from "@/data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-neutral-800/60 py-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4"
          >
            <span className="font-mono text-sm font-medium text-white">
              nu<span className="text-blue-400">.</span>dev
            </span>
            <span className="hidden sm:block text-neutral-700">·</span>
            <span className="font-mono text-xs text-neutral-600">
              Built by Nnamdi Uzoigwe · {year}
            </span>
          </motion.div>

          {/* Center */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-mono text-xs text-neutral-700"
          >
            Built with Next.js · Tailwind · Motion
          </motion.p>

          {/* Right: socials */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-3"
          >
            {[
              { icon: <FiGithub size={14} />, href: personal.github, label: "GitHub" },
              { icon: <FiTwitter size={14} />, href: personal.twitter, label: "Twitter" },
              { icon: <FiLinkedin size={14} />, href: personal.linkedin, label: "LinkedIn" },
            ].map(({ icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-7 h-7 flex items-center justify-center rounded-md border border-neutral-800 text-neutral-600 hover:text-white hover:border-neutral-600 transition-all"
              >
                {icon}
              </a>
            ))}
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
