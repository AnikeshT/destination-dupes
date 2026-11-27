"use client";

import { useState } from "react";
import { DUPES_DATA } from "@/data/dupes";
import { Calculator, Sparkles, TrendingDown, Users, Moon, ArrowRight, ShieldCheck, DollarSign } from "lucide-react";
import { SplitText, FadeIn } from "@/components/motion";

export function SavingsCalculator() {
  const [selectedDupeId, setSelectedDupeId] = useState(DUPES_DATA[0].id);
  const [travelers, setTravelers] = useState(2);
  const [nights, setNights] = useState(7);
  const [tierMultiplier, setTierMultiplier] = useState(1.0); // 0.65 = Budget, 1.0 = Boutique, 1.65 = Luxury

  const dupe = DUPES_DATA.find((d) => d.id === selectedDupeId) || DUPES_DATA[0];

  // Base costs are per person for 7 days
  const origDailyPerPerson = (dupe.originalCost / 2 / 7) * tierMultiplier;
  const dupeDailyPerPerson = (dupe.dupeCost / 2 / 7) * tierMultiplier;

  const totalOriginal = Math.round(origDailyPerPerson * travelers * nights);
  const totalDupe = Math.round(dupeDailyPerPerson * travelers * nights);
  const totalSavings = Math.max(0, totalOriginal - totalDupe);
  const crowdReduction = Math.round(((dupe.originalCrowdScore - dupe.dupeCrowdScore) / dupe.originalCrowdScore) * 100);

  return (
    <section id="calculator" className="py-32 bg-[#060b13] relative overflow-hidden">
      {/* Subtle radial ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#e06341]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <FadeIn>
            <span className="text-xs font-semibold tracking-widest uppercase text-[#2dd4bf] block mb-3">
              04 / DYNAMIC ROI MODEL
            </span>
          </FadeIn>
          <SplitText
            text="Simulate Your Exact Group Savings"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#f7f4ee] tracking-tight"
          />
          <p className="text-[#8e9cb0] text-base mt-4 font-normal">
            Adjust group party size, nights on location, and comfort level to uncover the authentic capital dividend.
          </p>
        </div>

        {/* Calculator Card */}
        <div className="max-w-5xl mx-auto glass-panel rounded-3xl p-6 sm:p-10 border border-white/10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Column: Sliders & Controls */}
            <div className="lg:col-span-7 flex flex-col gap-7">
              {/* Destination Selector */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#8e9cb0] block mb-2">
                  1. Choose Destination Twin Pair
                </label>
                <div className="relative">
                  <select
                    value={selectedDupeId}
                    onChange={(e) => setSelectedDupeId(e.target.value)}
                    className="w-full bg-white/[0.04] border border-white/10 text-sm text-[#f7f4ee] font-medium rounded-xl p-3.5 focus:outline-none focus:border-[#e06341] appearance-none cursor-pointer"
                  >
                    {DUPES_DATA.map((d) => (
                      <option key={d.id} value={d.id} className="bg-[#0b121e] text-white">
                        {d.originalName} ({d.originalCountry}) ➔ {d.dupeName} ({d.dupeCountry})
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-xs text-[#8e9cb0]">
                    ▼
                  </div>
                </div>
              </div>

              {/* Travelers Slider */}
              <div>
                <div className="flex justify-between items-center mb-2.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#8e9cb0] flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[#e06341]" />
                    2. Party Size
                  </label>
                  <span className="text-xs font-bold text-[#f7f4ee] bg-white/10 px-3 py-1 rounded-lg border border-white/10">
                    {travelers} {travelers === 1 ? "Traveler" : "Travelers"}
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="8"
                  value={travelers}
                  onChange={(e) => setTravelers(parseInt(e.target.value))}
                  className="w-full accent-[#e06341] bg-white/10 rounded-lg h-2 cursor-pointer"
                />
              </div>

              {/* Nights Slider */}
              <div>
                <div className="flex justify-between items-center mb-2.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#8e9cb0] flex items-center gap-1.5">
                    <Moon className="w-3.5 h-3.5 text-[#e06341]" />
                    3. Trip Duration
                  </label>
                  <span className="text-xs font-bold text-[#f7f4ee] bg-white/10 px-3 py-1 rounded-lg border border-white/10">
                    {nights} Nights
                  </span>
                </div>
                <input
                  type="range"
                  min="3"
                  max="21"
                  value={nights}
                  onChange={(e) => setNights(parseInt(e.target.value))}
                  className="w-full accent-[#e06341] bg-white/10 rounded-lg h-2 cursor-pointer"
                />
              </div>

              {/* Travel Tier Options */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#8e9cb0] block mb-2.5">
                  4. Accommodation & Dining Tier
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { label: "Boutique Comfort", mult: 1.0 },
                    { label: "Budget Backpacker", mult: 0.65 },
                    { label: "5-Star Ultra Luxury", mult: 1.65 },
                  ].map((tier) => (
                    <button
                      key={tier.label}
                      type="button"
                      onClick={() => setTierMultiplier(tier.mult)}
                      className={`text-xs py-3 px-3 rounded-xl font-medium border transition-all text-center ${
                        tierMultiplier === tier.mult
                          ? "bg-[#e06341] text-white border-[#e06341] shadow-lg shadow-[#e06341]/30 font-bold"
                          : "bg-white/[0.03] text-[#8e9cb0] border-white/10 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      {tier.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Live Savings Result Box */}
            <div className="lg:col-span-5 bg-gradient-to-b from-white/[0.06] to-white/[0.01] rounded-2xl p-6 sm:p-7 border border-white/15 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#e06341] block mb-1">
                  Verified Budget Audit
                </span>
                <h4 className="text-xl font-extrabold text-[#f7f4ee] mb-6">
                  {dupe.originalName} vs {dupe.dupeName}
                </h4>

                <div className="space-y-4">
                  {/* Original Hotspot Cost */}
                  <div className="flex justify-between items-center pb-3 border-b border-white/10">
                    <div>
                      <span className="text-xs text-[#8e9cb0] block">Stay in {dupe.originalName}</span>
                      <span className="text-[11px] text-red-400 font-medium">Congestion: {dupe.originalCrowdScore}/100</span>
                    </div>
                    <span className="text-base font-bold text-red-300 line-through">
                      ${totalOriginal.toLocaleString()}
                    </span>
                  </div>

                  {/* Dupe Cost */}
                  <div className="flex justify-between items-center pb-3 border-b border-white/10">
                    <div>
                      <span className="text-xs text-[#2dd4bf] font-semibold block">Stay in {dupe.dupeName}</span>
                      <span className="text-[11px] text-[#2dd4bf]/80 font-medium">Congestion: {dupe.dupeCrowdScore}/100 (Uncrowded)</span>
                    </div>
                    <span className="text-2xl font-extrabold text-[#2dd4bf]">
                      ${totalDupe.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Big Net Savings Highlight */}
                <div className="mt-6 p-5 rounded-2xl bg-gradient-to-tr from-[#2dd4bf]/15 to-[#2dd4bf]/5 border border-[#2dd4bf]/30 text-center">
                  <span className="text-xs uppercase font-bold text-[#2dd4bf] tracking-wider block">
                    Total Retained Capital
                  </span>
                  <div className="text-3xl sm:text-4xl font-extrabold text-[#2dd4bf] tracking-tight my-1.5 font-display">
                    ${totalSavings.toLocaleString()}
                  </div>
                  <span className="text-xs text-[#8e9cb0] block font-medium">
                    That's a <strong className="text-white">{dupe.savingsPercent}% budget reduction</strong> + <strong className="text-white">{crowdReduction}% fewer tourists</strong>
                  </span>
                </div>
              </div>

              {/* Action Button */}
              <a
                href={`#${dupe.id}`}
                className="mt-6 w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-[#e06341] text-white text-xs font-bold tracking-widest uppercase hover:brightness-110 active:scale-95 transition-all shadow-lg shadow-[#e06341]/30"
              >
                <span>Explore {dupe.dupeName} Curated Guide</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
