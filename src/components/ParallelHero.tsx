"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, Sparkles, Compass, Check, ArrowDownRight } from "lucide-react";
import { DUPES_DATA } from "@/data/dupes";

export function ParallelHero() {
  const [activeTab, setActiveTab] = useState(0);

  const featuredPairs = [
    {
      dreamName: "Maldives",
      dreamCountry: "South Asia",
      dreamCost: "$6,500",
      dreamImg: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1000&q=80",
      altName: "Lakshadweep",
      altCountry: "India",
      altCost: "$1,950",
      altImg: "https://images.unsplash.com/photo-1589556264800-08ae9e129a8c?auto=format&fit=crop&w=1000&q=80",
      savings: "$4,550",
      savingsPct: "70%",
      vibe: "Crystal Atolls & Reefs",
    },
    {
      dreamName: "Santorini",
      dreamCountry: "Greece",
      dreamCost: "$4,200",
      dreamImg: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1000&q=80",
      altName: "Paros",
      altCountry: "Greece",
      altCost: "$1,600",
      altImg: "https://images.unsplash.com/photo-1601581875309-fafbf2d3ed3a?auto=format&fit=crop&w=1000&q=80",
      savings: "$2,600",
      savingsPct: "62%",
      vibe: "Cycladic Whitewashed Alleys",
    },
    {
      dreamName: "Positano / Amalfi",
      dreamCountry: "Italy",
      dreamCost: "$4,850",
      dreamImg: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1000&q=80",
      altName: "Ksamil",
      altCountry: "Albania",
      altCost: "$1,350",
      altImg: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1000&q=80",
      savings: "$3,500",
      savingsPct: "72%",
      vibe: "Pastel Cliffs & Azure Sea",
    },
    {
      dreamName: "Swiss Alps",
      dreamCountry: "Switzerland",
      dreamCost: "$5,600",
      dreamImg: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1000&q=80",
      altName: "Svaneti",
      altCountry: "Georgia",
      altCost: "$1,420",
      altImg: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=1000&q=80",
      savings: "$4,180",
      savingsPct: "75%",
      vibe: "5,000m Glacial Peaks",
    },
  ];

  const currentPair = featuredPairs[activeTab];

  return (
    <section className="relative min-h-[95svh] bg-[#171914] text-[#F5F0E6] flex flex-col justify-between pt-28 pb-12 px-4 sm:px-8 lg:px-12 overflow-hidden selection:bg-[#D7F36A] selection:text-[#171914]">
      {/* Subtle Grid Linework Background */}
      <div className="absolute inset-0 border-x border-[#F5F0E6]/10 max-w-7xl mx-auto pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#F5F0E606_1px,transparent_1px),linear-gradient(to_bottom,#F5F0E606_1px,transparent_1px)] bg-[size:5rem_5rem] pointer-events-none" />

      {/* Main Container */}
      <div className="relative z-10 max-w-7xl mx-auto w-full my-auto py-8">
        {/* Value Proposition Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#D7F36A] text-[#171914] text-xs font-space font-bold uppercase tracking-widest mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          <span>SMART TRAVEL ALTERNATIVES</span>
        </div>

        {/* Master Headline */}
        <div className="max-w-4xl mb-6">
          <h1 className="text-3xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold font-syne leading-[0.98] sm:leading-[0.95] tracking-tight uppercase text-[#F5F0E6] break-words">
            LOVE THE DESTINATION.
            <br />
            <span className="font-editorial italic font-normal text-[#FF673D]">
              Not The Price.
            </span>
          </h1>

          <p className="text-lg sm:text-2xl font-light text-[#F5F0E6]/85 font-sans mt-6 max-w-2xl leading-relaxed">
            Discover beautiful, more affordable alternatives to the world's most popular travel destinations. Same turquoise waters, mountain peaks, and cultural charm—for up to 75% less.
          </p>
        </div>

        {/* Primary & Secondary Call to Actions */}
        <div className="flex flex-wrap items-center gap-4 mb-14">
          <a
            href="#finder"
            className="px-8 py-4 bg-[#D7F36A] hover:bg-[#F5F0E6] text-[#171914] font-space font-bold text-xs uppercase tracking-widest transition-all flex items-center gap-2.5 shadow-xl"
          >
            <span>FIND MY DESTINATION DUPE</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href="#explore"
            className="px-7 py-4 bg-transparent border border-[#F5F0E6]/25 hover:border-[#F5F0E6] text-[#F5F0E6] font-space font-semibold text-xs uppercase tracking-widest transition-all flex items-center gap-2"
          >
            <span>EXPLORE DESTINATIONS</span>
            <ArrowDownRight className="w-4 h-4" />
          </a>
        </div>

        {/* Immediate 5-Second Visual Comparison Card Showcase */}
        <div className="bg-[#20241E] border border-[#F5F0E6]/15 p-6 sm:p-8 shadow-2xl">
          {/* Quick Tabs: "Dreaming of the Maldives?", "Dreaming of Santorini?", etc. */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 border-b border-[#F5F0E6]/10 mb-6 gap-3">
            <span className="text-xs font-space font-bold uppercase tracking-wider text-[#84877F] shrink-0">
              FEATURED COMPARISONS:
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {featuredPairs.map((pair, idx) => (
                <button
                  key={pair.dreamName}
                  onClick={() => setActiveTab(idx)}
                  className={`text-xs font-space font-bold uppercase tracking-wider px-3.5 py-1.5 transition-all border ${
                    activeTab === idx
                      ? "bg-[#D7F36A] text-[#171914] border-[#D7F36A]"
                      : "bg-transparent text-[#84877F] border-[#F5F0E6]/15 hover:text-white"
                  }`}
                >
                  {pair.dreamName} ➔ {pair.altName}
                </button>
              ))}
            </div>
          </div>

          {/* Two Side-by-Side Visual Comparison Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {/* The Expensive Dream */}
            <div className="relative p-5 bg-[#171914] border border-[#F5F0E6]/10 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-space mb-3">
                  <span className="px-2.5 py-0.5 bg-[#FF673D]/20 text-[#FF673D] border border-[#FF673D]/30 font-bold uppercase">
                    DREAMING OF
                  </span>
                  <span className="text-[#84877F] uppercase">{currentPair.dreamCountry}</span>
                </div>

                <div className="relative aspect-[16/10] w-full overflow-hidden mb-4 border border-[#F5F0E6]/10" style={{ position: "relative" }}>
                  <Image
                    src={currentPair.dreamImg}
                    alt={currentPair.dreamName}
                    fill
                    sizes="(max-width: 768px) 100vw, 500px"
                    className="object-cover filter brightness-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 text-white">
                    <h3 className="text-2xl font-extrabold font-syne uppercase">
                      {currentPair.dreamName}
                    </h3>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#F5F0E6]/10 text-xs font-space">
                <span className="text-[#84877F]">Estimated 7-Day Stay:</span>
                <span className="text-lg font-bold text-red-400 font-mono line-through">
                  {currentPair.dreamCost}
                </span>
              </div>
            </div>

            {/* The Affordable Vetted Alternative */}
            <div className="relative p-5 bg-[#171914] border-2 border-[#D7F36A] flex flex-col justify-between shadow-lg">
              <div>
                <div className="flex items-center justify-between text-xs font-space mb-3">
                  <span className="px-2.5 py-0.5 bg-[#D7F36A] text-[#171914] font-bold uppercase">
                    EXPLORE THE ALTERNATIVE
                  </span>
                  <span className="text-[#D7F36A] font-bold uppercase">
                    SAVE {currentPair.savingsPct} ({currentPair.savings})
                  </span>
                </div>

                <div className="relative aspect-[16/10] w-full overflow-hidden mb-4 border border-[#F5F0E6]/10" style={{ position: "relative" }}>
                  <Image
                    src={currentPair.altImg}
                    alt={currentPair.altName}
                    fill
                    sizes="(max-width: 768px) 100vw, 500px"
                    className="object-cover filter brightness-95"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white">
                    <div>
                      <h3 className="text-2xl font-extrabold font-syne uppercase text-white">
                        {currentPair.altName}
                      </h3>
                      <span className="text-xs font-space text-[#D7F36A] block">
                        {currentPair.altCountry} • {currentPair.vibe}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#F5F0E6]/10 text-xs font-space">
                <span className="text-[#84877F]">Estimated 7-Day Stay:</span>
                <span className="text-2xl font-extrabold text-[#D7F36A] font-mono">
                  {currentPair.altCost}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Proof Strip */}
      <div className="relative z-10 max-w-7xl mx-auto w-full pt-4 border-t border-[#F5F0E6]/10 flex flex-wrap items-center justify-between text-xs font-space text-[#84877F] uppercase tracking-wider">
        <div>
          8 VETTED DESTINATIONS WITH ESTIMATED TRAVEL COSTS & ITINERARIES
        </div>
        <div className="text-[#D7F36A] font-bold">
          SCROLL DOWN TO COMPARE DESTINATIONS ↓
        </div>
      </div>
    </section>
  );
}
