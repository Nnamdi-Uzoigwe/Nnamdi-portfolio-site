"use client";

import { motion } from "motion/react";
import {
  SiJavascript, SiTypescript, SiHtml5,
  SiReact, SiNextdotjs, SiVuedotjs, SiNodedotjs,
  SiExpress, SiMongodb, SiTailwindcss, SiBootstrap,
} from "react-icons/si";
import { stack } from "@/data/portfolio";

const iconMap: Record<string, React.ReactNode> = {
  SiJavascript: <SiJavascript />,
  SiTypescript: <SiTypescript />,
  SiHtml5: <SiHtml5 />,
  SiCss3: <SiHtml5 />,
  SiReact: <SiReact />,
  SiNextdotjs: <SiNextdotjs />,
  SiVuedotjs: <SiVuedotjs />,
  SiNodedotjs: <SiNodedotjs />,
  SiExpress: <SiExpress />,
  SiMongodb: <SiMongodb />,
  SiTailwindcss: <SiTailwindcss />,
  SiBootstrap: <SiBootstrap />,
  SiShadcnui: <span className="font-bold text-[10px]">cn</span>,
};

const categories = ["All", "Language", "Framework", "Mobile", "Runtime", "Database", "Styling", "UI"];

export default function Stack() {
  return (
    <section id="stack" className="py-24 relative">
      {/* Subtle divider glow */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="font-mono text-[10px] uppercase tracking-[3px] text-neutral-600 mb-3">
            Stack
          </p>
          <h2
            className="font-serif text-[clamp(32px,5vw,52px)] tracking-[-1.5px] text-white"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Tools I build with
          </h2>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-px bg-neutral-800/50 rounded-2xl overflow-hidden border border-neutral-800/50">
          {stack.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              whileHover={{ scale: 1.03 }}
              className="group bg-[#0f0f0f] hover:bg-neutral-900 transition-colors duration-200 p-5 flex flex-col items-center gap-3 cursor-default"
            >
              {/* Icon */}
              <div
                className="text-2xl transition-all duration-200"
                style={{ color: item.color }}
              >
                {iconMap[item.icon]}
              </div>

              {/* Name */}
              <div className="text-center">
                <p className="font-mono text-[11px] text-neutral-300 group-hover:text-white transition-colors leading-tight">
                  {item.name}
                </p>
                <p className="font-mono text-[9px] text-neutral-700 mt-0.5">{item.category}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="font-mono text-xs text-neutral-700 mt-6 text-center"
        >
          + always learning new things
        </motion.p>
      </div>
    </section>
  );
}
