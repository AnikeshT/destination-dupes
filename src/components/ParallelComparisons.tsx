"use client";

import { useState } from "react";
import Image from "next/image";
import { DUPES_DATA, DupeDestination } from "@/data/dupes";
import { Sparkles, MoveHorizontal, ArrowRight, MapPin, DollarSign, Users, AlertCircle, CheckCircle2, ChevronRight } from "lucide-react";
import { AnimeCounter } from "@/components/AnimeCounter";

interface ParallelComparisonsProps {
  onSelectDupe?: (dupe: DupeDestination) => void;
}

export function ParallelComparisons({ onSelectDupe }: ParallelComparisonsProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const dupe = DUPES_DATA[selectedIdx];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const pct = Math.max(5, Math.min(95, (x / rect.width) * 100));
    setSliderPos(pct);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.touches[0].clientX - rect.left;
    const pct = Math.max(5, Math.min(95, (x / rect.width) * 100));
    setSliderPos(pct);
  };

  return (
    <section id="matches" className="py-28 bg-[#171914] text-[#F5F0E6] relative overflow-hidden border-b border-[#F5F0E6]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 pb-8 border-b border-[#F5F0E6]/10">
          <div>
            <span className="text-xs font-space font-bold uppercase tracking-widest text-[#D7F36A] block mb-2">
              VOL. 03 // EDITORIAL COMPARISON ENGINE
            </span>
            <h2 className="text-4xl sm:text-6xl font-extrabold font-syne tracking-tight uppercase">
              SPLIT THE REALITY:
              <br />
              <span className="font-editorial italic font-normal text-[#FF673D]">
                Hotspot vs Parallel Twin
              </span>
            </h2>
          </div>
          <div className="max-w-md text-xs font-space text-[#84877F] leading-relaxed uppercase tracking-wider">
            DRAG THE DIVIDER LINE HORIZONTALLY TO PEEL BACK OVERPRICED HOTSPOTS AND REVEAL THE UNTOUCHED TWIN CODES BENEATH.
          </div>
        </div>

        {/* Destination Pair Selector Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none mb-10 border-b border-[#F5F0E6]/10">
          {DUPES_DATA.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => setSelectedIdx(idx)}
              className={`text-xs font-space px-4 py-3 whitespace-nowrap transition-all uppercase tracking-wider font-semibold border ${
                selectedIdx === idx
                  ? "bg-[#D7F36A] text-[#171914] border-[#D7F36A]"
                  : "bg-transparent text-[#84877F] hover:text-[#F5F0E6] border-[#F5F0E6]/15 hover:border-[#F5F0E6]/40"
              }`}
            >
              {item.originalName} ➔ {item.dupeName}
            </button>
          ))}
        </div>

        {/* Master Interactive Comparison Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          {/* Left / Center: Interactive Before/After Split Viewer */}
          <div className="lg:col-span-8">
            <div
              onMouseDown={() => setIsDragging(true)}
              onMouseUp={() => setIsDragging(false)}
              onMouseLeave={() => setIsDragging(false)}
              onMouseMove={handleMouseMove}
              onTouchStart={() => setIsDragging(true)}
              onTouchEnd={() => setIsDragging(false)}
              onTouchMove={handleTouchMove}
              className="relative aspect-[16/10] sm:aspect-[21/11] w-full overflow-hidden cursor-ew-resize select-none border border-[#F5F0E6]/20 bg-[#20241E] shadow-2xl"
              style={{ position: "relative" }}
            >
              {/* Base Layer: Verified Dupe (Right/Bottom) */}
              <div className="absolute inset-0" style={{ position: "absolute" }}>
                <Image
                  src={dupe.dupeImage}
                  alt={dupe.dupeName}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 800px"
                  className="object-cover filter brightness-[0.92] contrast-105"
                />

                {/* Dupe HUD */}
                <div
                  className="absolute top-4 sm:top-6 right-4 sm:right-6 z-20 pointer-events-none text-right max-w-[46%] p-3 bg-black/60 backdrop-blur-md border border-[#D7F36A]/30 transition-opacity duration-200"
                  style={{ opacity: sliderPos < 88 ? 1 : 0 }}
                >
                  <span className="px-2.5 py-0.5 bg-[#D7F36A] text-[#171914] text-[10px] font-space font-bold uppercase tracking-wider block sm:inline-block">
                    PARALLEL TWIN // VETTED
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold font-syne text-white mt-1.5 leading-tight truncate">
                    {dupe.dupeName}
                  </h3>
                  <div className="text-[11px] font-space text-[#D7F36A] font-semibold mt-0.5 truncate">
                    {dupe.dupeCountry} • {dupe.vibe}
                  </div>
                  <div className="mt-2 text-xl sm:text-2xl font-extrabold font-syne text-[#D7F36A]">
                    ${dupe.dupeCost.toLocaleString()}{" "}
                    <span className="text-[10px] text-white/70 font-normal font-space">/ 7 days</span>
                  </div>
                </div>
              </div>

              {/* Overlaid Layer: Overcrowded Hotspot (Left/Top with clipPath) */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  position: "absolute",
                  clipPath: `polygon(0% 0%, ${sliderPos}% 0%, ${sliderPos}% 100%, 0% 100%)`,
                }}
              >
                <Image
                  src={dupe.originalImage}
                  alt={dupe.originalName}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 800px"
                  className="object-cover filter brightness-[0.7] contrast-110"
                />

                {/* Hotspot HUD */}
                <div
                  className="absolute top-4 sm:top-6 left-4 sm:left-6 z-20 pointer-events-none max-w-[46%] p-3 bg-black/60 backdrop-blur-md border border-[#FF673D]/30 transition-opacity duration-200"
                  style={{ opacity: sliderPos > 12 ? 1 : 0 }}
                >
                  <span className="px-2.5 py-0.5 bg-[#FF673D] text-white text-[10px] font-space font-bold uppercase tracking-wider block sm:inline-block">
                    HOTSPOT // OVERPRICED
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold font-syne text-white mt-1.5 leading-tight truncate">
                    {dupe.originalName}
                  </h3>
                  <div className="text-[11px] font-space text-red-300 font-semibold mt-0.5 truncate">
                    {dupe.originalCountry} • Severe Congestion
                  </div>
                  <div className="mt-2 text-xl sm:text-2xl font-extrabold font-syne text-red-400 line-through">
                    ${dupe.originalCost.toLocaleString()}{" "}
                    <span className="text-[10px] text-white/70 font-normal font-space">/ 7 days</span>
                  </div>
                </div>
              </div>

              {/* Draggable Line & Handle */}
              <div
                className="absolute top-0 bottom-0 z-30 pointer-events-none"
                style={{ left: `${sliderPos}%`, transform: "translateX(-50%)" }}
              >
                <div className="w-[2px] h-full bg-[#D7F36A] shadow-[0_0_15px_#D7F36A]" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#171914] text-[#D7F36A] border-2 border-[#D7F36A] flex items-center justify-center shadow-xl">
                  <MoveHorizontal className="w-4 h-4 animate-pulse" />
                </div>
              </div>

              {/* Bottom Peel Ticker */}
              <div className="absolute bottom-4 left-6 right-6 z-20 pointer-events-none flex items-center justify-between text-xs font-space">
                <span className="bg-[#171914]/80 text-[#84877F] px-3 py-1 border border-white/10 hidden sm:inline-block">
                  DRAG SLIDER HORIZONTALLY
                </span>
                <span className="bg-[#171914]/90 text-[#D7F36A] px-3 py-1 border border-[#D7F36A]/40 font-bold ml-auto">
                  RETAINED: ${dupe.savedAmount.toLocaleString()} ({dupe.savingsPercent}%)
                </span>
              </div>
            </div>

            {/* Topographic Verdict Text */}
            <div className="mt-6 p-6 bg-[#20241E] border border-[#F5F0E6]/10">
              <span className="text-xs font-space uppercase font-bold tracking-widest text-[#FF673D] block mb-2">
                TOPOGRAPHIC INTELLIGENCE & VERDICT
              </span>
              <p className="text-base font-editorial italic text-[#F5F0E6]/90 leading-relaxed">
                "{dupe.whyDupeWins}"
              </p>
            </div>
          </div>

          {/* Right Column: Line-by-Line Financial Audit & Facts */}
          <div className="lg:col-span-4 bg-[#20241E] p-8 border border-[#F5F0E6]/15 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#F5F0E6]/10 mb-6">
                <span className="text-xs font-space uppercase font-bold tracking-widest text-[#84877F]">
                  7-DAY COST AUDIT
                </span>
                <span className="text-xs font-space font-bold px-2 py-0.5 bg-[#D7F36A] text-[#171914]">
                  -{dupe.savingsPercent}%
                </span>
              </div>

              {/* Line Items */}
              <div className="space-y-4 text-xs font-space pb-6 border-b border-[#F5F0E6]/10">
                <div className="flex items-center justify-between">
                  <span className="text-[#84877F]">Boutique Accommodation</span>
                  <div className="text-right">
                    <span className="text-red-400 line-through mr-2 font-mono">
                      ${Math.round(dupe.originalCost * 0.55).toLocaleString()}
                    </span>
                    <span className="text-[#D7F36A] font-bold font-mono">
                      ${Math.round(dupe.dupeCost * 0.5).toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[#84877F]">Dining & Local Wine (2p)</span>
                  <div className="text-right">
                    <span className="text-red-400 line-through mr-2 font-mono">
                      ${Math.round(dupe.originalCost * 0.28).toLocaleString()}
                    </span>
                    <span className="text-[#D7F36A] font-bold font-mono">
                      ${Math.round(dupe.dupeCost * 0.32).toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[#84877F]">Local Transit & Excursions</span>
                  <div className="text-right">
                    <span className="text-red-400 line-through mr-2 font-mono">
                      ${Math.round(dupe.originalCost * 0.17).toLocaleString()}
                    </span>
                    <span className="text-[#D7F36A] font-bold font-mono">
                      ${Math.round(dupe.dupeCost * 0.18).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Big Total Retained */}
              <div className="py-6 border-b border-[#F5F0E6]/10">
                <span className="text-[11px] font-space uppercase text-[#84877F] tracking-wider block">
                  NET CAPITAL SAVED
                </span>
                <div className="text-4xl font-extrabold font-syne text-[#D7F36A] my-1">
                  ${dupe.savedAmount.toLocaleString()}
                </div>
                <span className="text-[11px] font-space text-[#84877F] block">
                  Based on verified average shoulder season rates.
                </span>
              </div>

              {/* Logistics Summary */}
              <div className="py-6 space-y-2 text-xs font-sans text-[#F5F0E6]/80">
                <div>
                  <strong className="font-space uppercase text-[#D7F36A] text-[10px] block">FLIGHT GATEWAY:</strong>
                  {dupe.flightHub}
                </div>
                <div>
                  <strong className="font-space uppercase text-[#D7F36A] text-[10px] block">IDEAL WINDOW:</strong>
                  {dupe.bestTimeToVisit}
                </div>
              </div>
            </div>

            {/* Action */}
            <button
              onClick={() => onSelectDupe && onSelectDupe(dupe)}
              className="w-full py-4 bg-[#FF673D] hover:bg-[#F5F0E6] hover:text-[#171914] text-white font-space font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 mt-4"
            >
              <span>INSPECT 5-DAY BLUEPRINT</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
