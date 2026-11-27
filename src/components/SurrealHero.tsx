"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Sparkles, ArrowRight, Compass, RefreshCw, Eye, MapPin, DollarSign, Users } from "lucide-react";
import { DUPES_DATA } from "@/data/dupes";
import { AnimeCounter } from "@/components/AnimeCounter";

export function SurrealHero() {
  const [activeDupeIdx, setActiveDupeIdx] = useState(0);
  const [universeMode, setUniverseMode] = useState<"dupe" | "trap">("dupe");
  const containerRef = useRef<HTMLDivElement>(null);

  const dupe = DUPES_DATA[activeDupeIdx];

  // Mouse tilt tracking for 3D card floating
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 120 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [12, -12]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const floatY = useTransform(smoothY, [-0.5, 0.5], [-15, 15]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const nextDupe = () => {
    setActiveDupeIdx((prev) => (prev + 1) % DUPES_DATA.length);
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen pt-32 pb-24 flex flex-col justify-between overflow-hidden bg-[#040711]"
    >
      {/* Psychedelic Ambient Aurora Orbs */}
      <div className="absolute top-1/4 -left-32 w-[550px] h-[550px] rounded-full bg-gradient-to-tr from-[#ff5733]/25 to-[#ff8c00]/20 blur-[130px] pointer-events-none animate-float-slow" />
      <div className="absolute top-1/3 -right-32 w-[600px] h-[600px] rounded-full bg-gradient-to-bl from-[#b8a4f9]/20 to-[#ccff00]/15 blur-[140px] pointer-events-none animate-float-reverse" />
      <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[800px] h-[350px] rounded-full bg-[#0d1527] blur-[100px] pointer-events-none" />

      {/* Grid Pattern with subtle opacity */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex-1 flex flex-col justify-center">
        {/* Top Badges & Trend Indicator */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-space font-semibold uppercase tracking-widest bg-white/[0.04] border border-white/10 backdrop-blur-xl text-[#fbf8f3]"
          >
            <span className="w-2 h-2 rounded-full bg-[#ccff00] animate-ping" />
            <span className="text-[#ccff00]">PARALLEL TRAVEL DISCOVERY</span>
            <span className="text-white/30">•</span>
            <span className="text-[#b8a4f9]">GOOGLE TRENDS +120%</span>
          </motion.div>

          {/* Quick Swap Dimension Pill */}
          <button
            onClick={() => setUniverseMode((prev) => (prev === "dupe" ? "trap" : "dupe"))}
            className="hidden sm:inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-xs font-space font-semibold tracking-wider uppercase transition-all bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-[#fbf8f3]"
          >
            <RefreshCw className="w-3.5 h-3.5 text-[#ff5733] animate-spin" style={{ animationDuration: "12s" }} />
            <span>Viewing: </span>
            <span className={universeMode === "dupe" ? "text-[#ccff00] font-bold" : "text-red-400 font-bold"}>
              {universeMode === "dupe" ? "Universe B (The Secret Twin)" : "Universe A (The Tourist Trap)"}
            </span>
          </button>
        </div>

        {/* Main Hero Header Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Editorial Text Block */}
          <div className="lg:col-span-7">
            <motion.h1
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-[#fbf8f3] font-syne leading-[1.04]"
            >
              THE WORLD HAS A{" "}
              <span className="text-gradient-surreal italic font-editorial font-normal tracking-normal">
                CHEAPER SIDE.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="text-xl sm:text-2xl font-light text-[#b8a4f9] mt-4 font-editorial italic tracking-wide"
            >
              Expensive destinations. Unexpected alternatives.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="text-base sm:text-lg text-[#8e9cb0] max-w-xl mt-4 leading-relaxed font-sans"
            >
              Why spend a fortune on €40 frozen pizzas in Positano or 3-hour selfie lines in Santorini? Discover breathtaking twin destinations that deliver the exact same coastal azure waters, alpine tranquility, and cultural romance—for up to 75% less.
            </motion.p>

            {/* CTA Group */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-4 mt-8"
            >
              <a
                href="#finder"
                className="group relative px-7 py-4 rounded-2xl bg-[#ff5733] text-white font-space font-bold text-xs uppercase tracking-widest overflow-hidden transition-all duration-300 hover:shadow-[0_0_35px_rgba(255,87,51,0.5)] active:scale-95 flex items-center gap-3"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <span>FIND YOUR DESTINATION DUPE</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#ff8c00] to-[#ff5733] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </a>

              <a
                href="#matches"
                className="px-6 py-4 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] text-[#fbf8f3] font-space font-semibold text-xs uppercase tracking-widest border border-white/10 transition-all flex items-center gap-2"
              >
                <span>EXPLORE ALL TWINS</span>
              </a>
            </motion.div>

            {/* Quick Live Stats Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="grid grid-cols-3 gap-6 pt-10 mt-10 border-t border-white/10 max-w-lg"
            >
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#ccff00] font-syne">
                  <AnimeCounter value={64} suffix="%" />
                </div>
                <div className="text-[11px] font-space uppercase text-[#8e9cb0] tracking-wider mt-1">
                  Average Saved
                </div>
              </div>

              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#fbf8f3] font-syne">
                  <AnimeCounter value={3.4} prefix="" suffix="x" />
                </div>
                <div className="text-[11px] font-space uppercase text-[#8e9cb0] tracking-wider mt-1">
                  Fewer Tourists
                </div>
              </div>

              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#b8a4f9] font-syne">
                  100%
                </div>
                <div className="text-[11px] font-space uppercase text-[#8e9cb0] tracking-wider mt-1">
                  Physically Vetted
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right 3D Interactive Dimensional Portal */}
          <div className="lg:col-span-5 relative perspective-1000">
            <motion.div
              style={{
                rotateX,
                rotateY,
                y: floatY,
                transformStyle: "preserve-3d",
              }}
              className="relative w-full aspect-[4/5] max-w-md mx-auto rounded-3xl overflow-hidden glass-panel-surreal border border-white/15 shadow-2xl p-3"
            >
              {/* Image Frame */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden">
                <Image
                  src={universeMode === "dupe" ? dupe.dupeImage : dupe.originalImage}
                  alt={universeMode === "dupe" ? dupe.dupeName : dupe.originalName}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 500px"
                  className="object-cover transition-all duration-700 filter brightness-95 contrast-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#040711] via-transparent to-black/30" />

                {/* Top Badge on Card */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-space font-bold uppercase tracking-wider backdrop-blur-md border ${
                      universeMode === "dupe"
                        ? "bg-[#ccff00]/20 text-[#ccff00] border-[#ccff00]/40"
                        : "bg-red-500/20 text-red-300 border-red-500/40"
                    }`}
                  >
                    <Sparkles className="w-3 h-3" />
                    {universeMode === "dupe" ? "Twin Reality (Vetted Dupe)" : "Overpriced Original"}
                  </span>

                  <button
                    onClick={nextDupe}
                    className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                    title="Next Destination"
                  >
                    ➔
                  </button>
                </div>

                {/* Bottom Content Over Image */}
                <div className="absolute bottom-5 left-5 right-5 z-10">
                  <div className="text-[11px] font-space text-[#b8a4f9] uppercase tracking-widest flex items-center gap-1 mb-1">
                    <MapPin className="w-3 h-3 text-[#ff5733]" />
                    <span>
                      {universeMode === "dupe" ? dupe.dupeCountry : dupe.originalCountry} • {dupe.vibe}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#fbf8f3] font-syne leading-tight">
                    {universeMode === "dupe" ? dupe.dupeName : dupe.originalName}
                  </h3>

                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/15">
                    <div>
                      <span className="text-[10px] uppercase font-space text-gray-400 block">7-Day Trip Estimate</span>
                      <span
                        className={`text-2xl font-extrabold font-syne ${
                          universeMode === "dupe" ? "text-[#ccff00]" : "text-red-400 line-through"
                        }`}
                      >
                        ${(universeMode === "dupe" ? dupe.dupeCost : dupe.originalCost).toLocaleString()}
                      </span>
                    </div>

                    {universeMode === "dupe" ? (
                      <div className="text-right">
                        <span className="text-[10px] uppercase font-space text-[#ccff00] block">You Retain</span>
                        <span className="text-base font-bold text-white bg-[#ccff00]/20 border border-[#ccff00]/30 px-2.5 py-0.5 rounded-lg">
                          +${dupe.savedAmount.toLocaleString()} ({dupe.savingsPercent}%)
                        </span>
                      </div>
                    ) : (
                      <div className="text-right">
                        <span className="text-[10px] uppercase font-space text-red-400 block">Crowd Density</span>
                        <span className="text-sm font-bold text-red-300">
                          {dupe.originalCrowdScore}/100 Severe
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Floating Holographic Coordinates Tab */}
              <div className="absolute -bottom-4 -left-4 glass-panel px-3.5 py-2 rounded-xl border border-white/15 text-[10px] font-space text-[#8e9cb0] shadow-xl backdrop-blur-xl hidden sm:block">
                LAT {dupe.coordinates.lat}° N / LNG {dupe.coordinates.lng}° E
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
