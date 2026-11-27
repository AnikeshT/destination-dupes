"use client";

import { useState, useMemo } from "react";
import { DUPES_DATA, DupeDestination } from "@/data/dupes";
import { DupeCard } from "@/components/DupeCard";
import { Search, SlidersHorizontal, ArrowUpDown } from "lucide-react";

interface DupeExplorerProps {
  onOpenBooking: (dupe: DupeDestination) => void;
}

export function DupeExplorer({ onOpenBooking }: DupeExplorerProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedVibe, setSelectedVibe] = useState<string>("All");
  const [sortBy, setSortBy] = useState<"savings" | "crowd" | "price">("savings");

  const vibes = ["All", "Beach & Riviera", "Alpine & Lakes", "Island Escape", "Cultural & Historic", "Exotic Tropical"];

  const filteredDupes = useMemo(() => {
    return DUPES_DATA.filter((item) => {
      const matchesSearch =
        item.originalName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.dupeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.originalCountry.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.dupeCountry.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.whyDupeWins.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesVibe = selectedVibe === "All" || item.vibe === selectedVibe;

      return matchesSearch && matchesVibe;
    }).sort((a, b) => {
      if (sortBy === "savings") {
        return b.savingsPercent - a.savingsPercent;
      }
      if (sortBy === "crowd") {
        return a.dupeCrowdScore - b.dupeCrowdScore;
      }
      if (sortBy === "price") {
        return a.dupeCost - b.dupeCost;
      }
      return 0;
    });
  }, [searchTerm, selectedVibe, sortBy]);

  return (
    <section id="explorer" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-[#ee7a57]/10 text-[#ee7a57] border border-[#ee7a57]/20 uppercase tracking-wider mb-3">
              Curated Dupe Directory
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#f3eee3] tracking-tight">
              Explore 2026 Destination Dupes
            </h2>
            <p className="text-[#9ba9bb] text-base mt-2 max-w-2xl">
              Filter by travel style, compare verified price reductions, and find your uncrowded paradise.
            </p>
          </div>

          <div className="text-sm text-[#9ba9bb] font-medium bg-white/5 px-4 py-2 rounded-xl border border-white/5 self-start md:self-auto">
            Showing <span className="text-[#f3eee3] font-bold">{filteredDupes.length}</span> verified pairs
          </div>
        </div>

        {/* Filter & Search Bar Controls */}
        <div className="glass-panel rounded-2xl p-4 sm:p-5 mb-10 shadow-lg flex flex-col lg:flex-row gap-4 items-center justify-between border border-white/10">
          {/* Search Input */}
          <div className="relative w-full lg:w-96">
            <Search className="w-4 h-4 text-[#9ba9bb] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by hotspot (e.g. Amalfi, Santorini, Bali)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm text-[#f3eee3] placeholder-[#9ba9bb] focus:outline-none focus:border-[#ee7a57] transition-colors"
            />
          </div>

          {/* Vibe Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 scrollbar-none">
            {vibes.map((v) => (
              <button
                key={v}
                onClick={() => setSelectedVibe(v)}
                className={`text-xs font-medium px-3.5 py-2 rounded-xl whitespace-nowrap transition-all ${
                  selectedVibe === v
                    ? "bg-[#ee7a57] text-white shadow-md shadow-[#ee7a57]/30"
                    : "bg-white/5 text-[#9ba9bb] hover:text-[#f3eee3] hover:bg-white/10"
                }`}
              >
                {v}
              </button>
            ))}
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <ArrowUpDown className="w-4 h-4 text-[#9ba9bb]" />
            <span className="text-xs text-[#9ba9bb] whitespace-nowrap">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-white/5 border border-white/10 text-xs text-[#f3eee3] rounded-xl px-3 py-2 focus:outline-none focus:border-[#ee7a57]"
            >
              <option value="savings" className="bg-[#0a1727] text-white">
                Highest Savings %
              </option>
              <option value="crowd" className="bg-[#0a1727] text-white">
                Lowest Crowd Score
              </option>
              <option value="price" className="bg-[#0a1727] text-white">
                Price: Low to High
              </option>
            </select>
          </div>
        </div>

        {/* Dupe Cards Grid */}
        {filteredDupes.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredDupes.map((dupe) => (
              <DupeCard key={dupe.id} dupe={dupe} onOpenBooking={onOpenBooking} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 glass-panel rounded-3xl border border-white/10">
            <p className="text-lg text-[#f3eee3] font-semibold">No destination dupes found matching your search.</p>
            <p className="text-sm text-[#9ba9bb] mt-1">Try clearing your filters or search for another destination.</p>
            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedVibe("All");
              }}
              className="mt-4 px-5 py-2 rounded-xl bg-[#ee7a57] text-white text-xs font-bold uppercase tracking-wider"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
