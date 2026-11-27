"use client";

import { useState } from "react";
import Image from "next/image";
import { DUPES_DATA, DupeDestination } from "@/data/dupes";
import { ArrowRight, RotateCcw, Sparkles, MapPin, Check, Heart } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ParallelFinderProps {
  onOpenBooking?: (dupe: DupeDestination) => void;
}

export function ParallelFinder({ onOpenBooking }: ParallelFinderProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [maxBudget, setMaxBudget] = useState<number>(2000);
  const [activeMood, setActiveMood] = useState<string>("peaceful");

  const filtered = DUPES_DATA.filter((d) => {
    const catMatch = selectedCategory === "all" || d.category === selectedCategory;
    const budgetMatch = d.dupeCost <= maxBudget;
    return catMatch && budgetMatch;
  });

  const matchedDupe = filtered.length > 0 ? filtered[0] : DUPES_DATA[0];

  const resetFilters = () => {
    setSelectedCategory("all");
    setMaxBudget(2000);
    setActiveMood("peaceful");
  };

  return (
    <section id="finder" className="py-24 bg-[#171914] text-[#F5F0E6] relative overflow-hidden border-b border-[#F5F0E6]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#F5F0E6]/10 mb-12">
          <div>
            <span className="text-xs font-space font-bold uppercase tracking-widest text-[#FF673D] block mb-2">
              INTERACTIVE TRAVEL MATCHMAKER
            </span>
            <h2 className="text-4xl sm:text-6xl font-extrabold font-syne tracking-tight uppercase leading-[0.95]">
              FIND A DESTINATION
              <br />
              <span className="font-editorial italic font-normal text-[#D7F36A]">
                Like The One You Love.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-xs font-space text-[#84877F] uppercase tracking-wider leading-relaxed">
            SELECT WHAT SCENERY YOU'RE CRAVING AND YOUR TARGET BUDGET. WE'LL INSTANTLY MATCH YOU WITH A VETTED ALTERNATIVE DESTINATION.
          </p>
        </div>

        {/* Console Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border border-[#F5F0E6]/15 bg-[#20241E]">
          {/* Left Questions Panel */}
          <div className="lg:col-span-7 p-8 lg:p-12 lg:border-r border-b lg:border-b-0 border-[#F5F0E6]/10 flex flex-col justify-between">
            <div className="space-y-8">
              {/* Question 1: Scenery */}
              <div>
                <label className="text-xs font-space font-bold uppercase tracking-widest text-[#84877F] block mb-3">
                  01 // WHAT SCENERY ARE YOU CRAVING?
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {[
                    { id: "all", label: "Any Scenery" },
                    { id: "beach", label: "Beach & Coast" },
                    { id: "island", label: "Islands & Atolls" },
                    { id: "mountain", label: "Alpine Mountains" },
                    { id: "city", label: "Historic Cities" },
                    { id: "nature", label: "Volcanic Wilds" },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedCategory(item.id)}
                      className={`text-xs font-space uppercase tracking-wider p-3 text-left border transition-all ${
                        selectedCategory === item.id
                          ? "bg-[#D7F36A] text-[#171914] border-[#D7F36A] font-bold"
                          : "bg-[#171914] text-[#84877F] border-[#F5F0E6]/10 hover:border-[#F5F0E6]/30 hover:text-[#F5F0E6]"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Question 2: Target 7-Day Budget */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-xs font-space font-bold uppercase tracking-widest text-[#84877F]">
                    02 // MAXIMUM 7-DAY BUDGET (FOR TWO)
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
                  <span>$1,350 (Budget)</span>
                  <span>$1,900 (Boutique)</span>
                  <span>$2,500 (Luxury)</span>
                </div>
              </div>

              {/* Question 3: Travel Style */}
              <div>
                <label className="text-xs font-space font-bold uppercase tracking-widest text-[#84877F] block mb-3">
                  03 // TRAVEL STYLE
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "peaceful", label: "Peaceful & Quiet" },
                    { id: "culture", label: "Food & Culture" },
                    { id: "adventure", label: "Active Adventure" },
                  ].map((style) => (
                    <button
                      key={style.id}
                      type="button"
                      onClick={() => setActiveMood(style.id)}
                      className={`text-xs py-3 px-2 font-space uppercase tracking-wider text-center border transition-all ${
                        activeMood === style.id
                          ? "bg-[#FF673D] text-white border-[#FF673D] font-bold"
                          : "bg-transparent text-[#84877F] border-[#F5F0E6]/10 hover:border-[#F5F0E6]/30 hover:text-[#F5F0E6]"
                      }`}
                    >
                      {style.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 mt-8 border-t border-[#F5F0E6]/10 flex items-center justify-between text-xs font-space">
              <span className="text-[#84877F]">MATCHMAKER ACTIVE</span>
              <button
                onClick={resetFilters}
                className="text-[#D7F36A] hover:underline flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>RESET OPTIONS</span>
              </button>
            </div>
          </div>

          {/* Right Result Card */}
          <div className="lg:col-span-5 p-8 lg:p-10 bg-[#171914] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={matchedDupe.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="flex-1 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-space font-bold uppercase tracking-widest text-[#D7F36A]">
                      YOUR RECOMMENDED MATCH
                    </span>
                    <span className="text-xs font-space font-bold px-2.5 py-0.5 bg-[#D7F36A] text-[#171914]">
                      SAVE ${matchedDupe.savedAmount.toLocaleString()}
                    </span>
                  </div>

                  {/* Photo Frame */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#F5F0E6]/15 mb-4" style={{ position: "relative" }}>
                    <Image
                      src={matchedDupe.dupeImage}
                      alt={matchedDupe.dupeName}
                      fill
                      sizes="(max-width: 1024px) 100vw, 500px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <span className="text-[10px] font-space uppercase text-[#84877F] block">
                        ALTERNATIVE TO {matchedDupe.originalName.toUpperCase()}
                      </span>
                      <h4 className="text-2xl font-extrabold font-syne uppercase text-white mt-0.5">
                        {matchedDupe.dupeName}, {matchedDupe.dupeCountry}
                      </h4>
                    </div>
                  </div>

                  {/* Pricing Comparison */}
                  <div className="p-3.5 bg-[#20241E] border border-[#F5F0E6]/10 flex items-center justify-between text-xs font-space mb-4">
                    <div>
                      <span className="text-[#84877F] block text-[10px]">ORIGINAL HOTSPOT</span>
                      <span className="text-red-400 line-through font-bold">
                        ${matchedDupe.originalCost.toLocaleString()}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[#D7F36A] block text-[10px] font-bold">ALTERNATIVE</span>
                      <span className="text-base text-[#D7F36A] font-extrabold">
                        ${matchedDupe.dupeCost.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-[#84877F] leading-relaxed font-sans mb-4">
                    "{matchedDupe.whyDupeWins}"
                  </p>
                </div>

                {/* Primary Button */}
                <button
                  type="button"
                  onClick={() => onOpenBooking && onOpenBooking(matchedDupe)}
                  className="w-full py-4 bg-[#D7F36A] hover:bg-[#F5F0E6] text-[#171914] font-space font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 mt-4"
                >
                  <span>SEE FULL TRIP DETAILS & ITINERARY</span>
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
