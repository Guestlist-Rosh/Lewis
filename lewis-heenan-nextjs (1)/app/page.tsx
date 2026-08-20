"use client";

import { useState } from "react";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import VideoReels from "@/components/VideoReels";
import BookingModal from "@/components/BookingModal";
import { About, Services, IntroBanner, Packages, HowItWorks, Areas, CTAStrip, Footer, PulseDivider } from "@/components/Sections";

export default function Home() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [initialService, setInitialService] = useState<string | null>(null);

  function openBooking(service?: string) {
    setInitialService(service || null);
    setBookingOpen(true);
  }

  return (
    <main className="overflow-x-hidden">
      <Nav onBook={() => openBooking()} />
      <Hero onBook={() => openBooking()} />
      <PulseDivider bg="bg-ink" dark />
      <About />
      <Services onBook={openBooking} />
      <IntroBanner onBook={openBooking} />
      <PulseDivider bg="bg-paper" />
      <HowItWorks />
      <Areas />
      <VideoReels />
      <Packages />
      <CTAStrip onBook={openBooking} />
      <Footer onBook={openBooking} />

      {/* mobile sticky book bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-ink border-t border-white/10 p-3">
        <button onClick={() => openBooking()} className="w-full bg-brass text-ink font-bold text-[13.5px] uppercase tracking-wide px-6 py-3.5 clip-btn">
          Book a session
        </button>
      </div>
      <div className="md:hidden h-[76px]" />

      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} initialService={initialService} />
    </main>
  );
}
