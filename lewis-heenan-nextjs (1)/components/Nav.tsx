"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#reels", label: "Reels" },
  { href: "#areas", label: "Areas" },
  { href: "#pricing", label: "Pricing" },
  { href: "#contact", label: "Contact" },
];

export default function Nav({ onBook }: { onBook: () => void }) {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-ink/90 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-wrap mx-auto px-6 md:px-7 flex items-center justify-between py-3">
        <a href="#top" className="flex items-center gap-4 text-paper">
          {/* logo mark — sized up per brief (was 38px, now a full 56px anchor) */}
          <div className="w-14 h-14 shrink-0 bg-steel flex items-center justify-center font-display font-extrabold text-2xl clip-corner shadow-glow-steel">
            L<span className="text-brass">H</span>
          </div>
          <div className="leading-none">
            <div className="font-display font-extrabold text-2xl tracking-tight">Lewis Heenan</div>
            {/* tagline — bumped up in size + a brass colour splash, per brief */}
            <div className="font-mono text-[13px] md:text-sm tracking-[0.14em] uppercase text-brass font-medium mt-0.5">
              Creative Personal Training
            </div>
          </div>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="relative text-paper text-sm font-medium tracking-wide group py-1"
              >
                {l.label}
                <span className="absolute left-0 -bottom-0.5 h-[2px] w-0 bg-brass transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <button
          onClick={onBook}
          className="hidden md:inline-flex items-center gap-2 bg-brass text-ink font-bold text-[13px] uppercase tracking-wide px-6 py-3 clip-btn transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-glow"
        >
          Book a session
        </button>

        <button
          className="md:hidden text-paper"
          aria-label="Open menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <motion.ul
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 0.8, 0.3, 1] }}
          className="md:hidden bg-ink border-t border-white/10 px-6 py-6 flex flex-col gap-5"
        >
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-paper text-lg font-medium"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <button
              onClick={() => {
                setOpen(false);
                onBook();
              }}
              className="w-full bg-brass text-ink font-bold text-sm uppercase tracking-wide px-6 py-3 clip-btn"
            >
              Book a session
            </button>
          </li>
        </motion.ul>
      )}
    </nav>
  );
}
