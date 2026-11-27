"use client";

import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { ParallelHero } from "@/components/ParallelHero";
import { HowItWorks } from "@/components/HowItWorks";
import { ParallelComparisons } from "@/components/ParallelComparisons";
import { ParallelFinder } from "@/components/ParallelFinder";
import { ParallelCalculator } from "@/components/ParallelCalculator";
import { ParallelMoodboard } from "@/components/ParallelMoodboard";
import { Faq } from "@/components/Faq";
import { ParallelFinalCta } from "@/components/ParallelFinalCta";
import { Footer } from "@/components/Footer";
import { BookingModal } from "@/components/BookingModal";
import { DupeDestination } from "@/data/dupes";

export default function Home() {
  const [activeBookingDupe, setActiveBookingDupe] = useState<DupeDestination | null>(null);

  return (
    <main className="relative flex-1 overflow-x-hidden bg-[#171914] text-[#F5F0E6]">
      {/* 01 // Editorial Navigation with Quick Links */}
      <Navigation />

      {/* 02 // Hero Experience: 5-Second Clarity & Instant Visual Comparison */}
      <ParallelHero />

      {/* 03 // 5-Step Clear Journey: Why Pay More For Your Dream Destination? */}
      <HowItWorks />

      {/* 04 // Interactive Side-by-Side Comparisons with Search & Filters */}
      <ParallelComparisons onSelectDupe={(dupe) => setActiveBookingDupe(dupe)} />

      {/* 05 // Dupe Finder: Discover Alternatives Matching Your Style & Budget */}
      <ParallelFinder onOpenBooking={(dupe) => setActiveBookingDupe(dupe)} />

      {/* 06 // Trip Savings Calculator: Real Cost Audit */}
      <ParallelCalculator />

      {/* 07 // Authentic Travel Photography Gallery */}
      <ParallelMoodboard />

      {/* 08 // Clear Travel FAQ & Methodology */}
      <Faq />

      {/* 09 // Friendly Closing Call to Action */}
      <ParallelFinalCta />

      {/* 10 // Footer */}
      <Footer />

      {/* Concierge Trip Guide Modal */}
      <BookingModal
        dupe={activeBookingDupe}
        onClose={() => setActiveBookingDupe(null)}
      />
    </main>
  );
}
