"use client";

import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { ParallelHero } from "@/components/ParallelHero";
import { ParallelThesis } from "@/components/ParallelThesis";
import { ParallelComparisons } from "@/components/ParallelComparisons";
import { ParallelCalculator } from "@/components/ParallelCalculator";
import { ParallelFinder } from "@/components/ParallelFinder";
import { ParallelMoodboard } from "@/components/ParallelMoodboard";
import { ParallelPinnedStory } from "@/components/ParallelPinnedStory";
import { Faq } from "@/components/Faq";
import { ParallelFinalCta } from "@/components/ParallelFinalCta";
import { Footer } from "@/components/Footer";
import { BookingModal } from "@/components/BookingModal";
import { DupeDestination } from "@/data/dupes";

export default function Home() {
  const [activeBookingDupe, setActiveBookingDupe] = useState<DupeDestination | null>(null);

  return (
    <main className="relative flex-1 overflow-x-hidden bg-[#171914] text-[#F5F0E6]">
      {/* Editorial Navigation */}
      <Navigation />

      {/* 01 // The Rebuilt Hero Experience */}
      <ParallelHero />

      {/* 02 // Oversized Editorial Thesis (Warm Ivory Canvas) */}
      <ParallelThesis />

      {/* 03 // Reimagined Editorial Comparisons & Split-Screen Wipe */}
      <ParallelComparisons onSelectDupe={(dupe) => setActiveBookingDupe(dupe)} />

      {/* 04 // Transformed Arbitrage ROI Calculator (Savings Centerpiece) */}
      <ParallelCalculator />

      {/* 05 // Visual Discovery Interface (Dupe Matchmaker) */}
      <ParallelFinder onOpenBooking={(dupe) => setActiveBookingDupe(dupe)} />

      {/* 06 // Cinematic Asymmetrical Moodboard */}
      <ParallelMoodboard />

      {/* 07 // Deep Expedition Dispatches (Pinned Comparative Narrative) */}
      <ParallelPinnedStory />

      {/* 08 // Factual Audit & Methodology FAQ */}
      <Faq />

      {/* 09 // Editorial Closing Finale */}
      <ParallelFinalCta />

      {/* 10 // Footer */}
      <Footer />

      {/* Blueprint / Concierge Modal */}
      <BookingModal
        dupe={activeBookingDupe}
        onClose={() => setActiveBookingDupe(null)}
      />
    </main>
  );
}
