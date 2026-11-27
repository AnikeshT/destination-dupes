"use client";

import { useState } from "react";
import Image from "next/image";
import { DupeDestination } from "@/data/dupes";
import { 
  Sparkles, 
  Users, 
  DollarSign, 
  Plane, 
  Calendar, 
  CheckCircle, 
  XCircle, 
  ChevronDown, 
  ChevronUp, 
  ArrowRight,
  Star
} from "lucide-react";

interface DupeCardProps {
  dupe: DupeDestination;
  onOpenBooking: (dupe: DupeDestination) => void;
}

export function DupeCard({ dupe, onOpenBooking }: DupeCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div 
      id={dupe.id}
      className="glass-panel rounded-3xl overflow-hidden border border-white/10 hover:border-[#ee7a57]/40 transition-all duration-300 shadow-xl flex flex-col group"
    >
      {/* Top Banner: Swap Direction */}
      <div className="px-6 py-4 bg-white/5 border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-xs uppercase font-bold tracking-wider px-2.5 py-1 rounded-md bg-white/10 text-[#f3eee3]">
            {dupe.vibe}
          </span>
          <span className="text-xs text-[#9ba9bb] font-medium">• {dupe.region}</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold px-3 py-1 rounded-full badge-savings flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" />
            Save {dupe.savingsPercent}% (${dupe.savedAmount.toLocaleString()} Saved)
          </span>
        </div>
      </div>

      {/* Side-by-Side Images & Cost Comparison */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/10 relative" style={{ position: "relative" }}>
        {/* Original Hotspot Column */}
        <div className="relative aspect-[16/11] sm:aspect-[4/3] overflow-hidden group/orig" style={{ position: "relative" }}>
          <Image
            src={dupe.originalImage}
            alt={dupe.originalName}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover filter brightness-[0.7] group-hover/orig:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-5 flex flex-col justify-between">
            <span className="self-start text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-red-500/80 text-white backdrop-blur-md">
              Overcrowded Hotspot
            </span>

            <div>
              <span className="text-xs text-gray-300 uppercase font-semibold tracking-wider">
                Original Destination
              </span>
              <h3 className="text-xl font-bold text-white leading-tight">
                {dupe.originalName}, {dupe.originalCountry}
              </h3>

              <div className="mt-2 flex items-center justify-between pt-2 border-t border-white/20">
                <div>
                  <span className="text-[10px] text-gray-300 uppercase block">Avg 7-Day Cost</span>
                  <span className="text-lg font-bold text-red-300 line-through">
                    ${dupe.originalCost.toLocaleString()}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-gray-300 uppercase block">Crowd Index</span>
                  <span className="text-sm font-bold text-red-400">
                    {dupe.originalCrowdScore}/100 (Severe)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* The Vetted Dupe Column */}
        <div className="relative aspect-[16/11] sm:aspect-[4/3] overflow-hidden group/dupe" style={{ position: "relative" }}>
          <Image
            src={dupe.dupeImage}
            alt={dupe.dupeName}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover filter brightness-[0.85] group-hover/dupe:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#10b981] text-white backdrop-blur-md">
                Verified Dupe
              </span>
              <div className="flex items-center gap-1 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full text-xs text-[#f59e0b] font-bold">
                <Star className="w-3.5 h-3.5 fill-current" />
                <span>{dupe.rating}</span>
                <span className="text-gray-400 font-normal">({dupe.reviewCount})</span>
              </div>
            </div>

            <div>
              <span className="text-xs text-[#34d399] uppercase font-bold tracking-wider">
                The Recommended Alternative
              </span>
              <h3 className="text-xl font-bold text-[#f3eee3] leading-tight">
                {dupe.dupeName}, {dupe.dupeCountry}
              </h3>

              <div className="mt-2 flex items-center justify-between pt-2 border-t border-white/20">
                <div>
                  <span className="text-[10px] text-gray-300 uppercase block">Avg 7-Day Cost</span>
                  <span className="text-xl font-extrabold text-[#34d399]">
                    ${dupe.dupeCost.toLocaleString()}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-gray-300 uppercase block">Crowd Index</span>
                  <span className="text-sm font-bold text-[#34d399]">
                    {dupe.dupeCrowdScore}/100 (Peaceful)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Middle Content: Why It Wins & Highlights */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-sm text-[#f3eee3] font-medium leading-relaxed">
            <span className="text-[#ee7a57] font-bold">Why Dupe Wins: </span>
            {dupe.whyDupeWins}
          </p>

          {/* Quick Badges: Travel Specs */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-4">
            <div className="bg-white/5 rounded-xl p-3 border border-white/5 flex items-start gap-2.5">
              <Calendar className="w-4 h-4 text-[#ee7a57] shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] uppercase font-bold text-[#9ba9bb] block">Best Window</span>
                <span className="text-xs text-[#f3eee3] font-medium leading-tight block">
                  {dupe.bestTimeToVisit}
                </span>
              </div>
            </div>

            <div className="bg-white/5 rounded-xl p-3 border border-white/5 flex items-start gap-2.5">
              <Plane className="w-4 h-4 text-[#ee7a57] shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] uppercase font-bold text-[#9ba9bb] block">Flight Gateway</span>
                <span className="text-xs text-[#f3eee3] font-medium leading-tight block">
                  {dupe.flightHub}
                </span>
              </div>
            </div>

            <div className="bg-white/5 rounded-xl p-3 border border-white/5 flex items-start gap-2.5">
              <Users className="w-4 h-4 text-[#ee7a57] shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] uppercase font-bold text-[#9ba9bb] block">Stay Style</span>
                <span className="text-xs text-[#f3eee3] font-medium leading-tight block">
                  {dupe.hotelStyle}
                </span>
              </div>
            </div>
          </div>

          {/* Highlight Points */}
          <div className="mt-4">
            <span className="text-xs uppercase font-bold tracking-wider text-[#9ba9bb] block mb-2">
              Verified Dupe Highlights:
            </span>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {dupe.dupeHighlights.map((hl, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-[#f3eee3]/90">
                  <CheckCircle className="w-3.5 h-3.5 text-[#10b981] shrink-0 mt-0.5" />
                  <span>{hl}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Expandable Itinerary Drawer */}
        {expanded && (
          <div className="mt-6 pt-6 border-t border-white/10 animate-in fade-in duration-300">
            {/* Drawbacks of original */}
            <div className="mb-6 bg-red-950/20 rounded-2xl p-4 border border-red-500/20">
              <span className="text-xs uppercase font-bold tracking-wider text-red-400 block mb-2">
                What you avoid by skipping {dupe.originalName}:
              </span>
              <ul className="space-y-1.5">
                {dupe.originalDrawbacks.map((db, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-xs text-red-200">
                    <XCircle className="w-3.5 h-3.5 text-red-400 shrink-0" />
                    <span>{db}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Suggested 5-Day Itinerary */}
            <span className="text-xs uppercase font-bold tracking-wider text-[#ee7a57] block mb-3">
              Curated 5-Day Dupe Itinerary:
            </span>
            <div className="space-y-3">
              {dupe.suggestedItinerary.map((item, idx) => (
                <div key={idx} className="bg-white/5 rounded-xl p-3.5 border border-white/5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-[#ee7a57]/20 text-[#ee7a57]">
                      {item.day}
                    </span>
                    <h5 className="text-xs font-bold text-white">{item.title}</h5>
                  </div>
                  <p className="text-xs text-[#9ba9bb] mt-1.5 leading-relaxed pl-1">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bottom Actions */}
        <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-4">
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-xs font-semibold text-[#9ba9bb] hover:text-[#f3eee3] flex items-center gap-1 transition-colors"
          >
            {expanded ? (
              <>
                <span>Hide Detailed Itinerary</span>
                <ChevronUp className="w-4 h-4" />
              </>
            ) : (
              <>
                <span>View 5-Day Itinerary & Breakdown</span>
                <ChevronDown className="w-4 h-4" />
              </>
            )}
          </button>

          <button
            onClick={() => onOpenBooking(dupe)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#ee7a57] to-[#e66c48] text-white text-xs font-bold tracking-wide uppercase hover:brightness-110 active:scale-95 transition-all shadow-md shadow-[#ee7a57]/20"
          >
            <span>Plan & Book Dupe</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
