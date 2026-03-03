"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { FiGithub, FiTwitter, FiLinkedin, FiMail, FiSend, FiMapPin } from "react-icons/fi";
import { personal } from "@/data/portfolio";

const socials = [
  { icon: "github", label: "GitHub", href: personal.github, handle: "@nnamdiuzoigwe" },
  { icon: "twitter", label: "Twitter", href: personal.twitter, handle: "@nnamdiuzoigwe" },
  { icon: "linkedin", label: "LinkedIn", href: personal.linkedin, handle: "Nnamdi Uzoigwe" },
  { icon: "mail", label: "Email", href: `mailto:${personal.email}`, handle: personal.email },
];

function SocialIcon({ type }: { type: string }) {
  if (type === "github") return <FiGithub size={16} />;
  if (type === "twitter") return <FiTwitter size={16} />;
  if (type === "linkedin") return <FiLinkedin size={16} />;
  return <FiMail size={16} />;
}

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSent(true);
    setLoading(false);
  };

  const inputClass =
    "w-full bg-neutral-900/60 border border-neutral-800 hover:border-neutral-700 focus:border-blue-500/60 focus:outline-none text-white placeholder-neutral-600 font-mono text-sm px-4 py-3 rounded-xl transition-colors duration-150";

  return (
    <section id="contact" className="py-24 relative">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-blue-600/8 rounded-full blur-[100px]" />

      <div className="max-w-6xl mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="font-mono text-[10px] uppercase tracking-[3px] text-neutral-600 mb-3">Contact</p>
          <h2
            className="font-serif text-[clamp(32px,5vw,52px)] tracking-[-1.5px] text-white leading-tight"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Let's build something
            <br />
            <span className="italic text-neutral-500">together.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 flex flex-col gap-8"
          >
            <div>
              <p className="font-mono text-sm text-neutral-400 leading-relaxed mb-6">
                I'm open to freelance projects, full-time roles, and interesting collaborations.
                Drop me a message and I'll get back to you as soon as possible.
              </p>
              <div className="flex items-center gap-2 font-mono text-xs text-neutral-600">
                <FiMapPin size={12} />
                <span>Abuja, Nigeria · UTC+1</span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              {socials.map(({ icon, label, href, handle }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 p-3 rounded-xl border border-neutral-800/50 bg-neutral-900/30 hover:bg-neutral-900/80 hover:border-neutral-700 transition-all duration-200"
                >
                  <span className="text-neutral-600 group-hover:text-white transition-colors">
                    <SocialIcon type={icon} />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] text-neutral-600 uppercase tracking-wider">{label}</p>
                    <p className="font-mono text-xs text-neutral-400 group-hover:text-white transition-colors">{handle}</p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3"
          >
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center p-12 border border-emerald-900/50 bg-emerald-950/20 rounded-2xl"
              >
                <div className="w-12 h-12 rounded-full bg-emerald-950 border border-emerald-800 flex items-center justify-center mb-4">
                  <span className="text-emerald-400 text-xl">&#10003;</span>
                </div>
                <p className="font-mono text-sm text-emerald-400 mb-2">Message sent!</p>
                <p className="font-mono text-xs text-neutral-600">I'll get back to you soon.</p>
              </motion.div>
            ) : (
              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-widest text-neutral-600 mb-2">Name</label>
                    <input type="text" name="name" placeholder="John Doe" value={form.name} onChange={handleChange} className={inputClass} />
                  </div>
                  <div>
                    <label className="block font-mono text-[10px] uppercase tracking-widest text-neutral-600 mb-2">Email</label>
                    <input type="email" name="email" placeholder="john@example.com" value={form.email} onChange={handleChange} className={inputClass} />
                  </div>
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-widest text-neutral-600 mb-2">Message</label>
                  <textarea name="message" rows={6} placeholder="Hey Nnamdi, I'd like to work with you on..." value={form.message} onChange={handleChange} className={`${inputClass} resize-none`} />
                </div>
                <button
                  onClick={handleSubmit}
                  disabled={loading || !form.name || !form.email || !form.message}
                  className="flex items-center justify-center gap-2 w-full bg-white text-black font-mono text-sm font-medium py-3 rounded-xl hover:bg-neutral-200 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
                >
                  {loading ? (
                    <span className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                  ) : (
                    <><FiSend size={14} /> Send message</>
                  )}
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
