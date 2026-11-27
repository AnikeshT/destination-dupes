"use client";

import { Compass, Search, Scale, MapPin, Calendar, ArrowRight } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "Pick Your Dream Hotspot",
      desc: "Whether you've been dreaming of the Amalfi Coast, Santorini, or the Maldives, select the destination on your bucket list.",
      icon: Search,
      tag: "THE INSPIRATION",
    },
    {
      num: "02",
      title: "Discover Its Best Dupe",
      desc: "We match you with destinations that share the same turquoise water, historic architecture, or mountain peaks.",
      icon: Compass,
      tag: "THE DISCOVERY",
    },
    {
      num: "03",
      title: "Compare Costs & Crowds",
      desc: "Review real cost audits comparing boutique lodging, dining, and transit—alongside crowd levels and flight hubs.",
      icon: Scale,
      tag: "THE ARBITRAGE",
    },
    {
      num: "04",
      title: "Explore The Alternative",
      desc: "Inspect 5-day curated itineraries, hidden coves, local dining highlights, and what makes the alternative truly special.",
      icon: MapPin,
      tag: "THE BLUEPRINT",
    },
    {
      num: "05",
      title: "Book With Confidence",
      desc: "Reserve direct flights and vetted boutique stays, keeping up to 75% of your travel budget in your own pocket.",
      icon: Calendar,
      tag: "THE FREEDOM",
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-[#F5F0E6] text-[#171914] relative overflow-hidden border-b border-[#171914]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#171914]/20 mb-16">
          <div>
            <span className="text-xs font-space font-bold uppercase tracking-widest text-[#FF673D] block mb-2">
              SIMPLE 5-STEP TRAVEL JOURNEY
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-syne tracking-tight uppercase leading-[0.98] sm:leading-[0.95]">
              WHY PAY MORE FOR
              <br />
              <span className="font-editorial italic font-normal text-[#171914]/75">
                Your Dream Destination?
              </span>
            </h2>
          </div>
          <p className="max-w-md text-xs font-space text-[#171914]/70 uppercase tracking-wider leading-relaxed">
            HERE IS EXACTLY HOW DESTINATION DUPES HELPS YOU BYPASS TOURIST CONGESTION, CUT EXPENSES, AND REDISCOVER AUTHENTIC TRAVEL.
          </p>
        </div>

        {/* 5 Step Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {steps.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.num}
                className="bg-[#EFE8DA] p-6 border border-[#171914]/15 flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-extrabold font-syne text-[#171914]">
                      {s.num}
                    </span>
                    <Icon className="w-5 h-5 text-[#315CE8]" />
                  </div>

                  <span className="text-[10px] font-space font-bold uppercase text-[#FF673D] tracking-wider block mb-1">
                    {s.tag}
                  </span>

                  <h3 className="text-lg font-bold font-syne uppercase tracking-tight text-[#171914] mb-3">
                    {s.title}
                  </h3>

                  <p className="text-xs text-[#171914]/75 leading-relaxed font-sans">
                    {s.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#171914]/10 text-[10px] font-space uppercase text-[#171914]/50">
                  STEP {s.num} OF 05
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Bar */}
        <div className="mt-14 p-6 bg-[#171914] text-[#F5F0E6] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <span className="text-xs font-space font-bold uppercase tracking-wider text-[#D7F36A] block">
              READY TO FIND YOUR TRIP?
            </span>
            <span className="text-base sm:text-lg font-syne font-bold text-white">
              Explore all 8 vetted destination alternatives below
            </span>
          </div>
          <a
            href="#explore"
            className="px-6 py-3 bg-[#D7F36A] hover:bg-[#F5F0E6] text-[#171914] font-space font-bold text-xs uppercase tracking-widest transition-all shrink-0 flex items-center gap-2"
          >
            <span>EXPLORE DESTINATIONS</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
