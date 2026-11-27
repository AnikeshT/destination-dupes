"use client";

import { useState, useMemo } from "react";
import { DUPES_DATA, DupeDestination } from "@/data/dupes";
import { DupeCard } from "@/components/DupeCard";
import { Search, ArrowUpDown, Compass } from "lucide-react";
import { SplitText, FadeIn } from "@/components/motion";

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
    <section id="explorer" className="py-32 relative bg-[#060b13]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <div>
            <FadeIn>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-[#e06341]/10 text-[#e06341] border border-[#e06341]/20 uppercase tracking-widest mb-3 font-mono">
                03 / THE 2026 INDEX
              </div>
            </FadeIn>
            <SplitText
              text="Curated Destination Dupes Directory"
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#f7f4ee] tracking-tight"
            />
            <p className="text-[#8e9cb0] text-base mt-3 max-w-xl">
              Compare verified price reductions, crowd metrics, and vetted boutique stays across 6 signature global dupe pairs.
            </p>
          </div>

          <div className="text-xs font-mono text-[#8e9cb0] bg-white/5 px-4 py-2.5 rounded-xl border border-white/10 self-start md:self-auto shrink-0">
            INDEXED: <span className="text-[#f7f4ee] font-bold">{filteredDupes.length}</span> PAIRS
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="glass-panel rounded-2xl p-4 sm:p-5 mb-12 shadow-2xl flex flex-col lg:flex-row gap-4 items-center justify-between border border-white/10">
          {/* Search Input */}
          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-[#8e9cb0] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search e.g. Amalfi, Santorini, Bali..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm text-[#f7f4ee] placeholder-[#8e9cb0] focus:outline-none focus:border-[#e06341] transition-colors"
            />
          </div>

          {/* Vibe Filter Pills with Proper Padding & Scroll */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 scrollbar-none px-1">
            {vibes.map((v) => (
              <button
                key={v}
                onClick={() => setSelectedVibe(v)}
                className={`text-xs font-semibold px-4 py-2 rounded-xl whitespace-nowrap transition-all ${
                  selectedVibe === v
                    ? "bg-[#e06341] text-white shadow-md shadow-[#e06341]/30"
                    : "bg-white/5 text-[#8e9cb0] hover:text-[#f7f4ee] hover:bg-white/10"
                }`}
              >
                {v}
              </button>
            ))}
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end shrink-0">
            <ArrowUpDown className="w-4 h-4 text-[#8e9cb0]" />
            <span className="text-xs text-[#8e9cb0] whitespace-nowrap font-mono">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-white/5 border border-white/10 text-xs text-[#f7f4ee] rounded-xl px-3 py-2 focus:outline-none focus:border-[#e06341]"
            >
              <option value="savings" className="bg-[#0b1422] text-white">
                Highest Savings %
              </option>
              <option value="crowd" className="bg-[#0b1422] text-white">
                Lowest Crowd Score
              </option>
              <option value="price" className="bg-[#0b1422] text-white">
                Price: Low to High
              </option>
            </select>
          </div>
        </div>

        {/* Dupe Cards Grid */}
        {filteredDupes.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
            {filteredDupes.map((dupe) => (
              <DupeCard key={dupe.id} dupe={dupe} onOpenBooking={onOpenBooking} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 glass-panel rounded-3xl border border-white/10">
            <Compass className="w-10 h-10 text-[#8e9cb0] mx-auto mb-3" />
            <p className="text-lg text-[#f7f4ee] font-semibold">No destination dupes found matching your query.</p>
            <p className="text-sm text-[#8e9cb0] mt-1">Try resetting your search query or picking another style.</p>
            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedVibe("All");
              }}
              className="mt-5 px-5 py-2.5 rounded-xl bg-[#e06341] text-white text-xs font-bold uppercase tracking-wider"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
