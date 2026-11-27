"use client";

import { useState } from "react";
import { DUPES_DATA } from "@/data/dupes";
import { Scale, Sparkles, Check, ArrowRight } from "lucide-react";
import { SplitText, FadeIn } from "@/components/motion";

export function HeadToHeadComparison() {
  const [activeTab, setActiveTab] = useState(0);
  const dupe = DUPES_DATA[activeTab];

  const comparisonRows = [
    {
      metric: "Avg 4-Star Boutique Hotel (Per Night)",
      original: "$550 – $850 / night",
      dupe: "$85 – $140 / night",
      diff: "Save ~80%",
    },
    {
      metric: "Beach Bed / Lounger Day Rental",
      original: "€80 – €150 / day",
      dupe: "€10 – €15 / day (or free with drink)",
      diff: "Save ~85%",
    },
    {
      metric: "Fresh Seafood Dinner for Two with Wine",
      original: "$180 – $320",
      dupe: "$35 – $55",
      diff: "Save ~78%",
    },
    {
      metric: "Local Beer or Specialty Coffee",
      original: "€8 – €12",
      dupe: "€1.80 – €3.00",
      diff: "Save ~75%",
    },
    {
      metric: "Crowd Congestion & Bus/Ferry Wait Times",
      original: "Extreme (1–2 hr queues in summer)",
      dupe: "Zero lines, peaceful exploration",
      diff: "3.4x Less Crowded",
    },
    {
      metric: "Advance Reservation Window Needed",
      original: "6 to 9 months ahead",
      dupe: "2 to 4 weeks ahead",
      diff: "Spontaneous Booking",
    },
    {
      metric: "Authentic Local Hospitality",
      original: "Rushed / Severe tourist burnout",
      dupe: "Warm, family-operated tavernas",
      diff: "Genuine Connection",
    },
  ];

  return (
    <section id="audit" className="py-32 relative bg-[#040911] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <FadeIn>
            <span className="text-xs uppercase font-semibold tracking-widest text-[#e06341] block mb-3">
              04 / LINE-BY-LINE AUDIT
            </span>
          </FadeIn>
          <SplitText
            text="The Financial Reality: Ground Price Audit"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#f7f4ee] tracking-tight"
          />
          <p className="text-[#8e9cb0] text-base mt-3 max-w-xl mx-auto">
            Real prices verified on the ground. See where your travel budget actually goes between an iconic hotspot and its vetted dupe.
          </p>
        </div>

        {/* Tab Switcher without Clipping */}
        <div className="flex justify-center mb-10 w-full overflow-x-auto pb-3 pt-1 scrollbar-none px-4">
          <div className="glass-panel p-1.5 rounded-2xl flex flex-nowrap gap-1.5 border border-white/10 shrink-0">
            {DUPES_DATA.map((d, idx) => (
              <button
                key={d.id}
                onClick={() => setActiveTab(idx)}
                className={`text-xs font-semibold px-4 py-2.5 rounded-xl transition-all whitespace-nowrap ${
                  activeTab === idx
                    ? "bg-[#e06341] text-white shadow-lg shadow-[#e06341]/30"
                    : "text-[#8e9cb0] hover:text-[#f7f4ee] hover:bg-white/5"
                }`}
              >
                {d.originalName} ➔ {d.dupeName}
              </button>
            ))}
          </div>
        </div>

        {/* Comparison Table */}
        <div className="max-w-5xl mx-auto glass-panel rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
          {/* Table Header */}
          <div className="grid grid-cols-12 bg-white/5 border-b border-white/10 p-5 sm:p-6 items-center text-xs sm:text-sm font-bold uppercase tracking-wider">
            <div className="col-span-5 sm:col-span-4 text-[#8e9cb0]">
              Travel Factor
            </div>
            <div className="col-span-3 sm:col-span-4 text-red-400">
              {dupe.originalName} ({dupe.originalCountry})
            </div>
            <div className="col-span-4 text-[#2dd4bf] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{dupe.dupeName} ({dupe.dupeCountry})</span>
            </div>
          </div>

          {/* Table Rows */}
          <div className="divide-y divide-white/5">
            {comparisonRows.map((row, idx) => (
              <div
                key={idx}
                className="grid grid-cols-12 p-4 sm:p-5 items-center hover:bg-white/[0.02] transition-colors"
              >
                <div className="col-span-5 sm:col-span-4 text-xs sm:text-sm font-medium text-[#f7f4ee]">
                  {row.metric}
                </div>
                <div className="col-span-3 sm:col-span-4 text-xs sm:text-sm text-gray-400">
                  {row.original}
                </div>
                <div className="col-span-4 flex items-center justify-between gap-2">
                  <span className="text-xs sm:text-sm font-bold text-[#2dd4bf]">
                    {row.dupe}
                  </span>
                  <span className="hidden sm:inline-block text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-[#2dd4bf]/10 text-[#2dd4bf] border border-[#2dd4bf]/20">
                    {row.diff}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Card Summary */}
          <div className="p-6 bg-gradient-to-r from-white/[0.04] to-transparent border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs sm:text-sm text-[#8e9cb0]">
              Total average 7-day savings for two travelers:{" "}
              <span className="text-[#2dd4bf] font-bold text-base">
                ${dupe.savedAmount.toLocaleString()} ({dupe.savingsPercent}%)
              </span>
            </div>

            <a
              href={`#${dupe.id}`}
              className="px-6 py-2.5 rounded-xl bg-[#e06341] text-white text-xs font-bold uppercase tracking-wider hover:brightness-110 active:scale-95 transition-all shadow-md shadow-[#e06341]/20"
            >
              Explore {dupe.dupeName} Field Guide
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
