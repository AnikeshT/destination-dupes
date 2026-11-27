"use client";

import { useState } from "react";
import Image from "next/image";
import { DUPES_DATA, DupeDestination } from "@/data/dupes";
import { Sparkles, ArrowRight, MoveHorizontal, MapPin, DollarSign, Users, Compass, Check } from "lucide-react";
import { SplitText, FadeIn } from "@/components/motion";

interface SurrealMatchesProps {
  onSelectDupe?: (dupe: DupeDestination) => void;
}

export function SurrealMatches({ onSelectDupe }: SurrealMatchesProps) {
  const [activeLensIdx, setActiveLensIdx] = useState(0);
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const lensDupe = DUPES_DATA[activeLensIdx];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(5, Math.min(95, (x / rect.width) * 100));
    setSliderPos(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.touches[0].clientX - rect.left;
    const percentage = Math.max(5, Math.min(95, (x / rect.width) * 100));
    setSliderPos(percentage);
  };

  const filteredMatches = selectedCategory === "all"
    ? DUPES_DATA
    : DUPES_DATA.filter((d) => d.category === selectedCategory);

  return (
    <section id="matches" className="py-32 bg-[#040711] relative overflow-hidden">
      {/* Background Decorative Blur */}
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-[#b8a4f9]/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div>
            <FadeIn>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-space font-semibold tracking-widest uppercase bg-white/[0.04] text-[#ccff00] border border-[#ccff00]/30 mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                03 / EDITORIAL DESTINATION MATCHES
              </span>
            </FadeIn>
            <SplitText
              text="Eight Parallel Worlds. One Fraction of the Cost."
              className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#fbf8f3] font-syne tracking-tight"
            />
            <p className="text-base sm:text-lg text-[#8e9cb0] font-sans mt-4 max-w-2xl">
              Inspect vetted geographic twins side-by-side. Peel back the layers of overhyped tourism hotspots to reveal untouched alternatives.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: "all", label: "All Matches" },
              { id: "beach", label: "Beach & Riviera" },
              { id: "island", label: "Islands" },
              { id: "mountain", label: "Mountain & Alps" },
              { id: "city", label: "Historic Cities" },
              { id: "nature", label: "Wild Nature" },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`text-xs font-space font-semibold uppercase tracking-wider px-4 py-2.5 rounded-xl transition-all ${
                  selectedCategory === cat.id
                    ? "bg-[#ff5733] text-white shadow-lg shadow-[#ff5733]/30"
                    : "bg-white/[0.04] text-[#8e9cb0] hover:text-white hover:bg-white/[0.08] border border-white/10"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Feature 1: The Interactive Dimensional Lens (Peel-back slider) */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-4 overflow-x-auto pb-2 scrollbar-none">
            <span className="text-xs font-space font-bold uppercase tracking-wider text-[#b8a4f9]">
              DRAG SLIDER TO PEEL BACK HOTSPOT:
            </span>
            <div className="flex items-center gap-2">
              {DUPES_DATA.map((d, idx) => (
                <button
                  key={d.id}
                  onClick={() => setActiveLensIdx(idx)}
                  className={`text-xs font-space px-3 py-1.5 rounded-lg whitespace-nowrap transition-all ${
                    activeLensIdx === idx
                      ? "bg-[#ccff00] text-black font-bold"
                      : "bg-white/5 text-[#8e9cb0] hover:text-white"
                  }`}
                >
                  {d.originalName} ➔ {d.dupeName}
                </button>
              ))}
            </div>
          </div>

          <div
            onMouseDown={() => setIsDragging(true)}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}
            onMouseMove={handleMouseMove}
            onTouchStart={() => setIsDragging(true)}
            onTouchEnd={() => setIsDragging(false)}
            onTouchMove={handleTouchMove}
            className="relative aspect-[16/10] sm:aspect-[21/10] w-full rounded-3xl overflow-hidden cursor-ew-resize select-none border border-white/15 shadow-2xl glass-panel-surreal"
            style={{ position: "relative" }}
          >
            {/* Dupe Layer (Right/Underneath) */}
            <div className="absolute inset-0" style={{ position: "absolute" }}>
              <Image
                src={lensDupe.dupeImage}
                alt={lensDupe.dupeName}
                fill
                priority
                sizes="100vw"
                className="object-cover filter brightness-[0.9] contrast-105"
              />
              <div className="absolute top-6 right-6 z-20 pointer-events-none text-right">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-space font-bold bg-[#ccff00]/20 text-[#ccff00] border border-[#ccff00]/40 backdrop-blur-md">
                  <Sparkles className="w-3.5 h-3.5" />
                  Twin Dupe: {lensDupe.dupeName}
                </span>
                <p className="text-xs text-emerald-200 mt-2 font-space">
                  Crowd Score: {lensDupe.dupeCrowdScore}/100 (Uncrowded)
                </p>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#ccff00] font-syne mt-1">
                  ${lensDupe.dupeCost.toLocaleString()} <span className="text-xs text-white/70 font-normal">/ 7 days</span>
                </div>
              </div>
            </div>

            {/* Original Hotspot Layer (Left/Clipped) */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                position: "absolute",
                clipPath: `polygon(0% 0%, ${sliderPos}% 0%, ${sliderPos}% 100%, 0% 100%)`,
              }}
            >
              <Image
                src={lensDupe.originalImage}
                alt={lensDupe.originalName}
                fill
                priority
                sizes="100vw"
                className="object-cover filter brightness-[0.72] contrast-110"
              />
              <div className="absolute top-6 left-6 z-20 pointer-events-none">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-space font-bold bg-red-500/80 text-white backdrop-blur-md">
                  Overpriced: {lensDupe.originalName}
                </span>
                <p className="text-xs text-red-300 mt-2 font-space">
                  Crowd Score: {lensDupe.originalCrowdScore}/100 (Congested)
                </p>
                <div className="text-2xl sm:text-3xl font-extrabold text-red-400 font-syne mt-1 line-through">
                  ${lensDupe.originalCost.toLocaleString()} <span className="text-xs text-white/70 font-normal">/ 7 days</span>
                </div>
              </div>
            </div>

            {/* Drag Handle Divider */}
            <div
              className="absolute top-0 bottom-0 z-30 pointer-events-none"
              style={{ left: `${sliderPos}%`, transform: "translateX(-50%)" }}
            >
              <div className="w-0.5 h-full bg-gradient-to-b from-white/20 via-white to-white/20 shadow-[0_0_20px_rgba(255,255,255,0.8)]" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#ff5733] text-white shadow-xl shadow-[#ff5733]/50 border-2 border-white flex items-center justify-center">
                <MoveHorizontal className="w-5 h-5 animate-pulse" />
              </div>
            </div>

            {/* Bottom Bar Info */}
            <div className="absolute bottom-5 left-5 right-5 z-20 pointer-events-none flex items-center justify-between">
              <span className="text-xs font-space text-white/80 bg-black/60 px-3.5 py-1.5 rounded-lg backdrop-blur-md hidden sm:inline-block">
                Drag handle to reveal geographic twin
              </span>
              <span className="text-xs font-space font-bold text-[#ccff00] bg-black/70 px-4 py-2 rounded-xl backdrop-blur-md border border-[#ccff00]/30 ml-auto">
                Retained Savings: ${lensDupe.savedAmount.toLocaleString()} ({lensDupe.savingsPercent}%)
              </span>
            </div>
          </div>
        </div>

        {/* Feature 2: Rich Editorial Match Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMatches.map((dupe) => (
            <div
              key={dupe.id}
              className="glass-panel rounded-3xl overflow-hidden border border-white/10 hover:border-[#ff5733]/50 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5"
            >
              <div>
                {/* Image Composition */}
                <div className="relative aspect-[16/10] w-full overflow-hidden" style={{ position: "relative" }}>
                  <Image
                    src={dupe.dupeImage}
                    alt={dupe.dupeName}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090e1a] via-transparent to-black/30" />

                  {/* Savings Tag */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-space font-bold bg-[#ccff00]/20 text-[#ccff00] border border-[#ccff00]/30 backdrop-blur-md">
                      SAVE {dupe.savingsPercent}% (${dupe.savedAmount.toLocaleString()})
                    </span>
                  </div>

                  {/* Vibe Pill */}
                  <div className="absolute top-4 right-4 z-10">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-space uppercase text-white/90 bg-black/50 backdrop-blur-md border border-white/10">
                      {dupe.vibe}
                    </span>
                  </div>

                  {/* Bottom Text Over Image */}
                  <div className="absolute bottom-3 left-4 right-4 z-10">
                    <span className="text-[11px] font-space text-[#b8a4f9] uppercase tracking-wider">
                      ALTERNATIVE TO {dupe.originalName} ({dupe.originalCountry})
                    </span>
                    <h4 className="text-xl font-extrabold text-[#fbf8f3] font-syne leading-tight mt-0.5">
                      {dupe.dupeName}
                    </h4>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6">
                  <p className="text-xs text-[#8e9cb0] font-sans leading-relaxed line-clamp-3 mb-5">
                    "{dupe.whyDupeWins}"
                  </p>

                  <div className="space-y-2.5 pt-4 border-t border-white/10 text-xs font-sans">
                    <div className="flex items-center justify-between">
                      <span className="text-[#8e9cb0] flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#ff5733]" /> Gateway
                      </span>
                      <span className="text-[#fbf8f3] font-medium">{dupe.flightHub.split("+")[0]}</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-[#8e9cb0] flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-[#ccff00]" /> Crowd Score
                      </span>
                      <span className="text-[#ccff00] font-bold font-space">
                        {dupe.dupeCrowdScore}/100 (Quiet)
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-[#8e9cb0] flex items-center gap-1.5">
                        <DollarSign className="w-3.5 h-3.5 text-[#ff8c00]" /> 7-Day Stay
                      </span>
                      <div className="text-right">
                        <span className="text-xs text-red-400 line-through mr-2 font-space">
                          ${dupe.originalCost.toLocaleString()}
                        </span>
                        <span className="text-sm font-bold text-[#ccff00] font-space">
                          ${dupe.dupeCost.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card Footer Button */}
              <div className="p-6 pt-0">
                <button
                  onClick={() => onSelectDupe && onSelectDupe(dupe)}
                  className="w-full py-3 rounded-xl bg-white/[0.04] hover:bg-[#ff5733] text-[#fbf8f3] hover:text-white font-space font-semibold text-xs uppercase tracking-wider border border-white/10 hover:border-[#ff5733] transition-all flex items-center justify-center gap-2 group/btn"
                >
                  <span>Explore Blueprint & Itinerary</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-1" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
