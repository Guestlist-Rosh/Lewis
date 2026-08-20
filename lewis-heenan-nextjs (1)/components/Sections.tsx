"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { services, packages, steps, postcodes, runs, quals } from "@/lib/data";
import PulseDivider from "./PulseDivider";

const reveal = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 0.8, 0.3, 1] } },
};

function SectionHead({
  eyebrow,
  title,
  body,
  dark,
}: {
  eyebrow: string;
  title: React.ReactNode;
  body?: string;
  dark?: boolean;
}) {
  return (
    <motion.div
      variants={reveal}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      className="max-w-[640px] mb-12"
    >
      <div className={`flex items-center gap-2 font-mono text-[12.5px] tracking-[0.14em] uppercase ${dark ? "text-brass" : "text-steel"}`}>
        <span className={`w-5 h-[2px] inline-block ${dark ? "bg-brass" : "bg-steel"}`} />
        {eyebrow}
      </div>
      <h2 className={`mt-3 font-display leading-[0.98] text-[clamp(32px,4.4vw,54px)] ${dark ? "text-paper" : "text-ink"}`}>
        {title}
      </h2>
      {body && <p className={`mt-4 text-[16px] leading-relaxed font-body ${dark ? "text-white/50" : "text-ink/60"}`}>{body}</p>}
    </motion.div>
  );
}

export function About() {
  return (
    <section id="about" className="bg-paper py-24 md:py-28">
      <div className="max-w-wrap mx-auto px-6 md:px-7 grid md:grid-cols-[1.15fr_.85fr] gap-14 items-start">
        <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}>
          <div className="flex items-center gap-2 font-mono text-[12.5px] tracking-[0.14em] uppercase text-steel">
            <span className="w-5 h-[2px] bg-steel inline-block" /> About Lewis
          </div>
          <h2 className="mt-3 font-display text-[clamp(28px,3.6vw,42px)] leading-[1.02]">
            Coaching the body <span className="text-brass">and the mindset</span> behind it.
          </h2>
          <div className="mt-6 space-y-4 text-[16px] leading-[1.75] text-ink/70">
            <p>
              I believe fitness isn&apos;t only physical strength — it&apos;s mental and emotional
              wellbeing too. Every programme I build is personalised, challenging you physically
              while helping you build real confidence and self-esteem.
            </p>
            <p>
              Whether you train at home, in a gym or outdoors, I design a plan around your
              lifestyle — not the other way round. I specialise in coaching busy professionals,
              retired individuals and parents, building programmes that actually fit into a full
              schedule.
            </p>
            <p>As a mobile trainer, I bring my own equipment to you — your home, or a park nearby — so there&apos;s one less reason to skip a session.</p>
          </div>
          <ul className="mt-7 border-t border-black/10 pt-1">
            {quals.map((q) => (
              <li key={q} className="flex gap-2.5 py-2.5 border-b border-black/10 text-[14.5px] text-ink/80">
                <span className="text-brass font-bold">›</span> {q}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="md:sticky md:top-28 max-w-[360px] mx-auto md:mx-0 w-full"
        >
          <div className="photo-duo clip-photo-sm aspect-[4/5]">
            <Image
              src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=900&auto=format&fit=crop"
              alt="Coach guiding a client through a training session"
              fill
              sizes="360px"
            />
          </div>
          <div className="flex justify-between mt-3.5 font-mono text-[11px] tracking-wide uppercase text-ink/50">
            <span>@lewisheenanpt</span>
            <b className="text-steel">Est. 10 yrs</b>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Services({ onBook }: { onBook: (service?: string) => void }) {
  return (
    <section id="services" className="bg-paper-2 py-24 md:py-28">
      <div className="max-w-wrap mx-auto px-6 md:px-7">
        <SectionHead
          eyebrow="Services"
          title="Three ways to train."
          body="Pick the format that fits your life. Every plan is built around your goals, your schedule and your starting point."
        />
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              variants={reveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.08 }}
              className="bg-white border border-black/10 flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="photo-duo aspect-[16/10] relative">
                <Image src={s.photo} alt={s.title} fill sizes="400px" />
              </div>
              <div className="p-7 flex flex-col flex-1">
                <div className="font-mono text-[11px] tracking-[0.1em] uppercase text-steel font-semibold mb-2.5">{s.tag}</div>
                <h3 className="font-display font-extrabold text-2xl">{s.title}</h3>
                <div className="font-display font-extrabold text-[32px] mt-3 text-ink">
                  {s.price} <span className="font-mono text-xs text-ink/40 normal-case font-normal">{s.unit}</span>
                </div>
                <p className="text-[13px] text-ink/45 font-body mt-1">{s.note}</p>
                <ul className="mt-4 mb-6 flex-1 space-y-1.5">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex gap-2 text-[14px] text-ink/65 leading-snug">
                      <span className="text-brass font-bold">›</span> {b}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => onBook(s.service)}
                  className="self-start bg-ink text-paper font-bold text-[13px] uppercase tracking-wide px-5 py-3 clip-btn transition-transform hover:-translate-y-0.5"
                >
                  {s.service === "group" ? "Enquire" : "Book this"}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function IntroBanner({ onBook }: { onBook: (service?: string) => void }) {
  return (
    <section className="bg-steel text-paper relative" style={{ clipPath: "polygon(0 3%, 100% 0, 100% 97%, 0 100%)" }}>
      <div className="max-w-wrap mx-auto px-6 md:px-7 grid md:grid-cols-[1.1fr_.9fr] gap-10 items-center py-20 md:py-24">
        <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <div className="flex items-center gap-2 font-mono text-[12.5px] tracking-[0.14em] uppercase text-ink/70">
            <span className="w-5 h-[2px] bg-ink/70 inline-block" /> New client offer
          </div>
          <h2 className="mt-3 font-display text-[clamp(28px,3.8vw,46px)] leading-[1.02] text-paper">
            Start with a proper introduction, not a guess.
          </h2>
          <p className="mt-4 max-w-[460px] text-white/75 text-[16px] leading-relaxed">
            Your first three sessions include a full consultation, a personalised nutrition plan
            and hands-on training guidance — everything needed to start strong before moving to
            regular coaching.
          </p>
        </motion.div>

        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="bg-ink p-9"
        >
          <div className="font-mono text-[13px] text-white/40 line-through">Usually £150</div>
          <div className="font-display font-extrabold text-[56px] leading-none mt-1.5">
            £120 <sup className="text-[20px] text-brass font-semibold">total</sup>
          </div>
          <div className="font-mono text-[11px] text-white/40 tracking-wide uppercase mt-1">3 × 1-hour sessions · £40/session</div>
          <ul className="mt-5 mb-6 border-t border-white/10 pt-4 space-y-2">
            {["3 personal training sessions", "Initial consultation & assessment", "Personalised nutrition plan", "Support throughout the introductory period"].map((t) => (
              <li key={t} className="flex gap-2 text-[14px] text-white/60">
                <span className="text-brass font-bold">›</span> {t}
              </li>
            ))}
          </ul>
          <button
            onClick={() => onBook("intro")}
            className="w-full justify-center flex bg-brass text-ink font-bold text-[13.5px] uppercase tracking-wide px-6 py-3.5 clip-btn transition-transform hover:-translate-y-0.5"
          >
            Claim intro offer
          </button>
        </motion.div>
      </div>
    </section>
  );
}

export function Packages() {
  return (
    <section id="pricing" className="bg-paper py-24 md:py-28">
      <div className="max-w-wrap mx-auto px-6 md:px-7">
        <SectionHead eyebrow="Packages" title="Commit further, save more." body="Once you've completed your introductory package, block-book your regular sessions." />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {packages.map((p) => (
            <motion.div
              key={p.name}
              variants={reveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className={`relative bg-white border p-6 transition-transform hover:-translate-y-1 ${p.featured ? "border-steel" : "border-black/10"}`}
            >
              {p.featured && (
                <span className="absolute -top-3 left-5 bg-brass text-ink font-mono text-[10px] tracking-wide px-2.5 py-1 font-semibold">
                  MOST BOOKED
                </span>
              )}
              <h4 className="text-[14px] font-semibold text-ink/60">{p.name}</h4>
              <div className="font-display font-extrabold text-[28px] mt-2 text-ink">{p.price}</div>
              <span className="font-mono text-[11px] text-ink/40 uppercase">{p.note}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section className="bg-ink text-paper py-24 md:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-mesh-ink opacity-70 bg-noise" />
      <div className="max-w-wrap mx-auto px-6 md:px-7 relative z-10">
        <SectionHead eyebrow="Booking process" title="Six steps, no back-and-forth." dark />
        <div className="grid grid-cols-2 md:grid-cols-6 gap-x-4 gap-y-10">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              variants={reveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="relative pr-4"
            >
              <div className="font-display font-extrabold text-2xl text-brass mb-2.5 leading-none">{s.n}</div>
              <h4 className="text-[16px] font-bold text-paper mb-1.5 leading-tight">{s.title}</h4>
              <p className="text-[13px] text-white/45 leading-relaxed">{s.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Areas() {
  return (
    <section id="areas" className="bg-paper-2 py-24 md:py-28">
      <div className="max-w-wrap mx-auto px-6 md:px-7">
        <SectionHead
          eyebrow="Coverage"
          title="Trained across North & North East London."
          body="I'm fully mobile with my own equipment. Availability is grouped by area so I can move between clients without rushing your session."
        />
        <div className="flex flex-wrap gap-2.5 mb-11">
          {postcodes.map(([code, area]) => (
            <span
              key={code}
              className="group font-mono text-[13px] border border-ink px-3.5 py-2 flex items-center gap-1.5 bg-white transition-colors hover:bg-ink hover:text-paper cursor-default"
            >
              <b className="text-steel group-hover:text-brass">{code}</b> {area}
            </span>
          ))}
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {runs.map((r) => (
            <motion.div key={r.area} variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} className="bg-ink text-paper p-6">
              <div className="font-mono text-[11px] text-brass tracking-wide uppercase mb-2.5">Typical availability</div>
              <h4 className="font-display font-extrabold text-xl mb-2.5">{r.area}</h4>
              <p className="text-[13.5px] text-white/50 leading-relaxed">{r.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CTAStrip({ onBook }: { onBook: (service?: string) => void }) {
  return (
    <section className="relative bg-ink text-paper py-24 text-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1605296867304-46d5465a13f1?q=80&w=1600&auto=format&fit=crop"
          alt=""
          fill
          className="object-cover"
          style={{ filter: "grayscale(1) contrast(1.15) brightness(0.5)" }}
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(160deg, rgba(72,89,158,0.55), rgba(10,11,15,0.8))" }} />
      </div>
      <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} className="relative z-10 max-w-wrap mx-auto px-6">
        <h2 className="font-display text-[clamp(32px,5.2vw,58px)] font-extrabold">Ready to start?</h2>
        <p className="mt-4 mb-8 max-w-[520px] mx-auto text-white/70 text-[16px]">
          Reserve your introductory package today — three sessions, one plan, zero guesswork.
        </p>
        <button
          onClick={() => onBook("intro")}
          className="bg-brass text-ink font-bold text-[13.5px] uppercase tracking-wide px-7 py-4 clip-btn transition-transform hover:-translate-y-0.5 hover:shadow-glow"
        >
          Book your first session →
        </button>
      </motion.div>
    </section>
  );
}

export function Footer({ onBook }: { onBook: (service?: string) => void }) {
  return (
    <footer id="contact" className="bg-ink text-white/50 pt-16 pb-7">
      <div className="max-w-wrap mx-auto px-6 md:px-7">
        <div className="grid md:grid-cols-[1.3fr_1fr_1fr_1fr] gap-10 pb-11 border-b border-white/10">
          <div>
            <div className="flex items-center gap-3 mb-3.5">
              <div className="w-11 h-11 bg-steel flex items-center justify-center font-display font-extrabold text-lg clip-corner">
                L<span className="text-brass">H</span>
              </div>
              <div>
                <div className="font-display font-extrabold text-lg text-paper leading-none">Lewis Heenan</div>
                <div className="font-mono text-[9.5px] tracking-[0.12em] uppercase text-brass mt-0.5">Creative Personal Training</div>
              </div>
            </div>
            <p className="text-[14px] leading-relaxed max-w-[280px]">
              Mobile personal training across North &amp; North East London — 1-to-1, group and
              online coaching built around you.
            </p>
            <div className="flex gap-3 mt-4">
              {["IG", "FB", "TT", "YT"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-9 h-9 border border-white/15 flex items-center justify-center text-[11px] font-mono text-paper transition-colors hover:bg-brass hover:text-ink hover:border-brass"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
          <FootCol title="Explore" links={[["#about", "About"], ["#services", "Services"], ["#areas", "Areas covered"], ["#pricing", "Pricing"]]} />
          <FootCol
            title="Socials"
            links={[
              ["https://instagram.com/lewisheenanpt", "Instagram — @lewisheenanpt"],
              ["https://facebook.com/", "Facebook — Lewis Heenan CPT"],
              ["https://tiktok.com/@lewisheenancoach", "TikTok — @lewisheenancoach"],
              ["https://www.youtube.com/", "YouTube"],
            ]}
          />
          <div>
            <h5 className="font-mono text-[11px] tracking-[0.1em] uppercase text-paper mb-4">Book</h5>
            <button onClick={() => onBook()} className="block text-[14px] py-1.5 hover:text-brass transition-colors">
              Book a session
            </button>
            <a href="#pricing" className="block text-[14px] py-1.5 hover:text-brass transition-colors">See pricing</a>
            <a href="mailto:hello@lewisheenantraining.co.uk" className="block text-[14px] py-1.5 hover:text-brass transition-colors">
              hello@lewisheenantraining.co.uk
            </a>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-2.5 pt-5 text-[12.5px]">
          <span>© {new Date().getFullYear()} Lewis Heenan Training. All rights reserved.</span>
          <span>Terms · Cancellation policy · Privacy notice — added at launch</span>
        </div>
      </div>
    </footer>
  );
}

function FootCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h5 className="font-mono text-[11px] tracking-[0.1em] uppercase text-paper mb-4">{title}</h5>
      {links.map(([href, label]) => (
        <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="block text-[14px] py-1.5 hover:text-brass transition-colors">
          {label}
        </a>
      ))}
    </div>
  );
}

export { PulseDivider };
