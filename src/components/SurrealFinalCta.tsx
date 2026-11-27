"use client";

import { motion } from "motion/react";
import { Sparkles, ArrowRight, Compass, ShieldCheck } from "lucide-react";

export function SurrealFinalCta() {
  return (
    <section className="py-36 bg-[#040711] relative overflow-hidden text-center">
      {/* Central Psychedelic Swirling Aura */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[750px] rounded-full bg-gradient-to-tr from-[#ff5733]/20 via-[#b8a4f9]/20 to-[#ccff00]/15 blur-[160px] pointer-events-none animate-pulse" style={{ animationDuration: "6s" }} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-space font-semibold tracking-widest uppercase bg-white/[0.04] text-[#ccff00] border border-[#ccff00]/30 mb-8">
          <Sparkles className="w-3.5 h-3.5" />
          <span>YOUR TICKET TO THE PARALLEL WORLD</span>
        </div>

        <h2 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-[#fbf8f3] font-syne tracking-tight leading-[1.05] max-w-4xl mx-auto">
          STOP PAYING THE TOURIST TAX.{" "}
          <span className="text-gradient-surreal italic font-editorial font-normal">
            START TRAVELING FREELY.
          </span>
        </h2>

        <p className="text-base sm:text-xl text-[#8e9cb0] font-sans mt-6 max-w-2xl mx-auto leading-relaxed">
          The secret twins are already waiting. Uncrowded crystal lagoons, €15 fresh seafood feasts, and cliffside boutique stays without the 6-month waitlist.
        </p>

        {/* Action Button & Trust Markers */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
          <a
            href="#finder"
            className="w-full sm:w-auto px-9 py-5 rounded-2xl bg-[#ff5733] hover:bg-[#ff8c00] text-white font-space font-bold text-xs uppercase tracking-widest transition-all shadow-[0_0_40px_rgba(255,87,51,0.4)] hover:shadow-[0_0_60px_rgba(255,87,51,0.6)] active:scale-95 flex items-center justify-center gap-3"
          >
            <span>LAUNCH DUPE MATCHMAKER</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href="#matches"
            className="w-full sm:w-auto px-8 py-5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] text-[#fbf8f3] font-space font-semibold text-xs uppercase tracking-widest border border-white/10 transition-all flex items-center justify-center gap-2"
          >
            <span>BROWSE ALL 8 TWINS</span>
          </a>
        </div>

        {/* Micro Guarantee Strip */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-wrap items-center justify-center gap-8 text-xs font-space text-[#8e9cb0]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#ccff00]" />
            <span>100% Physically Vetted Locations</span>
          </div>
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-[#ff5733]" />
            <span>Direct Commercial Flight Hubs</span>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#b8a4f9]" />
            <span>Average 64% Capital Retained</span>
          </div>
        </div>
      </div>
    </section>
  );
}
