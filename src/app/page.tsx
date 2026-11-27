"use client";

import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { EditorialManifesto } from "@/components/EditorialManifesto";
import { MarqueeGallery } from "@/components/MarqueeGallery";
import { InteractiveComparisonLens } from "@/components/InteractiveComparisonLens";
import { DupeExplorer } from "@/components/DupeExplorer";
import { SavingsCalculator } from "@/components/SavingsCalculator";
import { HeadToHeadComparison } from "@/components/HeadToHeadComparison";
import { WhyDupes } from "@/components/WhyDupes";
import { Reviews } from "@/components/Reviews";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { BookingModal } from "@/components/BookingModal";
import { DupeDestination } from "@/data/dupes";

export default function Home() {
  const [activeBookingDupe, setActiveBookingDupe] = useState<DupeDestination | null>(null);

  return (
    <main className="relative flex-1 overflow-x-hidden">
      <Navigation />
      <Hero />
      <EditorialManifesto />
      <MarqueeGallery />
      <InteractiveComparisonLens />
      <DupeExplorer onOpenBooking={(dupe) => setActiveBookingDupe(dupe)} />
      <SavingsCalculator />
      <HeadToHeadComparison />
      <WhyDupes />
      <Reviews />
      <Faq />
      <Footer />

      {/* Booking / Concierge Modal */}
      <BookingModal
        dupe={activeBookingDupe}
        onClose={() => setActiveBookingDupe(null)}
      />
    </main>
  );
}
