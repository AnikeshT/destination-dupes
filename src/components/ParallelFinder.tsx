"use client";

import { useState } from "react";
import Image from "next/image";
import { DUPES_DATA, DupeDestination } from "@/data/dupes";
import { Sparkles, ArrowRight, RotateCcw, MapPin, DollarSign, Users, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ParallelFinderProps {
  onOpenBooking?: (dupe: DupeDestination) => void;
}

export function ParallelFinder({ onOpenBooking }: ParallelFinderProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [maxBudget, setMaxBudget] = useState<number>(2000);
  const [activeMood, setActiveMood] = useState<string>("solitude");

  const filtered = DUPES_DATA.filter((d) => {
    const catMatch = selectedCategory === "all" || d.category === selectedCategory;
    const budgetMatch = d.dupeCost <= maxBudget;
    return catMatch && budgetMatch;
  });

  const matchedDupe = filtered.length > 0 ? filtered[0] : DUPES_DATA[0];

  const resetFilters = () => {
    setSelectedCategory("all");
    setMaxBudget(2200);
    setActiveMood("solitude");
  };

  return (
    <section id="finder" className="py-28 bg-[#171914] text-[#F5F0E6] relative overflow-hidden border-b border-[#F5F0E6]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#F5F0E6]/10">
          <div>
            <span className="text-xs font-space font-bold uppercase tracking-widest text-[#FF673D] block mb-2">
              VOL. 05 // VISUAL DISCOVERY INTERFACE
            </span>
            <h2 className="text-4xl sm:text-6xl font-extrabold font-syne tracking-tight uppercase leading-[0.95]">
              MATCH YOUR
              <br />
              <span className="font-editorial italic font-normal text-[#D7F36A]">
                Parallel Twin.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-xs font-space text-[#84877F] uppercase tracking-wider leading-relaxed">
            SELECT YOUR DESIRED TERRAIN BIOME AND 7-DAY BUDGET THRESHOLD. OUR ARBITRAGE INDEX MATCHES YOU TO THE SECRET PARALLEL COORDINATE.
          </p>
        </div>

        {/* Discovery Interface Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border-b border-[#F5F0E6]/10">
          {/* Left Selection Controls */}
          <div className="lg:col-span-7 p-8 lg:p-12 lg:border-r border-b lg:border-b-0 border-[#F5F0E6]/10 flex flex-col justify-between">
            <div className="space-y-8">
              {/* Category Biomes */}
              <div>
                <label className="text-xs font-space font-bold uppercase tracking-widest text-[#84877F] block mb-4">
                  01 // SELECT GEOGRAPHIC BIOME
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {[
                    { id: "all", label: "Any Biome" },
                    { id: "beach", label: "Azure Coast" },
                    { id: "island", label: "Coral Atolls" },
                    { id: "mountain", label: "Alpine Glaciers" },
                    { id: "city", label: "Historic Edo" },
                    { id: "nature", label: "Volcanic Wild" },
                  ].map((biome) => (
                    <button
                      key={biome.id}
                      type="button"
                      onClick={() => setSelectedCategory(biome.id)}
                      className={`text-xs font-space uppercase tracking-wider p-3.5 text-left border transition-all ${
                        selectedCategory === biome.id
                          ? "bg-[#D7F36A] text-[#171914] border-[#D7F36A] font-bold"
                          : "bg-[#20241E] text-[#84877F] border-[#F5F0E6]/10 hover:border-[#F5F0E6]/30 hover:text-[#F5F0E6]"
                      }`}
                    >
                      {biome.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Budget Slider */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-xs font-space font-bold uppercase tracking-widest text-[#84877F]">
                    02 // 7-DAY BUDGET CEILING (PER COUPLE)
                  </label>
                  <span className="text-sm font-space font-bold px-3 py-1 bg-[#D7F36A] text-[#171914]">
                    UP TO ${maxBudget.toLocaleString()}
                  </span>
                </div>
                <input
                  type="range"
                  min="1350"
                  max="2500"
                  step="50"
                  value={maxBudget}
                  onChange={(e) => setMaxBudget(parseInt(e.target.value))}
                  className="w-full accent-[#D7F36A] bg-[#F5F0E6]/15 h-2 cursor-pointer"
                />
                <div className="flex justify-between text-[11px] font-space text-[#84877F] mt-2">
                  <span>$1,350 (Ultra Arbitrage)</span>
                  <span>$1,900 (Boutique)</span>
                  <span>$2,500 (5-Star Luxury)</span>
                </div>
              </div>

              {/* Travel Mood */}
              <div>
                <label className="text-xs font-space font-bold uppercase tracking-widest text-[#84877F] block mb-3">
                  03 // PRIMARY TRAVEL INTENTION
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "solitude", label: "Radical Solitude" },
                    { id: "gastronomy", label: "Food & Wine" },
                    { id: "adventure", label: "Wild Nature" },
                  ].map((mood) => (
                    <button
                      key={mood.id}
                      type="button"
                      onClick={() => setActiveMood(mood.id)}
                      className={`text-xs py-2.5 px-2 font-space uppercase tracking-wider text-center border transition-all ${
                        activeMood === mood.id
                          ? "bg-[#FF673D] text-white border-[#FF673D] font-bold"
                          : "bg-transparent text-[#84877F] border-[#F5F0E6]/10 hover:border-[#F5F0E6]/30 hover:text-[#F5F0E6]"
                      }`}
                    >
                      {mood.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-8 mt-8 border-t border-[#F5F0E6]/10 flex items-center justify-between text-xs font-space">
              <span className="text-[#84877F]">ARBITRAGE ALGORITHM ACTIVE</span>
              <button
                onClick={resetFilters}
                className="text-[#D7F36A] hover:underline flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>RESET CRITERIA</span>
              </button>
            </div>
          </div>

          {/* Right Reveal Canvas */}
          <div className="lg:col-span-5 p-8 lg:p-12 bg-[#20241E] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={matchedDupe.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="flex-1 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-space font-bold uppercase tracking-widest text-[#D7F36A]">
                      VETTED PARALLEL MATCH
                    </span>
                    <span className="text-xs font-space font-bold px-2 py-0.5 bg-[#D7F36A] text-[#171914]">
                      SAVE {matchedDupe.savingsPercent}%
                    </span>
                  </div>

                  {/* Photographic Frame */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#F5F0E6]/15 mb-6" style={{ position: "relative" }}>
                    <Image
                      src={matchedDupe.dupeImage}
                      alt={matchedDupe.dupeName}
                      fill
                      sizes="(max-width: 1024px) 100vw, 500px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#171914] via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4">
                      <span className="text-[10px] font-space uppercase text-[#84877F] tracking-wider block">
                        PARALLEL ALTERNATIVE TO {matchedDupe.originalName.toUpperCase()}
                      </span>
                      <h3 className="text-2xl font-extrabold font-syne text-[#F5F0E6]">
                        {matchedDupe.dupeName}, {matchedDupe.dupeCountry}
                      </h3>
                    </div>
                  </div>

                  {/* Pricing Comparison */}
                  <div className="p-4 bg-[#171914] border border-[#F5F0E6]/10 flex items-center justify-between text-xs font-space mb-4">
                    <div>
                      <span className="text-[#84877F] block text-[10px]">ORIGINAL HOTSPOT</span>
                      <span className="text-red-400 line-through font-bold">
                        ${matchedDupe.originalCost.toLocaleString()}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[#D7F36A] block text-[10px]">PARALLEL TWIN</span>
                      <span className="text-[#D7F36A] font-extrabold text-base">
                        ${matchedDupe.dupeCost.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-[#84877F] leading-relaxed font-sans mb-4">
                    "{matchedDupe.whyDupeWins}"
                  </p>
                </div>

                {/* Blueprint Action */}
                <button
                  type="button"
                  onClick={() => onOpenBooking && onOpenBooking(matchedDupe)}
                  className="w-full py-4 bg-[#FF673D] hover:bg-[#F5F0E6] hover:text-[#171914] text-white font-space font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 mt-4"
                >
                  <span>UNLOCK 5-DAY BLUEPRINT</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
