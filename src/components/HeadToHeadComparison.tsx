"use client";

import { useState } from "react";
import { DUPES_DATA } from "@/data/dupes";
import { Scale, Check, X, Sparkles } from "lucide-react";

export function HeadToHeadComparison() {
  const [activeTab, setActiveTab] = useState(0);
  const dupe = DUPES_DATA[activeTab];

  const comparisonRows = [
    {
      metric: "Avg 4-Star Boutique Hotel (Per Night)",
      original: "$550 – $850 / night",
      dupe: "$85 – $140 / night",
      advantage: "dupe"
    },
    {
      metric: "Beach Bed / Lounger Day Rental",
      original: "€80 – €150 / day",
      dupe: "€10 – €15 / day (or free with drink)",
      advantage: "dupe"
    },
    {
      metric: "Fresh Seafood Dinner for Two with Wine",
      original: "$180 – $320",
      dupe: "$35 – $55",
      advantage: "dupe"
    },
    {
      metric: "Local Beer or Cappuccino",
      original: "€8 – €12",
      dupe: "€1.80 – €3.00",
      advantage: "dupe"
    },
    {
      metric: "Crowd Congestion & Line Waits",
      original: "High (2–3 hr bus & ferry queues)",
      dupe: "Virtually zero lines",
      advantage: "dupe"
    },
    {
      metric: "Booking Advance Window Required",
      original: "6 to 9 months ahead",
      dupe: "2 to 4 weeks ahead",
      advantage: "dupe"
    },
    {
      metric: "Authentic Local Hospitality",
      original: "Rushed / Tourist-fatigued",
      dupe: "Warm, genuine family-run tavernas",
      advantage: "dupe"
    }
  ];

  return (
    <section id="compare" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-[#ee7a57]/10 text-[#ee7a57] border border-[#ee7a57]/20 uppercase tracking-wider mb-3">
            <Scale className="w-3.5 h-3.5" />
            Line-By-Line Cost Audit
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#f3eee3] tracking-tight">
            Head-to-Head Travel Audit
          </h2>
          <p className="text-[#9ba9bb] text-base mt-3">
            Real prices on the ground. See exactly where your dollars go when choosing an iconic hotspot versus its vetted dupe.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex justify-center mb-8 overflow-x-auto pb-2">
          <div className="glass-panel p-1.5 rounded-2xl flex gap-1 border border-white/10">
            {DUPES_DATA.map((d, idx) => (
              <button
                key={d.id}
                onClick={() => setActiveTab(idx)}
                className={`text-xs sm:text-sm font-semibold px-4 py-2 rounded-xl transition-all whitespace-nowrap ${
                  activeTab === idx
                    ? "bg-[#ee7a57] text-white shadow-md shadow-[#ee7a57]/30"
                    : "text-[#9ba9bb] hover:text-[#f3eee3] hover:bg-white/5"
                }`}
              >
                {d.originalName} vs {d.dupeName}
              </button>
            ))}
          </div>
        </div>

        {/* Comparison Table */}
        <div className="max-w-5xl mx-auto glass-panel rounded-3xl overflow-hidden border border-white/15 shadow-2xl">
          {/* Table Header */}
          <div className="grid grid-cols-12 bg-white/5 border-b border-white/10 p-5 sm:p-6 items-center">
            <div className="col-span-5 sm:col-span-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#9ba9bb]">
              Travel Factor
            </div>
            <div className="col-span-3 sm:col-span-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-red-400">
              {dupe.originalName} ({dupe.originalCountry})
            </div>
            <div className="col-span-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#34d399] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{dupe.dupeName} ({dupe.dupeCountry})</span>
            </div>
          </div>

          {/* Table Rows */}
          <div className="divide-y divide-white/5">
            {comparisonRows.map((row, idx) => (
              <div
                key={idx}
                className="grid grid-cols-12 p-4 sm:p-5 items-center hover:bg-white/[0.03] transition-colors"
              >
                <div className="col-span-5 sm:col-span-4 text-xs sm:text-sm font-medium text-[#f3eee3]">
                  {row.metric}
                </div>
                <div className="col-span-3 sm:col-span-4 text-xs sm:text-sm text-gray-400">
                  {row.original}
                </div>
                <div className="col-span-4 text-xs sm:text-sm font-bold text-[#34d399] bg-[#10b981]/5 p-2 rounded-lg border border-[#10b981]/20">
                  {row.dupe}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Card Summary */}
          <div className="p-6 bg-gradient-to-r from-white/[0.04] to-white/[0.01] border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs sm:text-sm text-[#9ba9bb]">
              Total average 7-day savings for 2 travelers:{" "}
              <span className="text-[#34d399] font-bold text-base">
                ${dupe.savedAmount.toLocaleString()} ({dupe.savingsPercent}%)
              </span>
            </div>

            <a
              href={`#${dupe.id}`}
              className="px-6 py-2.5 rounded-xl bg-[#ee7a57] text-white text-xs font-bold uppercase tracking-wider hover:brightness-110 active:scale-95 transition-all shadow-md shadow-[#ee7a57]/20"
            >
              Explore {dupe.dupeName} Guide
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
