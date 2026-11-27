"use client";

import { useState } from "react";
import { DUPES_DATA } from "@/data/dupes";
import { Calculator, Users, Moon, ArrowRight, ShieldCheck, DollarSign } from "lucide-react";
import { AnimeCounter } from "@/components/AnimeCounter";

export function ParallelCalculator() {
  const [selectedDupeId, setSelectedDupeId] = useState(DUPES_DATA[0].id);
  const [travelers, setTravelers] = useState(2);
  const [nights, setNights] = useState(7);
  const [tierMult, setTierMult] = useState(1.0); // 0.65 = Budget, 1.0 = Boutique, 1.65 = Luxury

  const dupe = DUPES_DATA.find((d) => d.id === selectedDupeId) || DUPES_DATA[0];

  const origDailyPerPerson = (dupe.originalCost / 2 / 7) * tierMult;
  const dupeDailyPerPerson = (dupe.dupeCost / 2 / 7) * tierMult;

  const totalOriginal = Math.round(origDailyPerPerson * travelers * nights);
  const totalDupe = Math.round(dupeDailyPerPerson * travelers * nights);
  const totalSavings = Math.max(0, totalOriginal - totalDupe);
  const crowdReduction = Math.round(((dupe.originalCrowdScore - dupe.dupeCrowdScore) / dupe.originalCrowdScore) * 100);

  return (
    <section id="savings" className="py-28 bg-[#F5F0E6] text-[#171914] relative overflow-hidden border-b border-[#171914]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#171914]/20">
          <div>
            <span className="text-xs font-space font-bold uppercase tracking-widest text-[#315CE8] block mb-2">
              TRIP SAVINGS ESTIMATOR // REAL PRICE COMPARISON
            </span>
            <h2 className="text-4xl sm:text-6xl font-extrabold font-syne tracking-tight uppercase leading-[0.95]">
              SEE HOW MUCH
              <br />
              <span className="font-editorial italic font-normal text-[#171914]/75">
                You Could Save.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-xs font-space text-[#171914]/70 uppercase tracking-wider leading-relaxed">
            CHOOSE A DESTINATION SWAP, ADJUST YOUR GROUP SIZE AND TRIP LENGTH, AND SEE YOUR ESTIMATED BUDGET DIFFERENCE BASED ON REAL TRAVEL DATA.
          </p>
        </div>

        {/* Master Centerpiece Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border-b border-[#171914]/20">
          {/* Left Column: Interactive Controls */}
          <div className="lg:col-span-6 p-8 lg:p-12 lg:border-r border-b lg:border-b-0 border-[#171914]/20 flex flex-col justify-between">
            <div className="space-y-8">
              {/* Destination Selector */}
              <div>
                <label className="text-xs font-space font-bold uppercase tracking-widest text-[#171914]/60 block mb-3">
                  01 // CHOOSE DESTINATION ALTERNATIVE
                </label>
                <select
                  value={selectedDupeId}
                  onChange={(e) => setSelectedDupeId(e.target.value)}
                  className="w-full bg-[#EFE8DA] border border-[#171914]/20 p-4 text-sm font-space font-bold uppercase text-[#171914] focus:outline-none focus:border-[#171914] cursor-pointer"
                >
                  {DUPES_DATA.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.originalName} ({d.originalCountry}) ➔ {d.dupeName} ({d.dupeCountry})
                    </option>
                  ))}
                </select>
              </div>

              {/* Travelers Control */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-xs font-space font-bold uppercase tracking-widest text-[#171914]/60 flex items-center gap-2">
                    <Users className="w-3.5 h-3.5 text-[#315CE8]" />
                    02 // NUMBER OF TRAVELERS
                  </label>
                  <span className="text-xs font-space font-bold px-3 py-1 bg-[#171914] text-[#F5F0E6]">
                    {travelers} {travelers === 1 ? "TRAVELER" : "TRAVELERS"}
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="8"
                  value={travelers}
                  onChange={(e) => setTravelers(parseInt(e.target.value))}
                  className="w-full accent-[#315CE8] bg-[#171914]/15 rounded-none h-2 cursor-pointer"
                />
              </div>

              {/* Duration Control */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-xs font-space font-bold uppercase tracking-widest text-[#171914]/60 flex items-center gap-2">
                    <Moon className="w-3.5 h-3.5 text-[#315CE8]" />
                    03 // TRIP DURATION
                  </label>
                  <span className="text-xs font-space font-bold px-3 py-1 bg-[#171914] text-[#F5F0E6]">
                    {nights} NIGHTS
                  </span>
                </div>
                <input
                  type="range"
                  min="3"
                  max="21"
                  value={nights}
                  onChange={(e) => setNights(parseInt(e.target.value))}
                  className="w-full accent-[#315CE8] bg-[#171914]/15 rounded-none h-2 cursor-pointer"
                />
              </div>

              {/* Comfort Tier Buttons */}
              <div>
                <label className="text-xs font-space font-bold uppercase tracking-widest text-[#171914]/60 block mb-3">
                  04 // TRAVEL COMFORT LEVEL
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: "Boutique", mult: 1.0 },
                    { label: "Backpacker", mult: 0.65 },
                    { label: "5-Star Luxury", mult: 1.65 },
                  ].map((t) => (
                    <button
                      key={t.label}
                      type="button"
                      onClick={() => setTierMult(t.mult)}
                      className={`text-xs py-3 px-2 font-space uppercase font-bold tracking-wider transition-all border ${
                        tierMult === t.mult
                          ? "bg-[#171914] text-[#F5F0E6] border-[#171914]"
                          : "bg-transparent text-[#171914]/70 border-[#171914]/20 hover:border-[#171914]"
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-8 mt-8 border-t border-[#171914]/15 text-xs font-space text-[#171914]/60">
              ESTIMATE METHODOLOGY: Based on average boutique lodging, local dining, and ground transit during shoulder season.
            </div>
          </div>

          {/* Right Column: Monumental Savings Centerpiece */}
          <div className="lg:col-span-6 p-8 lg:p-12 bg-[#171914] text-[#F5F0E6] flex flex-col justify-between">
            <div>
              <span className="text-xs font-space font-bold uppercase tracking-widest text-[#D7F36A] block mb-2">
                ESTIMATED MONEY SAVED
              </span>

              {/* Giant Animated Savings Hero */}
              <div className="text-6xl sm:text-7xl lg:text-8xl font-extrabold font-syne text-[#D7F36A] tracking-tighter my-4 leading-none">
                $<AnimeCounter value={totalSavings} />
              </div>

              <div className="inline-block px-3 py-1 bg-[#D7F36A]/15 border border-[#D7F36A]/30 text-[#D7F36A] text-xs font-space uppercase font-bold tracking-wider mb-8">
                {dupe.savingsPercent}% AVERAGE SAVINGS • {crowdReduction}% FEWER CROWDS
              </div>

              {/* Comparison Lineup */}
              <div className="space-y-4 pt-6 border-t border-[#F5F0E6]/15 text-xs font-space">
                <div className="flex items-center justify-between pb-3 border-b border-[#F5F0E6]/10">
                  <span className="text-[#84877F] uppercase">Original Hotspot: {dupe.originalName}</span>
                  <span className="text-red-400 line-through font-bold text-sm">
                    ${totalOriginal.toLocaleString()}
                  </span>
                </div>

                <div className="flex items-center justify-between pb-3 border-b border-[#F5F0E6]/10">
                  <span className="text-[#D7F36A] uppercase font-bold">Alternative Dupe: {dupe.dupeName}</span>
                  <span className="text-[#D7F36A] font-extrabold text-lg">
                    ${totalDupe.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Action */}
            <a
              href="#explore"
              className="mt-8 w-full py-4 bg-[#D7F36A] hover:bg-[#F5F0E6] text-[#171914] font-space font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2"
            >
              <span>EXPLORE {dupe.dupeName.toUpperCase()} DETAILS</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
