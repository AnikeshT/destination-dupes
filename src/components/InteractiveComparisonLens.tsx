"use client";

import { useState, useRef, useEffect, MouseEvent, TouchEvent } from "react";
import Image from "next/image";
import { DUPES_DATA } from "@/data/dupes";
import { Sparkles, MoveHorizontal, ArrowRight, ShieldCheck, Star } from "lucide-react";
import { SplitText, FadeIn } from "@/components/motion";

export function InteractiveComparisonLens() {
  const [activeDupeIdx, setActiveDupeIdx] = useState(0);
  const [sliderPos, setSliderPos] = useState(50); // percentage 0 - 100
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const dupe = DUPES_DATA[activeDupeIdx];

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(5, Math.min(95, (x / rect.width) * 100));
    setSliderPos(percentage);
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (isDragging) {
      handleMove(e.clientX);
    }
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  return (
    <section id="compare" className="py-32 relative bg-[#060b13] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div>
            <FadeIn>
              <span className="text-xs font-semibold tracking-widest uppercase text-[#e06341] block mb-3">
                02 / INTERACTIVE DUAL LENS
              </span>
            </FadeIn>
            <SplitText
              text="Drag to Reveal the Geographic Twin"
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#f7f4ee] tracking-tight"
            />
            <p className="text-[#8e9cb0] text-base mt-3 max-w-xl font-normal">
              Slide back and forth to inspect identical natural topography and compare cost vs crowd density in real time.
            </p>
          </div>

          {/* Destination Selector Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none max-w-full">
            {DUPES_DATA.map((d, idx) => (
              <button
                key={d.id}
                onClick={() => setActiveDupeIdx(idx)}
                className={`text-xs font-semibold px-4 py-2.5 rounded-xl whitespace-nowrap transition-all ${
                  activeDupeIdx === idx
                    ? "bg-[#e06341] text-white shadow-lg shadow-[#e06341]/30"
                    : "glass-panel text-[#8e9cb0] hover:text-[#f7f4ee] hover:bg-white/5"
                }`}
              >
                {d.originalName} ➔ {d.dupeName}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Comparison Canvas */}
        <div
          ref={containerRef}
          onMouseDown={() => setIsDragging(true)}
          onMouseUp={() => setIsDragging(false)}
          onMouseLeave={() => setIsDragging(false)}
          onMouseMove={handleMouseMove}
          onTouchStart={() => setIsDragging(true)}
          onTouchEnd={() => setIsDragging(false)}
          onTouchMove={handleTouchMove}
          className="relative aspect-[16/10] sm:aspect-[21/10] w-full rounded-3xl overflow-hidden cursor-ew-resize select-none border border-white/10 shadow-2xl"
          style={{ position: "relative" }}
        >
          {/* Base Layer: Verified Dupe (Right / Bottom) */}
          <div className="absolute inset-0" style={{ position: "absolute" }}>
            <Image
              src={dupe.dupeImage}
              alt={dupe.dupeName}
              fill
              priority
              sizes="100vw"
              className="object-cover filter brightness-[0.88] contrast-105"
            />
            {/* Dupe Floating HUD (Right Corner) */}
            <div className="absolute top-6 right-6 z-20 pointer-events-none text-right">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#2dd4bf]/20 text-[#2dd4bf] border border-[#2dd4bf]/30 backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5" />
                Vetted Dupe
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#f7f4ee] mt-2 leading-tight">
                {dupe.dupeName}
              </h3>
              <p className="text-sm font-semibold text-[#8e9cb0]">{dupe.dupeCountry}</p>
              <div className="mt-2 text-xl sm:text-2xl font-extrabold text-[#2dd4bf]">
                ${dupe.dupeCost.toLocaleString()} <span className="text-xs text-gray-300 font-normal">/ 7 days</span>
              </div>
              <span className="text-xs font-medium text-emerald-300 block mt-0.5">
                Crowd Score: {dupe.dupeCrowdScore}/100 (Tranquil)
              </span>
            </div>
          </div>

          {/* Top Layer: Original Hotspot with Clip Path */}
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
              sizes="100vw"
              className="object-cover filter brightness-[0.72] contrast-110"
            />
            {/* Original Floating HUD (Left Corner) */}
            <div className="absolute top-6 left-6 z-20 pointer-events-none">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-red-500/80 text-white backdrop-blur-md">
                Overcrowded Hotspot
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-2 leading-tight">
                {dupe.originalName}
              </h3>
              <p className="text-sm font-semibold text-gray-300">{dupe.originalCountry}</p>
              <div className="mt-2 text-xl sm:text-2xl font-extrabold text-red-300 line-through">
                ${dupe.originalCost.toLocaleString()} <span className="text-xs text-gray-400 font-normal">/ 7 days</span>
              </div>
              <span className="text-xs font-medium text-red-400 block mt-0.5">
                Crowd Score: {dupe.originalCrowdScore}/100 (Severe Congestion)
              </span>
            </div>
          </div>

          {/* Draggable Divider Handle Line */}
          <div
            className="absolute top-0 bottom-0 z-30 pointer-events-none"
            style={{ left: `${sliderPos}%`, transform: "translateX(-50%)" }}
          >
            <div className="w-0.5 h-full bg-gradient-to-b from-white/20 via-white to-white/20 shadow-[0_0_15px_rgba(255,255,255,0.7)]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#e06341] text-white shadow-xl shadow-[#e06341]/50 border-2 border-white flex items-center justify-center">
              <MoveHorizontal className="w-5 h-5 animate-pulse" />
            </div>
          </div>

          {/* Bottom Bar Floating Indicator */}
          <div className="absolute bottom-6 left-6 right-6 z-20 pointer-events-none flex items-center justify-between">
            <div className="glass-panel px-4 py-2 rounded-xl text-xs font-semibold text-white/90 hidden sm:flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#e06341] animate-ping" />
              <span>Drag slider horizontally to peel back the layers</span>
            </div>

            <div className="glass-panel px-4 py-2 rounded-xl text-xs font-extrabold text-[#2dd4bf] ml-auto">
              Net Savings: ${dupe.savedAmount.toLocaleString()} ({dupe.savingsPercent}%)
            </div>
          </div>
        </div>

        {/* Detailed Ground Intelligence Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="glass-panel rounded-2xl p-6 border border-white/5">
            <span className="text-xs uppercase font-bold tracking-wider text-[#e06341] block mb-1">
              Topographic Verdict
            </span>
            <p className="text-sm text-[#f7f4ee] font-medium leading-relaxed">
              "{dupe.whyDupeWins}"
            </p>
          </div>

          <div className="glass-panel rounded-2xl p-6 border border-white/5">
            <span className="text-xs uppercase font-bold tracking-wider text-[#2dd4bf] block mb-1">
              Prime Travel Window & Logistics
            </span>
            <p className="text-xs text-[#8e9cb0] leading-relaxed">
              <strong>Best Window:</strong> {dupe.bestTimeToVisit} <br />
              <strong>Gateway:</strong> {dupe.flightHub}
            </p>
          </div>

          <div className="glass-panel rounded-2xl p-6 border border-white/5 flex items-center justify-between">
            <div>
              <span className="text-xs uppercase font-bold tracking-wider text-white block mb-0.5">
                Vetted Stays Standard
              </span>
              <p className="text-xs text-[#8e9cb0]">{dupe.hotelStyle}</p>
            </div>
            <a
              href={`#${dupe.id}`}
              className="px-4 py-2.5 rounded-xl bg-[#e06341] text-white text-xs font-bold uppercase tracking-wider hover:brightness-110 active:scale-95 transition-all shrink-0 ml-3"
            >
              View Full Guide
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
