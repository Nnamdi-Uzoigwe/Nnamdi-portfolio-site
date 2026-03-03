"use client";

import { motion } from "motion/react";
import { FiGithub, FiTwitter, FiLinkedin, FiArrowDown } from "react-icons/fi";
import { personal } from "@/data/portfolio";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-14"
    >
      {/* Grid background */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage:
            "linear-gradient(#1f1f1f 1px, transparent 1px), linear-gradient(90deg, #1f1f1f 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 0%, black 0%, transparent 100%)",
        }}
      />

      {/* Blue glow */}
      <div className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gray-600/10 rounded-full blur-[120px] z-0" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-24">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div {...fadeUp(0)} className="flex items-center gap-2 mb-8">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#4ade80] animate-pulse" />
            <span className="font-mono text-xs text-emerald-400">
              Available for freelance & full-time
            </span>
            <span className="font-mono text-xs text-neutral-600">· {personal.location}</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            {...fadeUp(0.1)}
            className="font-serif text-[clamp(52px,8vw,96px)] leading-[1.0] tracking-[-3px] text-white mb-6"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Nnamdi
            {/* <br /> */}{" "}
            <span className="text-neutral-500 italic">Uzoigwe</span>
          </motion.h1>

          {/* Sub */}
          <motion.p
            {...fadeUp(0.2)}
            className="font-mono text-base text-neutral-400 mb-4 tracking-tight"
          >
            Mobile App &amp; Website Developer
          </motion.p>

          <motion.p
            {...fadeUp(0.25)}
            className="font-mono text-sm text-neutral-600 max-w-xl leading-relaxed mb-10"
          >
            Building fast, production-ready web &amp; mobile apps since 2020.
            CS graduate · Novtryx · ex-Firsta Technologies · Freelancer.
          </motion.p>

          {/* CTAs */}
          <motion.div {...fadeUp(0.3)} className="flex flex-wrap items-center gap-3 mb-12">
            <button
              onClick={() =>
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
              }
              className="bg-white text-black font-mono text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-neutral-200 transition-colors"
            >
              View my work
            </button>
            <a
              href={`mailto:${personal.email}`}
              className="border border-neutral-800 text-neutral-400 font-mono text-sm px-5 py-2.5 rounded-lg hover:border-neutral-600 hover:text-white transition-colors"
            >
              Get in touch
            </a>
          </motion.div>

          {/* Socials */}
          <motion.div {...fadeUp(0.35)} className="flex items-center gap-4">
            {[
              { icon: <FiGithub size={16} />, href: personal.github, label: "GitHub" },
              { icon: <FiTwitter size={16} />, href: personal.twitter, label: "Twitter" },
              { icon: <FiLinkedin size={16} />, href: personal.linkedin, label: "LinkedIn" },
            ].map(({ icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 flex items-center justify-center rounded-md border border-neutral-800 text-neutral-500 hover:text-white hover:border-neutral-600 transition-all"
                aria-label={label}
              >
                {icon}
              </a>
            ))}
            <span className="h-px w-8 bg-neutral-800" />
            <span className="font-mono text-xs text-neutral-600">@nnamdiuzoigwe</span>
          </motion.div>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-neutral-700"
      >
        <span className="font-mono text-[10px] uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.4 }}
        >
          <FiArrowDown size={14} />
        </motion.div>
      </motion.div>
    </section>
  );
}
