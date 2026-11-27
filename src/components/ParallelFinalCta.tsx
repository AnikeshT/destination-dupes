"use client";

import { motion } from "motion/react";
import { ArrowDownRight, Compass, ShieldCheck, Sparkles, Orbit } from "lucide-react";

export function ParallelFinalCta() {
  return (
    <section className="py-32 bg-[#171914] text-[#F5F0E6] relative overflow-hidden border-b border-[#F5F0E6]/10 text-center">
      {/* Editorial Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[14vw] font-black font-syne text-[#F5F0E6]/[0.02] select-none pointer-events-none whitespace-nowrap">
        PARALLEL 2026
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#D7F36A] text-[#171914] text-xs font-space font-bold uppercase tracking-widest mb-8">
          <Sparkles className="w-3.5 h-3.5" />
          <span>FINALE // CHOOSE YOUR COORDINATE</span>
        </div>

        <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold font-syne tracking-tight uppercase leading-[0.92]">
          STOP PAYING THE
          <br />
          <span className="font-editorial italic font-normal text-[#FF673D]">
            Tourist Tax.
          </span>
        </h2>

        <p className="text-base sm:text-xl font-editorial italic text-[#F5F0E6]/80 mt-6 max-w-2xl mx-auto leading-relaxed">
          "The secret coastlines, ancient teahouses, and glacial ridges exist right now across parallel borders. Uncrowded, dignified, and up to 75% less expensive."
        </p>

        {/* Action Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
          <a
            href="#finder"
            className="w-full sm:w-auto px-9 py-5 bg-[#D7F36A] hover:bg-[#F5F0E6] text-[#171914] font-space font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-2xl"
          >
            <span>MATCH YOUR PARALLEL TWIN</span>
            <ArrowDownRight className="w-4 h-4" />
          </a>

          <a
            href="#matches"
            className="w-full sm:w-auto px-9 py-5 bg-transparent border border-[#F5F0E6]/25 hover:border-[#F5F0E6] text-[#F5F0E6] font-space font-semibold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2"
          >
            <span>BROWSE ALL 8 DESTINATIONS</span>
          </a>
        </div>

        {/* Editorial Guarantee Footer Strip */}
        <div className="mt-16 pt-8 border-t border-[#F5F0E6]/10 grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs font-space text-[#84877F] uppercase tracking-wider text-center">
          <div className="flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#D7F36A]" />
            <span>100% PHYSICALLY VETTED STAYS</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Compass className="w-4 h-4 text-[#FF673D]" />
            <span>COMMERCIAL FLIGHT HUBS</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Orbit className="w-4 h-4 text-[#315CE8]" />
            <span>TRANSPARENT COST AUDITS</span>
          </div>
        </div>
      </div>
    </section>
  );
}
