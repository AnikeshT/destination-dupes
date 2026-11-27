"use client";

import { useState } from "react";
import Image from "next/image";
import { DUPES_DATA, DupeDestination } from "@/data/dupes";
import { Search, Sparkles, ArrowRight, MapPin, Calendar, Check, Plane, Users } from "lucide-react";

interface ParallelComparisonsProps {
  onSelectDupe?: (dupe: DupeDestination) => void;
}

export function ParallelComparisons({ onSelectDupe }: ParallelComparisonsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filtered = DUPES_DATA.filter((d) => {
    const matchesCategory = selectedCategory === "all" || d.category === selectedCategory;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      d.originalName.toLowerCase().includes(q) ||
      d.originalCountry.toLowerCase().includes(q) ||
      d.dupeName.toLowerCase().includes(q) ||
      d.dupeCountry.toLowerCase().includes(q) ||
      d.vibe.toLowerCase().includes(q);

    return matchesCategory && matchesSearch;
  });

  return (
    <section id="explore" className="py-24 bg-[#171914] text-[#F5F0E6] relative overflow-hidden border-b border-[#F5F0E6]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#F5F0E6]/10 mb-10">
          <div>
            <span className="text-xs font-space font-bold uppercase tracking-widest text-[#D7F36A] block mb-2">
              DISCOVER TRAVEL ALTERNATIVES
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-syne tracking-tight uppercase leading-[0.98] sm:leading-[0.95]">
              EXPLORE DESTINATION
              <br />
              <span className="font-editorial italic font-normal text-[#FF673D]">
                Side-by-Side Alternatives.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-xs font-space text-[#84877F] uppercase tracking-wider leading-relaxed">
            COMPARE FAMOUS BUCKET-LIST HOTSPOTS AGAINST VETTED DESTINATIONS THAT DELIVER A SIMILAR TRAVEL FEELING WITHOUT THE INFLATED EXPENSE.
          </p>
        </div>

        {/* Search & Category Filter Controls */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-12">
          {/* Search Box */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#84877F]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search destinations (e.g. Santorini, Maldives, Amalfi, Bali, Alps)..."
              className="w-full bg-[#20241E] border border-[#F5F0E6]/15 pl-11 pr-4 py-3 text-xs text-[#F5F0E6] placeholder-[#84877F] focus:outline-none focus:border-[#D7F36A] font-space"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: "all", label: "All (8)" },
              { id: "beach", label: "Beach & Coast" },
              { id: "island", label: "Islands" },
              { id: "mountain", label: "Mountains & Alps" },
              { id: "city", label: "Historic Cities" },
              { id: "nature", label: "Wild Nature" },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`text-xs font-space uppercase tracking-wider px-3.5 py-2.5 transition-all border ${
                  selectedCategory === cat.id
                    ? "bg-[#D7F36A] text-[#171914] border-[#D7F36A] font-bold"
                    : "bg-[#20241E] text-[#84877F] border-[#F5F0E6]/15 hover:border-[#F5F0E6]/30 hover:text-white"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Comparison Cards Grid */}
        <div className="space-y-12">
          {filtered.map((dupe) => (
            <div
              key={dupe.id}
              className="bg-[#20241E] border border-[#F5F0E6]/15 p-6 sm:p-10 shadow-2xl flex flex-col justify-between"
            >
              {/* Card Header & Savings Pill */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#F5F0E6]/10 mb-8">
                <div>
                  <span className="text-[11px] font-space font-bold uppercase tracking-widest text-[#84877F] block">
                    DESTINATION SWAP // {dupe.vibe.toUpperCase()}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold font-syne uppercase text-white mt-1">
                    {dupe.originalName} ➔ {dupe.dupeName}
                  </h3>
                </div>

                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 bg-[#D7F36A] text-[#171914] text-xs font-space font-bold uppercase tracking-wider">
                    SAVE {dupe.savingsPercent}% (${dupe.savedAmount.toLocaleString()} LESS)
                  </span>
                </div>
              </div>

              {/* Two Visual Photos: Original vs Alternative */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {/* Original Hotspot */}
                <div className="bg-[#171914] border border-[#F5F0E6]/10 p-4">
                  <div className="flex items-center justify-between text-xs font-space mb-2.5">
                    <span className="text-red-400 font-bold uppercase">
                      ORIGINAL DESTINATION
                    </span>
                    <span className="text-[#84877F] uppercase">{dupe.originalCountry}</span>
                  </div>

                  <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#F5F0E6]/10 mb-3" style={{ position: "relative" }}>
                    <Image
                      src={dupe.originalImage}
                      alt={dupe.originalName}
                      fill
                      sizes="(max-width: 768px) 100vw, 550px"
                      className="object-cover filter brightness-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 text-white">
                      <h4 className="text-xl font-bold font-syne uppercase">
                        {dupe.originalName}
                      </h4>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[#F5F0E6]/10 text-xs font-space">
                    <span className="text-[#84877F]">Estimated 7-Day Stay:</span>
                    <span className="text-base font-bold text-red-400 line-through font-mono">
                      ${dupe.originalCost.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Alternative Dupe */}
                <div className="bg-[#171914] border-2 border-[#D7F36A] p-4 shadow-lg">
                  <div className="flex items-center justify-between text-xs font-space mb-2.5">
                    <span className="text-[#D7F36A] font-bold uppercase">
                      ALTERNATIVE DESTINATION
                    </span>
                    <span className="text-[#D7F36A] font-bold uppercase">{dupe.dupeCountry}</span>
                  </div>

                  <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#F5F0E6]/10 mb-3" style={{ position: "relative" }}>
                    <Image
                      src={dupe.dupeImage}
                      alt={dupe.dupeName}
                      fill
                      sizes="(max-width: 768px) 100vw, 550px"
                      className="object-cover filter brightness-95"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 text-white">
                      <h4 className="text-xl font-bold font-syne uppercase">
                        {dupe.dupeName}
                      </h4>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[#F5F0E6]/10 text-xs font-space">
                    <span className="text-[#84877F]">Estimated 7-Day Stay:</span>
                    <span className="text-xl font-extrabold text-[#D7F36A] font-mono">
                      ${dupe.dupeCost.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Clear Contextual Comparison: Why Comparable vs What Is Different */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-[#171914] border border-[#F5F0E6]/10 mb-8">
                <div>
                  <span className="text-xs font-space font-bold uppercase tracking-wider text-[#D7F36A] block mb-2">
                    ✓ WHY THEY ARE COMPARABLE
                  </span>
                  <p className="text-sm font-sans text-[#F5F0E6]/90 leading-relaxed">
                    {dupe.whyDupeWins}
                  </p>
                </div>

                <div>
                  <span className="text-xs font-space font-bold uppercase tracking-wider text-[#FF673D] block mb-2">
                    ⚡ WHAT MAKES IT DIFFERENT
                  </span>
                  <ul className="space-y-1.5 text-xs font-sans text-[#84877F]">
                    {dupe.dupeHighlights.slice(0, 2).map((h, i) => (
                      <li key={i} className="flex items-start gap-2 text-[#F5F0E6]/80">
                        <span className="text-[#D7F36A]">•</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Practical Logistics Bar & CTA */}
              <div className="pt-6 border-t border-[#F5F0E6]/10 flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="flex flex-wrap items-center gap-6 text-xs font-space text-[#84877F]">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#D7F36A]" />
                    <span>Best Time: <strong className="text-white">{dupe.bestTimeToVisit.split("(")[0]}</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Plane className="w-4 h-4 text-[#D7F36A]" />
                    <span>Gateway: <strong className="text-white">{dupe.flightHub.split("+")[0]}</strong></span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectDupe && onSelectDupe(dupe)}
                  className="w-full sm:w-auto px-8 py-3.5 bg-[#FF673D] hover:bg-[#F5F0E6] hover:text-[#171914] text-white font-space font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2"
                >
                  <span>EXPLORE THIS ALTERNATIVE</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
