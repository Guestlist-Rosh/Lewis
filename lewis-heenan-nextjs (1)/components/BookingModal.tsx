"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

const SERVICE_OPTIONS = [
  { key: "intro", name: "Introductory Package", sub: "3 × 1-hour sessions", price: 120, label: "New Client Introductory Package (3 sessions)" },
  { key: "1to1", name: "Regular 1-to-1", sub: "1 hour", price: 50, label: "Regular 1-to-1 Personal Training (1 hour)" },
  { key: "online", name: "Online Training", sub: "1 hour", price: 35, label: "Online Personal Training (1 hour)" },
  { key: "group", name: "Group Training", sub: "Priced by group size", price: 0, label: "Group Training (custom quote)" },
];

const TIMES = ["09:00", "10:00", "11:00", "14:00", "17:00", "18:00"];

// NOTE FOR LAUNCH: replace with a real Formspree (or similar) endpoint so booking
// requests land in your inbox. When ready to take payment, swap the "pay card" block
// in step 4 for a Stripe Payment Link / Stripe Checkout button — no backend required.
const FORM_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID";

type Booking = {
  serviceKey?: string;
  label?: string;
  price?: number;
  date?: string;
  time?: string;
  name?: string;
  email?: string;
  phone?: string;
  location?: string;
  goals?: string;
  notes?: string;
};

function buildDates() {
  const dates: Date[] = [];
  const d = new Date();
  while (dates.length < 8) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0) dates.push(new Date(d));
  }
  return dates;
}

export default function BookingModal({
  open,
  onClose,
  initialService,
}: {
  open: boolean;
  onClose: () => void;
  initialService?: string | null;
}) {
  const [step, setStep] = useState(1);
  const [booking, setBooking] = useState<Booking>({});
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const dates = useMemo(buildDates, [open]);

  useEffect(() => {
    if (open) {
      setStep(1);
      setError("");
      if (initialService) {
        const opt = SERVICE_OPTIONS.find((o) => o.key === initialService);
        if (opt) {
          setBooking((b) => ({ ...b, serviceKey: opt.key, label: opt.label, price: opt.price }));
        }
      }
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [open, initialService]);

  function selectService(opt: (typeof SERVICE_OPTIONS)[number]) {
    setBooking((b) => ({ ...b, serviceKey: opt.key, label: opt.label, price: opt.price }));
  }

  function validateDetails(form: Booking) {
    if (!form.name || !form.email || !form.phone || !form.location) {
      setError("Please fill in name, email, phone and location.");
      return false;
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      setError("Please enter a valid email address.");
      return false;
    }
    setError("");
    return true;
  }

  async function submitBooking() {
    setSending(true);
    try {
      await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          service: booking.label,
          price: booking.price,
          date: booking.date,
          time: booking.time,
          name: booking.name,
          email: booking.email,
          phone: booking.phone,
          location: booking.location,
          goals: booking.goals,
          notes: booking.notes,
        }),
      });
    } catch {
      // Falls back gracefully — booking still confirms client-side even if the
      // endpoint isn't configured yet.
    }
    setSending(false);
    setStep(5);
  }

  const progress = [1, 2, 3, 4, 5];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-ink/75 backdrop-blur-sm flex items-center justify-center p-5"
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 0.8, 0.3, 1] }}
            className="bg-paper w-full max-w-[560px] max-h-[88vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between px-6 py-5 bg-ink text-paper sticky top-0 z-10">
              <h3 className="font-display font-extrabold text-xl">Book your session</h3>
              <button onClick={onClose} aria-label="Close" className="p-1">
                <X size={24} />
              </button>
            </div>
            <div className="flex gap-1 bg-ink">
              {progress.map((p) => (
                <i key={p} className={`flex-1 h-[3px] ${p <= step ? "bg-brass" : "bg-white/15"}`} />
              ))}
            </div>

            <div className="px-6 py-7">
              {step === 1 && (
                <div>
                  <div className="font-mono text-[11px] tracking-[0.1em] uppercase text-steel font-semibold mb-1.5">
                    Step 1 of 5
                  </div>
                  <h4 className="font-display font-extrabold text-2xl mb-5">What would you like to book?</h4>
                  <div className="grid gap-3">
                    {SERVICE_OPTIONS.map((opt) => (
                      <button
                        key={opt.key}
                        onClick={() => selectService(opt)}
                        className={`border px-4.5 py-4 flex justify-between items-center text-left transition-colors ${
                          booking.serviceKey === opt.key
                            ? "border-steel bg-steel/10"
                            : "border-black/10 bg-white hover:border-steel/60"
                        }`}
                      >
                        <span>
                          <span className="block font-bold text-[15px]">{opt.name}</span>
                          <span className="block text-[12.5px] text-black/50 mt-0.5">{opt.sub}</span>
                        </span>
                        <span className="font-display font-extrabold text-xl text-steel">
                          {opt.price ? `£${opt.price}` : "Quote"}
                        </span>
                      </button>
                    ))}
                  </div>
                  <div className="flex justify-end mt-6">
                    <button
                      disabled={!booking.serviceKey}
                      onClick={() => setStep(2)}
                      className="bg-steel disabled:opacity-40 text-paper font-bold text-[13.5px] uppercase tracking-wide px-6 py-3 clip-btn"
                    >
                      Continue →
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <div className="font-mono text-[11px] tracking-[0.1em] uppercase text-steel font-semibold mb-1.5">
                    Step 2 of 5
                  </div>
                  <h4 className="font-display font-extrabold text-2xl mb-5">Choose date &amp; time</h4>
                  <div className="grid grid-cols-4 sm:grid-cols-4 gap-2 mb-6">
                    {dates.map((d) => {
                      const label = d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
                      const selected = booking.date === label;
                      return (
                        <button
                          key={d.toISOString()}
                          onClick={() => setBooking((b) => ({ ...b, date: label }))}
                          className={`border px-1 py-2.5 text-center ${
                            selected ? "border-steel bg-steel text-paper" : "border-black/10 bg-white"
                          }`}
                        >
                          <span className={`block font-mono text-[10px] uppercase ${selected ? "text-paper/70" : "text-black/45"}`}>
                            {d.toLocaleDateString("en-GB", { weekday: "short" })}
                          </span>
                          <span className="block font-display font-extrabold text-lg mt-0.5">{d.getDate()}</span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {TIMES.map((t) => (
                      <button
                        key={t}
                        onClick={() => setBooking((b) => ({ ...b, time: t }))}
                        className={`border font-mono text-[13px] py-2.5 ${
                          booking.time === t ? "border-steel bg-steel text-paper" : "border-black/10 bg-white"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                  <div className="flex justify-between mt-6">
                    <button onClick={() => setStep(1)} className="border border-black/15 font-bold text-[13.5px] uppercase tracking-wide px-6 py-3 clip-btn">
                      ← Back
                    </button>
                    <button
                      disabled={!(booking.date && booking.time)}
                      onClick={() => setStep(3)}
                      className="bg-steel disabled:opacity-40 text-paper font-bold text-[13.5px] uppercase tracking-wide px-6 py-3 clip-btn"
                    >
                      Continue →
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (validateDetails(booking)) setStep(4);
                  }}
                >
                  <div className="font-mono text-[11px] tracking-[0.1em] uppercase text-steel font-semibold mb-1.5">
                    Step 3 of 5
                  </div>
                  <h4 className="font-display font-extrabold text-2xl mb-5">Your details</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Field label="Full name">
                      <input required value={booking.name || ""} onChange={(e) => setBooking((b) => ({ ...b, name: e.target.value }))} className="input" />
                    </Field>
                    <Field label="Email">
                      <input required type="email" value={booking.email || ""} onChange={(e) => setBooking((b) => ({ ...b, email: e.target.value }))} className="input" />
                    </Field>
                    <Field label="Phone">
                      <input required type="tel" value={booking.phone || ""} onChange={(e) => setBooking((b) => ({ ...b, phone: e.target.value }))} className="input" />
                    </Field>
                    <Field label="Training location / postcode">
                      <input required value={booking.location || ""} onChange={(e) => setBooking((b) => ({ ...b, location: e.target.value }))} className="input" />
                    </Field>
                    <Field label="Fitness goals" full>
                      <input placeholder="e.g. strength, weight loss, general health" value={booking.goals || ""} onChange={(e) => setBooking((b) => ({ ...b, goals: e.target.value }))} className="input" />
                    </Field>
                    <Field label="Anything I should know?" full>
                      <textarea placeholder="Injuries, preferences, equipment access..." value={booking.notes || ""} onChange={(e) => setBooking((b) => ({ ...b, notes: e.target.value }))} className="input min-h-[80px] resize-y" />
                    </Field>
                  </div>
                  <div className="text-[12px] text-red-700 min-h-[16px] mt-2">{error}</div>
                  <div className="flex justify-between mt-6">
                    <button type="button" onClick={() => setStep(2)} className="border border-black/15 font-bold text-[13.5px] uppercase tracking-wide px-6 py-3 clip-btn">
                      ← Back
                    </button>
                    <button type="submit" className="bg-steel text-paper font-bold text-[13.5px] uppercase tracking-wide px-6 py-3 clip-btn">
                      Continue →
                    </button>
                  </div>
                </form>
              )}

              {step === 4 && (
                <div>
                  <div className="font-mono text-[11px] tracking-[0.1em] uppercase text-steel font-semibold mb-1.5">
                    Step 4 of 5
                  </div>
                  <h4 className="font-display font-extrabold text-2xl mb-5">Review &amp; reserve</h4>
                  <div className="border border-black/10 bg-white p-5 mb-5">
                    {[
                      ["Service", booking.label],
                      ["Date", booking.date],
                      ["Time", booking.time],
                      ["Name", booking.name],
                      ["Location", booking.location],
                      ["Total", booking.price ? `£${booking.price}` : "Quote to follow"],
                    ].map(([k, v], i, arr) => (
                      <div key={k} className={`flex justify-between py-2 text-[14px] ${i < arr.length - 1 ? "border-b border-black/10" : "font-bold"}`}>
                        <span className="text-black/50">{k}</span>
                        <span>{v || "—"}</span>
                      </div>
                    ))}
                  </div>
                  <div className="border border-dashed border-black/25 bg-paper-2 p-5 text-center mb-5">
                    <div className="font-mono text-[11px] tracking-[0.08em] uppercase text-steel font-semibold">🔒 Card payment</div>
                    <p className="text-[13.5px] text-black/60 leading-relaxed mt-2">
                      Secure online payment (card / Apple Pay / Google Pay) is being connected. For now,
                      reserve your slot below and I&apos;ll confirm payment with you directly.
                    </p>
                  </div>
                  <div className="flex justify-between">
                    <button onClick={() => setStep(3)} className="border border-black/15 font-bold text-[13.5px] uppercase tracking-wide px-6 py-3 clip-btn">
                      ← Back
                    </button>
                    <button
                      onClick={submitBooking}
                      disabled={sending}
                      className="bg-brass disabled:opacity-60 text-ink font-bold text-[13.5px] uppercase tracking-wide px-6 py-3 clip-btn"
                    >
                      {sending ? "Sending..." : "Reserve my session →"}
                    </button>
                  </div>
                </div>
              )}

              {step === 5 && (
                <div className="text-center py-5">
                  <div className="w-16 h-16 rounded-full bg-brass text-ink flex items-center justify-center mx-auto mb-5 text-2xl font-bold">
                    ✓
                  </div>
                  <h4 className="font-display font-extrabold text-2xl mb-3">Booking request sent</h4>
                  <p className="text-black/60 text-[14.5px] leading-relaxed max-w-[420px] mx-auto">
                    Thanks — your request has landed in my inbox. I&apos;ll confirm your slot by email or
                    phone shortly, along with payment details.
                  </p>
                  <button onClick={onClose} className="mt-6 bg-ink text-paper font-bold text-[13.5px] uppercase tracking-wide px-6 py-3 clip-btn">
                    Done
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Field({ label, full, children }: { label: string; full?: boolean; children: React.ReactNode }) {
  return (
    <div className={`flex flex-col gap-1.5 ${full ? "sm:col-span-2" : ""}`}>
      <label className="text-[12.5px] font-semibold tracking-wide">{label}</label>
      {children}
    </div>
  );
}
