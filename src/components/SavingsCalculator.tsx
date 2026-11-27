"use client";

import { useState } from "react";
import { DUPES_DATA } from "@/data/dupes";
import { Calculator, Sparkles, TrendingDown, Users, Moon, ArrowRight } from "lucide-react";

export function SavingsCalculator() {
  const [selectedDupeId, setSelectedDupeId] = useState(DUPES_DATA[0].id);
  const [travelers, setTravelers] = useState(2);
  const [nights, setNights] = useState(7);
  const [tierMultiplier, setTierMultiplier] = useState(1.0); // 0.7 = Budget, 1.0 = Boutique, 1.6 = Luxury

  const dupe = DUPES_DATA.find((d) => d.id === selectedDupeId) || DUPES_DATA[0];

  // Base costs are per person for 7 days
  const origDailyPerPerson = (dupe.originalCost / 2 / 7) * tierMultiplier;
  const dupeDailyPerPerson = (dupe.dupeCost / 2 / 7) * tierMultiplier;

  const totalOriginal = Math.round(origDailyPerPerson * travelers * nights);
  const totalDupe = Math.round(dupeDailyPerPerson * travelers * nights);
  const totalSavings = Math.max(0, totalOriginal - totalDupe);
  const crowdReduction = Math.round(((dupe.originalCrowdScore - dupe.dupeCrowdScore) / dupe.originalCrowdScore) * 100);

  return (
    <section id="calculator" className="py-24 bg-gradient-to-b from-[#050c16] via-[#0a1727]/60 to-[#050c16] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-[#34d399]/10 text-[#34d399] border border-[#34d399]/20 uppercase tracking-wider mb-3">
            <Calculator className="w-3.5 h-3.5" />
            Interactive ROI Tool
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#f3eee3] tracking-tight">
            Calculate Your Exact Trip Savings
          </h2>
          <p className="text-[#9ba9bb] text-base mt-3">
            Adjust your group size, trip length, and travel tier to see how much money and sanity you save by picking the dupe.
          </p>
        </div>

        {/* Calculator Card */}
        <div className="max-w-5xl mx-auto glass-panel rounded-3xl p-6 sm:p-10 border border-white/15 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Column: Sliders & Controls */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              {/* Destination Selector */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#9ba9bb] block mb-2">
                  1. Choose Destination Swap
                </label>
                <select
                  value={selectedDupeId}
                  onChange={(e) => setSelectedDupeId(e.target.value)}
                  className="w-full bg-white/5 border border-white/15 text-sm text-[#f3eee3] font-medium rounded-xl p-3 focus:outline-none focus:border-[#ee7a57]"
                >
                  {DUPES_DATA.map((d) => (
                    <option key={d.id} value={d.id} className="bg-[#0a1727] text-white">
                      {d.originalName} ({d.originalCountry}) → {d.dupeName} ({d.dupeCountry})
                    </option>
                  ))}
                </select>
              </div>

              {/* Travelers Slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#9ba9bb] flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[#ee7a57]" />
                    2. Travelers in Party
                  </label>
                  <span className="text-sm font-bold text-[#f3eee3] bg-white/10 px-3 py-0.5 rounded-lg">
                    {travelers} {travelers === 1 ? "Person" : "People"}
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="8"
                  value={travelers}
                  onChange={(e) => setTravelers(parseInt(e.target.value))}
                  className="w-full accent-[#ee7a57] bg-white/10 rounded-lg h-2 cursor-pointer"
                />
              </div>

              {/* Nights Slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#9ba9bb] flex items-center gap-1.5">
                    <Moon className="w-3.5 h-3.5 text-[#ee7a57]" />
                    3. Duration of Stay
                  </label>
                  <span className="text-sm font-bold text-[#f3eee3] bg-white/10 px-3 py-0.5 rounded-lg">
                    {nights} Nights
                  </span>
                </div>
                <input
                  type="range"
                  min="3"
                  max="21"
                  value={nights}
                  onChange={(e) => setNights(parseInt(e.target.value))}
                  className="w-full accent-[#ee7a57] bg-white/10 rounded-lg h-2 cursor-pointer"
                />
              </div>

              {/* Travel Tier Options */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#9ba9bb] block mb-2">
                  4. Travel Style
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: "Boutique Comfort", mult: 1.0 },
                    { label: "Budget Backpacker", mult: 0.65 },
                    { label: "5-Star Luxury", mult: 1.65 },
                  ].map((tier) => (
                    <button
                      key={tier.label}
                      onClick={() => setTierMultiplier(tier.mult)}
                      className={`text-xs py-2.5 px-3 rounded-xl font-medium border transition-all ${
                        tierMultiplier === tier.mult
                          ? "bg-[#ee7a57] text-white border-[#ee7a57] shadow-lg shadow-[#ee7a57]/30"
                          : "bg-white/5 text-[#9ba9bb] border-white/10 hover:text-white hover:bg-white/10"
                      }`}
                    >
                      {tier.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Live Savings Result Box */}
            <div className="lg:col-span-5 bg-gradient-to-b from-white/[0.08] to-white/[0.02] rounded-2xl p-6 sm:p-7 border border-white/15 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#ee7a57] block mb-1">
                  Estimated Total Budget Comparison
                </span>
                <h4 className="text-lg font-bold text-white mb-6">
                  {dupe.originalName} vs {dupe.dupeName}
                </h4>

                <div className="space-y-4">
                  {/* Original Hotspot Cost */}
                  <div className="flex justify-between items-center pb-3 border-b border-white/10">
                    <div>
                      <span className="text-xs text-gray-400 block">Stay in {dupe.originalName}</span>
                      <span className="text-xs text-red-400">Crowd Level: {dupe.originalCrowdScore}/100</span>
                    </div>
                    <span className="text-base font-bold text-red-300 line-through">
                      ${totalOriginal.toLocaleString()}
                    </span>
                  </div>

                  {/* Dupe Cost */}
                  <div className="flex justify-between items-center pb-3 border-b border-white/10">
                    <div>
                      <span className="text-xs text-emerald-400 font-semibold block">Stay in {dupe.dupeName}</span>
                      <span className="text-xs text-emerald-300">Crowd Level: {dupe.dupeCrowdScore}/100</span>
                    </div>
                    <span className="text-xl font-extrabold text-[#34d399]">
                      ${totalDupe.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Big Net Savings Highlight */}
                <div className="mt-6 p-4 rounded-xl bg-gradient-to-tr from-[#10b981]/20 to-[#059669]/30 border border-[#34d399]/40 text-center">
                  <span className="text-xs uppercase font-bold text-emerald-300 block">
                    You Pocket & Save
                  </span>
                  <div className="text-3xl sm:text-4xl font-extrabold text-[#34d399] tracking-tight my-1">
                    ${totalSavings.toLocaleString()}
                  </div>
                  <span className="text-[11px] text-emerald-200 block font-medium">
                    That's a {dupe.savingsPercent}% reduction + {crowdReduction}% fewer tourists!
                  </span>
                </div>
              </div>

              {/* Action Button */}
              <a
                href={`#${dupe.id}`}
                className="mt-6 w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#ee7a57] text-white text-xs font-bold tracking-wider uppercase hover:brightness-110 transition-all shadow-lg shadow-[#ee7a57]/30"
              >
                <span>View {dupe.dupeName} Package Details</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
