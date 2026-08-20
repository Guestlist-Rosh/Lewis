"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { reels } from "@/lib/data";

function ReelCard({ href, label, index }: { href: string; label: string; index: number }) {
  const [active, setActive] = useState(false);

  const src =
    `https://www.facebook.com/plugins/video.php?height=476&href=${encodeURIComponent(href)}` +
    `&show_text=false&width=267&t=0&autoplay=true&mute=1`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 0.8, 0.3, 1] }}
      className="group relative shrink-0 w-[240px] sm:w-[267px] aspect-[267/476] glass overflow-hidden"
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onClick={() => setActive((v) => !v)}
      role="button"
      tabIndex={0}
      aria-label={`Play reel: ${label}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") setActive((v) => !v);
      }}
    >
      {active ? (
        <iframe
          src={src}
          width="267"
          height="476"
          className="absolute inset-0 w-full h-full"
          style={{ border: "none", overflow: "hidden" }}
          scrolling="no"
          frameBorder={0}
          allowFullScreen
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-ink-2 to-ink text-paper transition-transform duration-500 group-hover:scale-105">
          <div className="absolute inset-0 bg-mesh-ink opacity-70" />
          <div className="relative z-10 w-16 h-16 rounded-full bg-brass/90 flex items-center justify-center shadow-glow transition-transform duration-300 group-hover:scale-110">
            <Play size={24} className="text-ink translate-x-0.5" fill="currentColor" />
          </div>
          <span className="relative z-10 mt-5 font-mono text-[11px] tracking-[0.1em] uppercase text-white/60">
            Hover to play
          </span>
          <span className="relative z-10 mt-1 font-display font-semibold text-lg text-paper/90 px-4 text-center">
            {label}
          </span>
        </div>
      )}
    </motion.div>
  );
}

export default function VideoReels() {
  return (
    <section id="reels" className="bg-ink text-paper py-20 md:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-mesh-ink opacity-60 pointer-events-none" />
      <div className="max-w-wrap mx-auto px-6 md:px-7 relative z-10">
        <div className="max-w-[640px] mb-12">
          <div className="flex items-center gap-2 font-mono text-[12.5px] tracking-[0.14em] uppercase text-brass">
            <span className="w-5 h-[2px] bg-brass inline-block" />
            In session
          </div>
          <h2 className="mt-3 font-display text-[clamp(32px,4.4vw,52px)] leading-[0.98]">
            Watch a session <span className="text-brass">before you book one.</span>
          </h2>
          <p className="mt-4 text-white/50 text-[16px] leading-relaxed font-body">
            Real client sessions straight from Instagram &amp; Facebook — hover a card (or tap on
            mobile) to play.
          </p>
        </div>

        <div className="flex gap-5 overflow-x-auto pb-4 -mx-6 px-6 md:mx-0 md:px-0 scroll-smooth snap-x snap-mandatory">
          {reels.map((r, i) => (
            <div key={r.href} className="snap-start">
              <ReelCard href={r.href} label={r.label} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
