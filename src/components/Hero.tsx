"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { Sparkles, ArrowRight, TrendingUp, Users, ShieldCheck, DollarSign } from "lucide-react";
import { DUPES_DATA } from "@/data/dupes";
import { SplitText, FadeIn, ease } from "@/components/motion";
import { AnimeCounter } from "@/components/AnimeCounter";

export function Hero() {
  const [selectedHotspot, setSelectedHotspot] = useState(DUPES_DATA[0].id);
  const currentDupe = DUPES_DATA.find((d) => d.id === selectedHotspot) || DUPES_DATA[0];

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0.2]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[96svh] pt-32 pb-20 flex flex-col justify-center overflow-hidden isolate"
    >
      {/* Background Image with Parallax & Scrim */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 -z-10 overflow-hidden will-change-transform">
        <Image
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2000&q=85"
          alt="Coastal paradise backdrop"
          fill
          priority
          sizes="100vw"
          className="object-cover scale-110 filter brightness-[0.28] contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050c16]/85 via-transparent to-[#050c16]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050c16] via-[#050c16]/60 to-transparent" />
      </motion.div>

      <motion.div style={{ y: contentY, opacity: fade }} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Headline & Value Prop */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Breakout Trend Tag */}
            <FadeIn delay={0.1}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full w-fit bg-white/5 border border-white/10 backdrop-blur-md">
                <span className="flex h-2 w-2 rounded-full bg-[#ee7a57] animate-ping" />
                <span className="text-xs font-semibold tracking-wider uppercase text-[#ee7a57]">
                  Google Trends Breakout Query
                </span>
                <span className="text-xs text-[#9ba9bb]">•</span>
                <span className="text-xs text-[#f3eee3] font-medium">+120% Search Volume</span>
              </div>
            </FadeIn>

            {/* Main Headline with Masked SplitText */}
            <div className="space-y-1">
              <SplitText
                text="Why pay 3x for crowds?"
                as="h1"
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#f3eee3] leading-[1.1]"
                stagger={0.04}
              />
              <div className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] bg-gradient-to-r from-[#f3eee3] via-[#f4936f] to-[#ee7a57] bg-clip-text text-transparent">
                Discover Destination Dupes.
              </div>
            </div>

            {/* Subheading */}
            <FadeIn delay={0.3}>
              <p className="text-lg sm:text-xl text-[#9ba9bb] max-w-2xl leading-relaxed">
                Experience the exact same turquoise lagoons, dramatic sea cliffs, and cobblestone alleys of the world's most famous hotspots—without the cruise ship crowds or €50 sunbeds.
              </p>
            </FadeIn>

            {/* Action Buttons */}
            <FadeIn delay={0.4}>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#explorer"
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-gradient-to-r from-[#ee7a57] to-[#e66c48] text-white font-bold text-sm tracking-wide uppercase shadow-xl shadow-[#ee7a57]/30 hover:scale-[1.03] active:scale-95 transition-all"
                >
                  <span>Browse All 2026 Dupes</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href="#compare"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-xl glass-panel text-[#f3eee3] font-semibold text-sm hover:bg-white/10 active:scale-95 transition-all"
                >
                  <span>Interactive Price Compare</span>
                </a>
              </div>
            </FadeIn>

            {/* Fast Stats Row with AnimeCounter */}
            <FadeIn delay={0.5}>
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10 max-w-lg">
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#f3eee3]">
                    <AnimeCounter value={64} suffix="%" />
                  </div>
                  <div className="text-xs text-[#9ba9bb] font-medium mt-0.5">Average Cost Saved</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#34d399]">
                    <AnimeCounter value={3.4} suffix="x" />
                  </div>
                  <div className="text-xs text-[#9ba9bb] font-medium mt-0.5">Fewer Crowds</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#ee7a57]">
                    <AnimeCounter value={100} suffix="%" />
                  </div>
                  <div className="text-xs text-[#9ba9bb] font-medium mt-0.5">Verified Vetted Stays</div>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Right Column: Live Interactive Swap Card Widget */}
          <div className="lg:col-span-5">
            <FadeIn delay={0.35} y={40}>
              <div className="glass-panel rounded-3xl p-6 sm:p-7 shadow-2xl relative border border-white/15">
                {/* Card Header */}
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <span className="text-xs uppercase font-bold tracking-wider text-[#ee7a57] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    Live Travel Dupe Swap
                  </span>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-[#10b981]/20 text-[#34d399] font-bold border border-[#10b981]/30">
                    Save ${currentDupe.savedAmount.toLocaleString()} ({currentDupe.savingsPercent}%)
                  </span>
                </div>

                {/* Selector Tabs for Hotspots */}
                <div className="my-4">
                  <label className="text-xs text-[#9ba9bb] block mb-2 font-medium">
                    Select a famous destination you want to swap:
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {DUPES_DATA.map((dupe) => (
                      <button
                        key={dupe.id}
                        onClick={() => setSelectedHotspot(dupe.id)}
                        className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all ${
                          selectedHotspot === dupe.id
                            ? "bg-[#ee7a57] text-white shadow-md shadow-[#ee7a57]/40 scale-105"
                            : "bg-white/5 text-[#9ba9bb] hover:text-[#f3eee3] hover:bg-white/10"
                        }`}
                      >
                        {dupe.originalName}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Visual Comparison Split Box with Smooth Animation */}
                <motion.div
                  key={currentDupe.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, ease }}
                  className="grid grid-cols-2 gap-3 my-4"
                >
                  {/* Original (Overcrowded / Overpriced) */}
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/5] group border border-white/10" style={{ position: "relative" }}>
                    <Image
                      src={currentDupe.originalImage}
                      alt={currentDupe.originalName}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover filter brightness-[0.75]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent p-3.5 flex flex-col justify-between">
                      <span className="self-start text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-red-500/80 text-white">
                        The Original
                      </span>
                      <div>
                        <h4 className="text-sm font-bold text-white leading-tight">
                          {currentDupe.originalName}
                        </h4>
                        <p className="text-[11px] text-gray-300 line-through">
                          ${currentDupe.originalCost.toLocaleString()} / 7 days
                        </p>
                        <div className="text-[10px] text-red-300 mt-0.5 flex items-center gap-1 font-medium">
                          <span>Crowd Score: {currentDupe.originalCrowdScore}/100</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* The Dupe (Uncrowded / Budget Saver) */}
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/5] group ring-2 ring-[#ee7a57] shadow-lg shadow-[#ee7a57]/20" style={{ position: "relative" }}>
                    <Image
                      src={currentDupe.dupeImage}
                      alt={currentDupe.dupeName}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover filter brightness-[0.85] group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent p-3.5 flex flex-col justify-between">
                      <span className="self-start text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#10b981] text-white">
                        Vetted Dupe
                      </span>
                      <div>
                        <h4 className="text-sm font-bold text-[#f3eee3] leading-tight">
                          {currentDupe.dupeName}
                        </h4>
                        <p className="text-sm font-extrabold text-[#34d399]">
                          ${currentDupe.dupeCost.toLocaleString()} <span className="text-[10px] font-normal text-gray-300">/ 7 days</span>
                        </p>
                        <div className="text-[10px] text-emerald-300 mt-0.5 flex items-center gap-1 font-medium">
                          <span>Crowd Score: {currentDupe.dupeCrowdScore}/100</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Quick Summary Pill */}
                <p className="text-xs text-[#9ba9bb] italic bg-white/5 p-3 rounded-xl border border-white/5">
                  "{currentDupe.whyDupeWins}"
                </p>

                {/* View Breakdown CTA */}
                <a
                  href={`#${currentDupe.id}`}
                  className="mt-4 w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-white/10 hover:bg-[#ee7a57] text-[#f3eee3] hover:text-white text-xs font-bold tracking-wider uppercase transition-colors"
                >
                  <span>View Full Dupe Itinerary & Breakdown</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </FadeIn>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
