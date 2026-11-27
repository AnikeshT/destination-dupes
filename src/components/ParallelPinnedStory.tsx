"use client";

import { useState } from "react";
import Image from "next/image";
import { DUPES_DATA } from "@/data/dupes";
import { ArrowRight, Compass, ShieldCheck, Sparkles, MapPin } from "lucide-react";

export function ParallelPinnedStory() {
  const [activeStep, setActiveStep] = useState(0);

  const stories = [
    {
      dupe: DUPES_DATA[0], // Ksamil
      leadQuote: "The same Ionian clarity, minus the €300 sunbed cartels.",
      fact: "Directly opposite Corfu, Albania's southern coast possesses untouched limestone coves and 4 uninhabited islets reachable by wooden paddleboat.",
      number: "01",
    },
    {
      dupe: DUPES_DATA[1], // Paros
      leadQuote: "Cycladic marble alleys where residents still know your name.",
      fact: "While 10,000 cruise passengers congest Oia's caldera paths daily, Naoussa in Paros preserves quiet Venetian harbors and golden sand beaches.",
      number: "02",
    },
    {
      dupe: DUPES_DATA[4], // Svaneti, Georgia
      leadQuote: "5,000m glacial walls higher and wilder than the Matterhorn.",
      fact: "Europe's highest continuously inhabited village sits beneath Mount Shkhara. 10th-century stone defensive towers and $10 clay-pot feasts.",
      number: "03",
    },
    {
      dupe: DUPES_DATA[7], // Azores
      leadQuote: "Volcanic crater calderas in the middle of the Atlantic.",
      fact: "Often called the Hawaii of Europe, São Miguel provides natural iron thermal pools, tea plantations, and resident sperm whales without US resort fees.",
      number: "04",
    },
  ];

  const current = stories[activeStep];

  return (
    <section className="py-28 bg-[#171914] text-[#F5F0E6] relative overflow-hidden border-b border-[#F5F0E6]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Tag */}
        <div className="flex items-center justify-between pb-8 border-b border-[#F5F0E6]/10 mb-12">
          <span className="text-xs font-space font-bold uppercase tracking-widest text-[#D7F36A]">
            VOL. 07 // DEEP EXPEDITION DISPATCHES
          </span>
          <div className="flex gap-2">
            {stories.map((s, idx) => (
              <button
                key={s.number}
                onClick={() => setActiveStep(idx)}
                className={`w-9 h-9 font-space text-xs font-bold transition-all border ${
                  activeStep === idx
                    ? "bg-[#D7F36A] text-[#171914] border-[#D7F36A]"
                    : "bg-transparent text-[#84877F] border-[#F5F0E6]/20 hover:text-white"
                }`}
              >
                {s.number}
              </button>
            ))}
          </div>
        </div>

        {/* Narrative Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Narrative */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="inline-block px-2.5 py-1 bg-[#FF673D] text-white text-[10px] font-space font-bold uppercase tracking-widest mb-4">
                CASE STUDY {current.number} // {current.dupe.originalName.toUpperCase()} ➔ {current.dupe.dupeName.toUpperCase()}
              </div>

              <h3 className="text-3xl sm:text-5xl font-extrabold font-syne tracking-tight leading-[1.05] uppercase mb-6">
                {current.dupe.dupeName}
              </h3>

              <blockquote className="text-xl sm:text-2xl font-editorial italic text-[#F5F0E6]/90 border-l-2 border-[#D7F36A] pl-4 my-6 leading-relaxed">
                "{current.leadQuote}"
              </blockquote>

              <p className="text-sm font-sans text-[#84877F] leading-relaxed mb-6">
                {current.fact}
              </p>

              <div className="grid grid-cols-2 gap-4 py-4 border-t border-[#F5F0E6]/10 text-xs font-space">
                <div>
                  <span className="text-[#84877F] block uppercase text-[10px]">RETAINED SAVINGS</span>
                  <span className="text-xl font-bold font-syne text-[#D7F36A]">
                    ${current.dupe.savedAmount.toLocaleString()} ({current.dupe.savingsPercent}%)
                  </span>
                </div>
                <div>
                  <span className="text-[#84877F] block uppercase text-[10px]">CROWD DISPARITY</span>
                  <span className="text-xl font-bold font-syne text-[#F5F0E6]">
                    {current.dupe.dupeCrowdScore}/100 vs {current.dupe.originalCrowdScore}/100
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-[#F5F0E6]/10">
              <a
                href="#matches"
                className="inline-flex items-center gap-2 text-xs font-space font-bold uppercase tracking-wider text-[#D7F36A] hover:underline"
              >
                <span>COMPARE FULL COST AUDIT</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Heroic Photographic Plate */}
          <div className="lg:col-span-7 relative">
            <div className="relative aspect-[16/11] w-full overflow-hidden border border-[#F5F0E6]/20 bg-[#20241E] shadow-2xl">
              <Image
                src={current.dupe.heroImage}
                alt={current.dupe.dupeName}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 800px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#171914]/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                <div>
                  <span className="text-xs font-space uppercase text-[#D7F36A] tracking-wider block">
                    {current.dupe.dupeCountry} • {current.dupe.hotelStyle}
                  </span>
                  <h4 className="text-2xl font-bold font-syne text-white uppercase mt-0.5">
                    {current.dupe.dupeName}
                  </h4>
                </div>
                <div className="text-right text-xs font-space text-[#84877F]">
                  BEST SEASON: {current.dupe.bestTimeToVisit.split("(")[0]}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
