"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { postcodes } from "@/lib/data";

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.09, ease: [0.16, 0.8, 0.3, 1] },
  }),
};

export default function Hero({ onBook }: { onBook: () => void }) {
  const heroRef = useRef<HTMLDivElement>(null);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--y", `${e.clientY - rect.top}px`);
  }

  const stats = [
    ["10+", "Years coaching"],
    ["500+", "Clients trained"],
    ["5", "Fitness qualifications"],
    ["20+", "Areas covered"],
  ];

  return (
    <header id="top" className="relative bg-ink text-paper overflow-hidden">
      <div
        ref={heroRef}
        onMouseMove={handleMouseMove}
        className="relative ambient-glow bg-mesh-ink bg-noise"
      >
        <div className="max-w-wrap mx-auto px-6 md:px-7 pt-12 md:pt-16 pb-0 grid md:grid-cols-[1.05fr_.95fr] gap-10 items-center relative z-10">
          <div>
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0}
              className="flex items-center gap-2 font-mono text-[13px] tracking-[0.14em] uppercase text-brass"
            >
              <span className="w-5 h-[2px] bg-brass inline-block" />
              Mobile PT · North &amp; North East London
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={1}
              className="mt-6 font-display leading-[0.9] text-[clamp(48px,7.4vw,96px)]"
            >
              <span className="font-light">Train where</span>
              <br />
              <span className="font-extrabold text-brass">life happens.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={2}
              className="mt-6 max-w-[480px] text-[17px] leading-relaxed text-white/60"
            >
              Ten years coaching hundreds of clients — now bringing fully equipped
              1-to-1, group and online personal training straight to your home,
              park or garden across North &amp; NE London.
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={3}
              className="mt-8 flex flex-wrap gap-4"
            >
              <button
                onClick={onBook}
                className="inline-flex items-center gap-2 bg-brass text-ink font-bold text-[13.5px] uppercase tracking-wide px-6 py-3.5 clip-btn transition-all duration-200 hover:-translate-y-0.5 hover:shadow-glow"
              >
                Book a session →
              </button>
              <a
                href="#pricing"
                className="inline-flex items-center gap-2 border border-white/20 text-paper font-bold text-[13.5px] uppercase tracking-wide px-6 py-3.5 clip-btn transition-colors duration-200 hover:border-white/50"
              >
                See pricing
              </a>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={4}
              className="mt-11 grid grid-cols-2 sm:grid-cols-4 gap-8 border-t border-white/10 pt-6"
            >
              {stats.map(([n, l]) => (
                <div key={l}>
                  <b className="block font-display font-extrabold text-[32px] leading-none">{n}</b>
                  <span className="font-mono text-[10.5px] tracking-wide uppercase text-white/40">{l}</span>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 0.8, 0.3, 1], delay: 0.15 }}
            className="relative justify-self-center md:justify-self-end w-full max-w-[400px] order-first md:order-none"
          >
            <div
              className="absolute -top-4 -left-4 w-24 h-24 bg-brass z-10"
              style={{ clipPath: "polygon(0 0, 100% 0, 0 100%)" }}
            />
            <div className="absolute -bottom-3 -right-3 w-20 h-20 border-2 border-steel-bright z-10" />

            <div className="relative aspect-[696/1000] clip-photo overflow-hidden bg-ink-2">
              <Image
                src="/images/lewis-hero.png"
                alt="Lewis Heenan, personal trainer"
                fill
                priority
                sizes="(max-width: 768px) 90vw, 400px"
                className="object-cover object-top"
                style={{
                  maskImage: "linear-gradient(to bottom, black 62%, transparent 97%)",
                  WebkitMaskImage: "linear-gradient(to bottom, black 62%, transparent 97%)",
                }}
              />
              {/* vignette blending the photo's edges into the dark hero background */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse at center, transparent 55%, rgba(10,11,15,0.85) 100%)",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent pointer-events-none" />
            </div>

            <div className="absolute left-[-14px] bottom-8 z-10 bg-steel text-paper font-mono text-[11px] tracking-wide uppercase px-4 py-2.5 clip-btn">
              Fully mobile · Equipment included
            </div>
          </motion.div>
        </div>

        {/* postcode ticker */}
        <div className="relative z-10 mt-10 bg-brass text-ink overflow-hidden py-3 border-t border-black/10">
          <div className="ticker-track">
            {[...postcodes, ...postcodes].map(([code, area], i) => (
              <span
                key={i}
                className="font-mono text-[13px] tracking-wide uppercase font-semibold px-6 whitespace-nowrap flex items-center gap-6"
              >
                {code} {area}
                <span className="text-[10px] opacity-50">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
