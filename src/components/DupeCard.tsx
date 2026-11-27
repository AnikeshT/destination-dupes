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
  Star,
  MapPin
} from "lucide-react";
import { FadeIn } from "@/components/motion";

interface DupeCardProps {
  dupe: DupeDestination;
  onOpenBooking: (dupe: DupeDestination) => void;
}

export function DupeCard({ dupe, onOpenBooking }: DupeCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <FadeIn>
      <div 
        id={dupe.id}
        className="glass-panel rounded-3xl overflow-hidden border border-white/10 hover:border-[#e06341]/40 transition-all duration-500 shadow-xl flex flex-col group"
      >
        {/* Top Header Eyebrow */}
        <div className="px-6 py-4 bg-white/[0.02] border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-[11px] uppercase font-bold tracking-widest px-3 py-1 rounded-md bg-white/5 text-[#f7f4ee] border border-white/10">
              {dupe.vibe}
            </span>
            <span className="text-xs text-[#8e9cb0] font-medium">• {dupe.region}</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold px-3 py-1 rounded-full badge-savings flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Save {dupe.savingsPercent}% (${dupe.savedAmount.toLocaleString()} Kept)
            </span>
          </div>
        </div>

        {/* Side-by-Side Visual Split */}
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
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent p-5 flex flex-col justify-between">
              <span className="self-start text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md bg-red-500/80 text-white backdrop-blur-md">
                Overcrowded Hotspot
              </span>

              <div>
                <span className="text-[11px] text-gray-300 uppercase font-semibold tracking-wider">
                  Original Destination
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-tight font-serif">
                  {dupe.originalName}
                </h3>
                <p className="text-xs text-gray-300">{dupe.originalCountry}</p>

                <div className="mt-3 flex items-center justify-between pt-2 border-t border-white/20">
                  <div>
                    <span className="text-[10px] text-gray-300 uppercase block font-mono">Avg 7-Day Cost</span>
                    <span className="text-lg font-bold text-red-300 line-through">
                      ${dupe.originalCost.toLocaleString()}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-gray-300 uppercase block font-mono">Crowd Score</span>
                    <span className="text-sm font-bold text-red-400">
                      {dupe.originalCrowdScore}/100
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Vetted Dupe Column */}
          <div className="relative aspect-[16/11] sm:aspect-[4/3] overflow-hidden group/dupe" style={{ position: "relative" }}>
            <Image
              src={dupe.dupeImage}
              alt={dupe.dupeName}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover filter brightness-[0.88] group-hover/dupe:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md bg-[#2dd4bf] text-[#060b13] font-bold backdrop-blur-md">
                  Vetted Twin
                </span>
                <div className="flex items-center gap-1 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full text-xs text-[#d4a359] font-bold">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span>{dupe.rating}</span>
                  <span className="text-gray-400 font-normal">({dupe.reviewCount})</span>
                </div>
              </div>

              <div>
                <span className="text-[11px] text-[#2dd4bf] uppercase font-bold tracking-wider">
                  The Dupe Alternative
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#f7f4ee] leading-tight font-serif">
                  {dupe.dupeName}
                </h3>
                <p className="text-xs text-emerald-200">{dupe.dupeCountry}</p>

                <div className="mt-3 flex items-center justify-between pt-2 border-t border-white/20">
                  <div>
                    <span className="text-[10px] text-gray-300 uppercase block font-mono">Avg 7-Day Cost</span>
                    <span className="text-xl font-extrabold text-[#2dd4bf]">
                      ${dupe.dupeCost.toLocaleString()}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-gray-300 uppercase block font-mono">Crowd Score</span>
                    <span className="text-sm font-bold text-[#2dd4bf]">
                      {dupe.dupeCrowdScore}/100 (Tranquil)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 flex-1 flex flex-col justify-between">
          <div>
            <p className="text-sm text-[#f7f4ee] font-medium leading-relaxed">
              <span className="text-[#e06341] font-bold">Field Scout Note: </span>
              {dupe.whyDupeWins}
            </p>

            {/* Travel Specs Pill Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-5">
              <div className="bg-white/[0.03] rounded-xl p-3 border border-white/5 flex items-start gap-2.5">
                <Calendar className="w-4 h-4 text-[#e06341] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#8e9cb0] block font-mono">Best Season</span>
                  <span className="text-xs text-[#f7f4ee] font-medium leading-tight block mt-0.5">
                    {dupe.bestTimeToVisit}
                  </span>
                </div>
              </div>

              <div className="bg-white/[0.03] rounded-xl p-3 border border-white/5 flex items-start gap-2.5">
                <Plane className="w-4 h-4 text-[#e06341] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#8e9cb0] block font-mono">Flight Hub</span>
                  <span className="text-xs text-[#f7f4ee] font-medium leading-tight block mt-0.5">
                    {dupe.flightHub}
                  </span>
                </div>
              </div>

              <div className="bg-white/[0.03] rounded-xl p-3 border border-white/5 flex items-start gap-2.5">
                <Users className="w-4 h-4 text-[#e06341] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#8e9cb0] block font-mono">Stay Profile</span>
                  <span className="text-xs text-[#f7f4ee] font-medium leading-tight block mt-0.5">
                    {dupe.hotelStyle}
                  </span>
                </div>
              </div>
            </div>

            {/* Vetted Highlights */}
            <div className="mt-4">
              <span className="text-[11px] uppercase font-bold tracking-widest text-[#8e9cb0] block mb-2 font-mono">
                Verified On-Ground Highlights:
              </span>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {dupe.dupeHighlights.map((hl, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-[#f7f4ee]/90">
                    <CheckCircle className="w-3.5 h-3.5 text-[#2dd4bf] shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Expandable Itinerary */}
          {expanded && (
            <div className="mt-6 pt-6 border-t border-white/10 animate-in fade-in duration-300">
              <div className="mb-6 bg-red-950/20 rounded-2xl p-4 border border-red-500/20">
                <span className="text-xs uppercase font-bold tracking-wider text-red-400 block mb-2 font-mono">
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

              <span className="text-xs uppercase font-bold tracking-wider text-[#e06341] block mb-3 font-mono">
                Curated 5-Day Dupe Itinerary:
              </span>
              <div className="space-y-3">
                {dupe.suggestedItinerary.map((item, idx) => (
                  <div key={idx} className="bg-white/5 rounded-xl p-3.5 border border-white/5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-[#e06341]/20 text-[#e06341] font-mono">
                        {item.day}
                      </span>
                      <h5 className="text-xs font-bold text-white">{item.title}</h5>
                    </div>
                    <p className="text-xs text-[#8e9cb0] mt-1.5 leading-relaxed pl-1">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Bottom Card Controls */}
          <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-4">
            <button
              onClick={() => setExpanded(!expanded)}
              className="text-xs font-semibold text-[#8e9cb0] hover:text-[#f7f4ee] flex items-center gap-1 transition-colors"
            >
              {expanded ? (
                <>
                  <span>Collapse Itinerary</span>
                  <ChevronUp className="w-4 h-4" />
                </>
              ) : (
                <>
                  <span>View 5-Day Breakdown</span>
                  <ChevronDown className="w-4 h-4" />
                </>
              )}
            </button>

            <button
              onClick={() => onOpenBooking(dupe)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#e06341] to-[#d45634] text-white text-xs font-bold tracking-wider uppercase hover:brightness-110 active:scale-95 transition-all shadow-md shadow-[#e06341]/20"
            >
              <span>Unlock Dupe Itinerary</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </FadeIn>
  );
}
