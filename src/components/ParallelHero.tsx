"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowDownRight, Compass, Sparkles, Orbit, ArrowRight } from "lucide-react";
import { DUPES_DATA } from "@/data/dupes";

export function ParallelHero() {
  const [introSettled, setIntroSettled] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Mouse tilt tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { damping: 25, stiffness: 120 });
  const springY = useSpring(mouseY, { damping: 25, stiffness: 120 });

  const layer1X = useTransform(springX, [-0.5, 0.5], [-20, 20]);
  const layer1Y = useTransform(springY, [-0.5, 0.5], [-20, 20]);
  const layer2X = useTransform(springX, [-0.5, 0.5], [25, -25]);
  const layer2Y = useTransform(springY, [-0.5, 0.5], [25, -25]);

  useEffect(() => {
    const timer = setTimeout(() => setIntroSettled(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const heroDupe = DUPES_DATA[0]; // Positano vs Ksamil
  const altDupe = DUPES_DATA[1];  // Santorini vs Paros

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[100svh] bg-[#171914] text-[#F5F0E6] flex flex-col justify-between pt-28 pb-12 px-4 sm:px-8 lg:px-12 overflow-hidden selection:bg-[#D7F36A] selection:text-[#171914]"
    >
      {/* Editorial Grid Linework Background */}
      <div className="absolute inset-0 border-x border-[#F5F0E6]/10 max-w-7xl mx-auto pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#F5F0E608_1px,transparent_1px),linear-gradient(to_bottom,#F5F0E608_1px,transparent_1px)] bg-[size:6rem_6rem] pointer-events-none" />

      {/* Top Issue Bar */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-4 max-w-7xl mx-auto w-full pt-4 border-b border-[#F5F0E6]/10 pb-4 text-xs font-space uppercase tracking-widest text-[#84877F]">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-[#D7F36A] animate-ping" />
          <span className="text-[#F5F0E6] font-semibold">ISSUE 01: THE PARALLEL WORLD</span>
        </div>
        <div className="hidden sm:flex items-center gap-6">
          <span>CURATED TRAVEL REVOLUTION</span>
          <span>•</span>
          <span>OVER-TOURISM COUNTER-INTELLIGENCE</span>
        </div>
        <div className="text-[#D7F36A] font-bold">
          EST. 2026 // GLOBAL DISPATCH
        </div>
      </div>

      {/* Main Massive Editorial Composition */}
      <div className="relative z-10 max-w-7xl mx-auto w-full my-auto py-12">
        {/* Layered Floating Accent Pill */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-3 py-1 bg-[#D7F36A] text-[#171914] text-xs font-space font-bold uppercase tracking-widest rounded-none mb-6"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>GEOGRAPHIC TWINS AT 1/3 THE COST</span>
        </motion.div>

        {/* Massive Headline with Image Cutout Layering */}
        <div className="relative">
          {/* Staggered Row 1 */}
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl sm:text-7xl md:text-8xl lg:text-[7.2rem] xl:text-[8.5rem] font-extrabold font-syne leading-[0.92] tracking-tighter uppercase text-[#F5F0E6]"
            >
              THE WORLD
            </motion.h1>
          </div>

          {/* Staggered Row 2 with Layered Cutout Image Inset */}
          <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-8 overflow-hidden my-2">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl sm:text-7xl md:text-8xl lg:text-[7.2rem] xl:text-[8.5rem] font-extrabold font-syne leading-[0.92] tracking-tighter uppercase text-[#F5F0E6]"
            >
              HAS A
            </motion.h1>

            {/* Inset Cinematic Photograph Pill */}
            <motion.div
              style={{ x: layer1X, y: layer1Y }}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-16 sm:h-20 lg:h-24 w-48 sm:w-64 lg:w-80 rounded-full overflow-hidden border-2 border-[#D7F36A] shadow-2xl shrink-0 my-2 lg:my-0 group cursor-pointer"
            >
              <Image
                src={heroDupe.dupeImage}
                alt="Ksamil Riviera"
                fill
                sizes="320px"
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/20" />
              <div className="absolute inset-0 flex items-center justify-center text-[10px] sm:text-xs font-space font-bold uppercase tracking-wider text-white bg-black/40 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
                KSAMIL, ALBANIA (VS POSITANO)
              </div>
            </motion.div>
          </div>

          {/* Staggered Row 3 - Giant Editorial Serif Italic */}
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl sm:text-7xl md:text-8xl lg:text-[7.2rem] xl:text-[8.5rem] font-normal font-editorial italic leading-[0.92] tracking-tight text-[#FF673D]"
            >
              Cheaper Side.
            </motion.h1>
          </div>

          {/* Floating Asymmetric Photographic Plate (Offset Right) */}
          <motion.div
            style={{ x: layer2X, y: layer2Y }}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 0.45 }}
            className="hidden xl:block absolute -top-8 right-0 w-80 aspect-[3/4] bg-[#20241E] p-3 border border-[#F5F0E6]/15 shadow-2xl"
          >
            <div className="relative w-full h-[78%] overflow-hidden">
              <Image
                src={altDupe.dupeImage}
                alt="Paros, Greece"
                fill
                sizes="320px"
                className="object-cover"
              />
              <div className="absolute top-2 left-2 px-2 py-0.5 bg-[#171914] text-[10px] font-space font-bold text-[#D7F36A] uppercase">
                VETTED TWIN #02
              </div>
            </div>
            <div className="p-3">
              <div className="text-[11px] font-space uppercase text-[#84877F] tracking-wider">
                PAROS (SANTORINI DUPE)
              </div>
              <div className="flex items-center justify-between mt-1">
                <span className="text-sm font-bold font-syne text-[#F5F0E6]">Save $2,600</span>
                <span className="text-[10px] font-space text-[#D7F36A] font-semibold">62% LESS</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Editorial Subtitle & Actions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end mt-12 pt-8 border-t border-[#F5F0E6]/10">
          <div className="md:col-span-7">
            <p className="text-lg sm:text-xl font-light text-[#F5F0E6]/85 font-editorial leading-relaxed max-w-2xl italic">
              "Why pay €600 a night to stand in a two-hour selfie line in Oia or navigate gridlocked buses in Positano? Nature sculpted identical coastlines and glacial peaks across parallel borders—where wild seafood dinners are €15 and the beaches are completely yours."
            </p>
          </div>

          <div className="md:col-span-5 flex flex-wrap items-center justify-start md:justify-end gap-4">
            <a
              href="#matches"
              className="px-8 py-4 bg-[#D7F36A] text-[#171914] font-space font-bold text-xs uppercase tracking-widest hover:bg-[#F5F0E6] transition-all flex items-center gap-2 group shadow-lg"
            >
              <span>INSPECT THE 8 TWINS</span>
              <ArrowDownRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
            </a>

            <a
              href="#finder"
              className="px-6 py-4 bg-transparent border border-[#F5F0E6]/25 text-[#F5F0E6] font-space font-semibold text-xs uppercase tracking-widest hover:bg-[#F5F0E6]/10 transition-all"
            >
              <span>LAUNCH FINDER</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Ticker / Coordinates Bar */}
      <div className="relative z-10 max-w-7xl mx-auto w-full pt-4 border-t border-[#F5F0E6]/10 flex flex-wrap items-center justify-between text-[11px] font-space text-[#84877F] uppercase tracking-wider">
        <div>
          COORDINATES: 39.7719° N, 19.9983° E (ALBANIAN IONIAN)
        </div>
        <div className="hidden sm:block">
          ALGORITHM-FREE INDEPENDENT TRAVEL INTELLIGENCE
        </div>
        <div className="text-[#F5F0E6]">
          SCROLL TO ENTER PARALLEL REALITY ↓
        </div>
      </div>
    </section>
  );
}
