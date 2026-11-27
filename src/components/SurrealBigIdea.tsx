"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { Sparkles, Compass, AlertCircle, CheckCircle2, ArrowRight } from "lucide-react";
import { SplitText, FadeIn } from "@/components/motion";

export function SurrealBigIdea() {
  return (
    <section id="big-idea" className="py-32 bg-[#040711] relative overflow-hidden">
      {/* Background Subtle Gradient Blobs */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-[#ff5733]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#ccff00]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Pill & Title */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <FadeIn>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-space font-semibold tracking-widest uppercase bg-white/[0.04] text-[#ff8c00] border border-[#ff8c00]/30 mb-4">
              <Compass className="w-3.5 h-3.5" />
              02 / THE ALTERNATE UNIVERSE THESIS
            </span>
          </FadeIn>

          <SplitText
            text="The Earth Was Never Meant to Have Only One Famous Beach."
            className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#fbf8f3] font-syne tracking-tight leading-[1.08]"
          />

          <p className="text-lg text-[#8e9cb0] font-sans mt-5 max-w-2xl mx-auto leading-relaxed">
            Over-tourism didn't happen because the world ran out of beauty. It happened because algorithmic tourism funnelled 50 million people to the exact same 10 coordinates.
          </p>
        </div>

        {/* Asymmetrical Surreal Juxtaposition Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Reality: The Exhaustion (Universe A) */}
          <div className="lg:col-span-5 glass-panel rounded-3xl p-8 border border-red-500/20 relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 rounded-full blur-3xl pointer-events-none" />

            <div>
              <div className="flex items-center gap-2 text-xs font-space font-bold uppercase tracking-widest text-red-400 mb-4">
                <AlertCircle className="w-4 h-4" />
                Universe A / The Algorithmic Trap
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-syne mb-4">
                The €50 Spritz & The Two-Hour Selfie Queue
              </h3>

              <p className="text-sm text-[#8e9cb0] leading-relaxed mb-6 font-sans">
                You save for twelve months, board a long-haul flight, and find yourself squeezed into an alleyway behind 4,000 cruise passengers holding selfie sticks. The dream is replaced by €300 sunbed rentals, overpriced microwave pasta, and the lingering sense that you bought into an illusion.
              </p>

              <div className="space-y-3 pt-4 border-t border-white/10 text-xs font-sans">
                <div className="flex items-center gap-2.5 text-red-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                  <span>Santorini: 10,000 cruise passengers clogging Oia daily</span>
                </div>
                <div className="flex items-center gap-2.5 text-red-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                  <span>Amalfi: €650/night baseline for 18m² boutique rooms</span>
                </div>
                <div className="flex items-center gap-2.5 text-red-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                  <span>Kyoto: Gion district alleyway bans due to tourist congestion</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-xs font-space text-red-400">
              <span>AVERAGE CROWD SCORE</span>
              <span className="text-lg font-bold font-syne">95 / 100</span>
            </div>
          </div>

          {/* Right Reality: The Dupe Awakening (Universe B) */}
          <div className="lg:col-span-7 glass-panel-surreal rounded-3xl p-8 sm:p-10 border border-[#ccff00]/30 relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#ccff00]/10 rounded-full blur-3xl pointer-events-none" />

            <div>
              <div className="flex items-center gap-2 text-xs font-space font-bold uppercase tracking-widest text-[#ccff00] mb-4">
                <CheckCircle2 className="w-4 h-4" />
                Universe B / The Destination Dupe
              </div>

              <h3 className="text-3xl sm:text-4xl font-extrabold text-[#fbf8f3] font-syne mb-4">
                Identical Azure Waters. Authentic Hospitality. 1/3 The Price.
              </h3>

              <p className="text-base text-[#8e9cb0] leading-relaxed mb-6 font-sans">
                A destination dupe is not a counterfeit—it is nature's parallel masterpiece. The same tectonic plate fault that formed the Amalfi cliffs runs straight down through the Albanian Riviera. The same volcanic geology in Maui exists in the Portuguese Azores. The differences are zero crowds, pure local dignity, and money that stays in your pocket.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10">
                <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10">
                  <span className="text-xs uppercase font-space text-[#ff8c00] font-bold block mb-1">
                    Authentic Gastronomy
                  </span>
                  <p className="text-xs text-[#fbf8f3] leading-relaxed font-sans">
                    Wild-caught sea bass, local olive oil, and organic clay-pot wine served by families who remember your name.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10">
                  <span className="text-xs uppercase font-space text-[#ccff00] font-bold block mb-1">
                    Radical Solitude
                  </span>
                  <p className="text-xs text-[#fbf8f3] leading-relaxed font-sans">
                    Swim in pristine limestone sea caves without elbowing through strangers or timing your entry with a ticket barrier.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-[11px] uppercase font-space text-[#ccff00] block">Average Capital Retained</span>
                <span className="text-2xl sm:text-3xl font-extrabold text-[#ccff00] font-syne">$3,100 per trip</span>
              </div>

              <a
                href="#matches"
                className="px-6 py-3 rounded-xl bg-[#ccff00] text-black font-space font-bold text-xs uppercase tracking-wider hover:bg-white transition-all flex items-center gap-2"
              >
                <span>Inspect The Matches</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
