"use client";

import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { FiMapPin, FiCalendar, FiCode, FiBriefcase } from "react-icons/fi";
import { personal, experience } from "@/data/portfolio";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

function ExperienceItem({
  item,
  index,
}: {
  item: (typeof experience)[0];
  index: number;
}) {
  return (
    <motion.div
      {...fadeUp(index * 0.1)}
      className="group flex gap-4 p-5 rounded-xl border border-neutral-800/60 bg-neutral-900/40 hover:bg-neutral-900/80 hover:border-neutral-700 transition-all duration-200"
    >
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center font-mono text-sm font-bold flex-shrink-0 border border-neutral-800"
        style={{ color: item.color, borderColor: `${item.color}30`, background: `${item.color}10` }}
      >
        {item.logo}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
          <span className="font-mono text-sm font-medium text-white">{item.role}</span>
          <span className="font-mono text-xs text-neutral-600 flex-shrink-0">{item.period}</span>
        </div>
        <div className="font-mono text-xs text-neutral-500 mb-2">{item.company} · {item.type}</div>
        <p className="font-mono text-xs text-neutral-600 leading-relaxed">{item.desc}</p>
      </div>
    </motion.div>
  );
}

const facts = [
  { icon: <FiCalendar size={13} />, text: "Coding since 2020" },
  { icon: <FiCode size={13} />, text: "CS Graduate" },
  { icon: <FiMapPin size={13} />, text: "Abuja, Nigeria" },
  { icon: <FiBriefcase size={13} />, text: "Open to opportunities" },
];

export default function Bio() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div {...fadeUp(0)} className="mb-14">
          <p className="font-mono text-[10px] uppercase tracking-[3px] text-neutral-600 mb-3">
            About
          </p>
          <h2
            className="font-serif text-[clamp(32px,5vw,52px)] tracking-[-1.5px] text-white leading-tight"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            The person behind
            <br />
            <span className="italic text-neutral-500">the code.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Bio + facts */}
          <div>
            <motion.div
              {...fadeUp(0.1)}
              className="font-mono text-sm text-neutral-400 leading-[1.9] mb-8 space-y-4"
            >
              <p>
                I'm <span className="text-white">Nnamdi Uzoigwe</span>, a Mobile App and Website Developer from Abuja, Nigeria.
                I started with HTML in 2020 during my first year of college and have been building ever since.
              </p>
              <p>
                I'm a Computer Science graduate who's shipped real products — including the{" "}
                <span className="text-blue-400">Dropoud app</span> now used by the University of Calabar.
                I currently work remotely at <span className="text-white">Novtryx</span> and take on freelance projects on the side.
              </p>
              <p>
                My goal is to become a well-rounded software engineer who ships impactful mobile apps.
                When I'm offline, I'm watching football ⚽ or deep in old school music 🎵.
              </p>
            </motion.div>

            {/* Fact pills */}
            <motion.div {...fadeUp(0.2)} className="flex flex-wrap gap-2">
              {facts.map(({ icon, text }) => (
                <span
                  key={text}
                  className="flex items-center gap-2 font-mono text-xs text-neutral-500 border border-neutral-800 bg-neutral-900/50 px-3 py-1.5 rounded-full"
                >
                  <span className="text-neutral-600">{icon}</span>
                  {text}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right: Experience */}
          <div>
            <motion.p
              {...fadeUp(0.1)}
              className="font-mono text-[10px] uppercase tracking-[3px] text-neutral-600 mb-5"
            >
              Experience
            </motion.p>
            <div className="flex flex-col gap-3">
              {experience.map((item, i) => (
                <ExperienceItem key={i} item={item} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
