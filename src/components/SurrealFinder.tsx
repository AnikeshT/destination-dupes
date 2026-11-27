"use client";

import { useState } from "react";
import Image from "next/image";
import { DUPES_DATA, DupeDestination } from "@/data/dupes";
import { Sparkles, Compass, ArrowRight, DollarSign, Users, CheckCircle2, RotateCcw } from "lucide-react";
import { SplitText, FadeIn } from "@/components/motion";

interface SurrealFinderProps {
  onOpenBooking?: (dupe: DupeDestination) => void;
}

export function SurrealFinder({ onOpenBooking }: SurrealFinderProps) {
  const [vibePreference, setVibePreference] = useState<string>("all");
  const [budgetTier, setBudgetTier] = useState<number>(2000);
  const [climatePreference, setClimatePreference] = useState<string>("all");

  const filtered = DUPES_DATA.filter((d) => {
    const matchesVibe = vibePreference === "all" || d.category === vibePreference;
    const matchesBudget = d.dupeCost <= budgetTier;
    return matchesVibe && matchesBudget;
  });

  const matchedDupe = filtered.length > 0 ? filtered[0] : DUPES_DATA[0];

  const resetFilters = () => {
    setVibePreference("all");
    setBudgetTier(2500);
    setClimatePreference("all");
  };

  return (
    <section id="finder" className="py-32 bg-[#040711] relative overflow-hidden">
      {/* Ambient Radial Mesh */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-[#ff5733]/10 to-[#ccff00]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <FadeIn>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-space font-semibold tracking-widest uppercase bg-white/[0.04] text-[#ff8c00] border border-[#ff8c00]/30 mb-4">
              <Compass className="w-3.5 h-3.5" />
              05 / SURREAL MATCHMAKER ENGINE
            </span>
          </FadeIn>
          <SplitText
            text="Find Your Parallel Destination Dupe"
            className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#fbf8f3] font-syne tracking-tight"
          />
          <p className="text-base sm:text-lg text-[#8e9cb0] font-sans mt-4">
            Tell the dimensional engine what environment you crave and your preferred budget threshold. We will reveal your secret twin.
          </p>
        </div>

        {/* The Interactive Finder Console */}
        <div className="max-w-5xl mx-auto glass-panel-surreal rounded-3xl p-6 sm:p-10 border border-white/15 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Controls Column */}
            <div className="lg:col-span-6 flex flex-col gap-8">
              {/* Vibe Selection */}
              <div>
                <label className="text-xs font-space font-bold uppercase tracking-widest text-[#b8a4f9] block mb-3">
                  1. Desired Terrain & Atmosphere
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    { id: "all", label: "Any Vibe" },
                    { id: "beach", label: "Azure Coast" },
                    { id: "island", label: "Atoll Islands" },
                    { id: "mountain", label: "Alpine Glaciers" },
                    { id: "city", label: "Historic Edo" },
                    { id: "nature", label: "Volcanic Wild" },
                  ].map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setVibePreference(v.id)}
                      className={`text-xs py-2.5 px-3 rounded-xl font-space font-medium border transition-all text-center ${
                        vibePreference === v.id
                          ? "bg-[#ff5733] text-white border-[#ff5733] shadow-md shadow-[#ff5733]/30 font-bold"
                          : "bg-white/[0.03] text-[#8e9cb0] border-white/10 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Budget Threshold Slider */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-space font-bold uppercase tracking-widest text-[#ccff00]">
                    2. Target 7-Day Budget
                  </label>
                  <span className="text-sm font-space font-extrabold text-[#ccff00] bg-white/10 px-3 py-1 rounded-lg">
                    Up to ${budgetTier.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min="1300"
                  max="2500"
                  step="100"
                  value={budgetTier}
                  onChange={(e) => setBudgetTier(parseInt(e.target.value))}
                  className="w-full accent-[#ccff00] bg-white/10 rounded-lg h-2 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] font-space text-[#8e9cb0] mt-1">
                  <span>$1,300 (Ultra Value)</span>
                  <span>$1,900 (Boutique)</span>
                  <span>$2,500 (5-Star Luxury)</span>
                </div>
              </div>

              {/* Quick Reset Button */}
              <div>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-2 text-xs font-space text-[#8e9cb0] hover:text-white transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset discovery filters</span>
                </button>
              </div>
            </div>

            {/* Right Result Card Column */}
            <div className="lg:col-span-6 bg-[#090e1a] rounded-2xl p-6 sm:p-7 border border-white/15 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-space font-bold uppercase tracking-widest text-[#ccff00]">
                    Calculated Twin Match
                  </span>
                  <span className="text-xs font-space font-bold px-2.5 py-0.5 rounded-full bg-[#ccff00]/20 text-[#ccff00] border border-[#ccff00]/30">
                    Save {matchedDupe.savingsPercent}%
                  </span>
                </div>

                {/* Match Image Frame */}
                <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden mb-4" style={{ position: "relative" }}>
                  <Image
                    src={matchedDupe.dupeImage}
                    alt={matchedDupe.dupeName}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="text-[10px] font-space text-gray-300 uppercase">
                      Twin Alternative to {matchedDupe.originalName} ({matchedDupe.originalCountry})
                    </span>
                    <h4 className="text-xl font-extrabold font-syne leading-tight">
                      {matchedDupe.dupeName}, {matchedDupe.dupeCountry}
                    </h4>
                  </div>
                </div>

                {/* Cost Comparison Pill */}
                <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-between mb-4 text-xs font-sans">
                  <div>
                    <span className="text-gray-400 block text-[11px]">Original: {matchedDupe.originalName}</span>
                    <span className="text-red-400 line-through font-space font-bold">
                      ${matchedDupe.originalCost.toLocaleString()}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[#ccff00] block text-[11px] font-medium">Dupe: {matchedDupe.dupeName}</span>
                    <span className="text-base text-[#ccff00] font-space font-extrabold">
                      ${matchedDupe.dupeCost.toLocaleString()}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-[#8e9cb0] font-sans leading-relaxed line-clamp-2">
                  "{matchedDupe.whyDupeWins}"
                </p>
              </div>

              {/* Action Button */}
              <button
                type="button"
                onClick={() => onOpenBooking && onOpenBooking(matchedDupe)}
                className="mt-6 w-full py-4 rounded-xl bg-[#ff5733] hover:bg-[#ff8c00] text-white font-space font-bold text-xs uppercase tracking-widest transition-all shadow-lg shadow-[#ff5733]/30 flex items-center justify-center gap-2"
              >
                <span>Unlock Itinerary Blueprint</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
