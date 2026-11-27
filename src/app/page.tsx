"use client";

import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { SurrealHero } from "@/components/SurrealHero";
import { SurrealBigIdea } from "@/components/SurrealBigIdea";
import { SurrealMatches } from "@/components/SurrealMatches";
import { DupeExplorer } from "@/components/DupeExplorer";
import { SurrealFinder } from "@/components/SurrealFinder";
import { SavingsCalculator } from "@/components/SavingsCalculator";
import { SurrealMoodboard } from "@/components/SurrealMoodboard";
import { WhyDupes } from "@/components/WhyDupes";
import { Reviews } from "@/components/Reviews";
import { Faq } from "@/components/Faq";
import { SurrealFinalCta } from "@/components/SurrealFinalCta";
import { Footer } from "@/components/Footer";
import { BookingModal } from "@/components/BookingModal";
import { DupeDestination } from "@/data/dupes";

export default function Home() {
  const [activeBookingDupe, setActiveBookingDupe] = useState<DupeDestination | null>(null);

  return (
    <main className="relative flex-1 overflow-x-hidden bg-[#040711]">
      <Navigation />

      {/* SECTION 1: Surreal Alternate Universe Hero */}
      <SurrealHero />

      {/* SECTION 2: The Parallel World Thesis */}
      <SurrealBigIdea />

      {/* SECTION 3: Editorial Destination Matches & Interactive Dual-Lens Wipe */}
      <SurrealMatches onSelectDupe={(dupe) => setActiveBookingDupe(dupe)} />

      {/* SECTION 4: Interactive Destination Explorer & Itinerary Blueprints */}
      <DupeExplorer onOpenBooking={(dupe) => setActiveBookingDupe(dupe)} />

      {/* SECTION 5: Surreal Matchmaker & Discovery Engine */}
      <SurrealFinder onOpenBooking={(dupe) => setActiveBookingDupe(dupe)} />

      {/* Dynamic Group Savings Calculator */}
      <SavingsCalculator />

      {/* SECTION 6: The Alternate Moodboard Visual Gallery */}
      <SurrealMoodboard />

      {/* Intelligence & Data Proof */}
      <WhyDupes />

      {/* Verified Traveler Dispatches */}
      <Reviews />

      {/* FAQ */}
      <Faq />

      {/* SECTION 7: Surreal Closing Portal CTA */}
      <SurrealFinalCta />

      <Footer />

      {/* Booking / Concierge Modal */}
      <BookingModal
        dupe={activeBookingDupe}
        onClose={() => setActiveBookingDupe(null)}
      />
    </main>
  );
}
