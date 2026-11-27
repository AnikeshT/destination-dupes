"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { ArrowRight, Compass, Info, Scale } from "lucide-react";

export function ParallelThesis() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      // Staggered reveal of the three architectural columns
      gsap.from(".thesis-column", {
        y: 40,
        opacity: 0,
        stagger: 0.18,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      // Headline scrub illumination
      gsap.from(".thesis-title-line", {
        y: 30,
        opacity: 0,
        stagger: 0.12,
        duration: 0.9,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="thesis"
      ref={containerRef}
      className="py-28 bg-[#F5F0E6] text-[#171914] relative overflow-hidden border-b border-[#171914]/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Editorial Section Number & Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#171914]/20">
          <div>
            <span className="thesis-title-line text-xs font-space font-bold uppercase tracking-widest text-[#FF673D] block mb-2">
              VOL. 02 // ESSAY & DATA AUDIT
            </span>
            <h2 className="thesis-title-line text-4xl sm:text-6xl lg:text-7xl font-extrabold font-syne tracking-tight uppercase leading-[0.95]">
              THE GEOGRAPHY WAS NEVER EXCLUSIVE.
              <br />
              <span className="font-editorial italic font-normal text-[#171914]/75">
                The Marketing Was.
              </span>
            </h2>
          </div>
          <div className="thesis-title-line max-w-xs text-xs font-space text-[#171914]/70 leading-relaxed uppercase tracking-wider">
            HOW ALGORITHMIC TOURISM CONCENTRATED 50M TRAVELERS INTO 10 COORDINATES—AND HOW WE UNPACKED THE PARALLEL TWINS.
          </div>
        </div>

        {/* 3 Stark Architectural Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-b border-[#171914]/20">
          {/* Column 1 */}
          <div className="thesis-column p-8 lg:p-12 md:border-r border-b md:border-b-0 border-[#171914]/20 flex flex-col justify-between">
            <div>
              <span className="text-xs font-space font-bold uppercase tracking-wider text-[#171914]/40 block mb-4">
                01 / THE CONGESTION FUNNEL
              </span>
              <h3 className="text-2xl font-bold font-syne uppercase tracking-tight mb-4">
                The Over-Tourism Bottleneck
              </h3>
              <p className="text-sm text-[#171914]/80 leading-relaxed font-sans mb-6">
                Santorini receives up to 10,000 cruise passengers per day into a village built for 1,500. The result is not an authentic Greek experience—it is a pedestrian gridlock with €50 cocktails, €300 beach loungers, and hotel rates inflated by 400% purely due to artificial scarcity.
              </p>
            </div>
            <div className="pt-6 border-t border-[#171914]/10 text-xs font-space">
              <strong className="text-[#FF673D] block">CONGESTION METRIC:</strong>
              <span className="text-[#171914]/70">Average peak season wait for sunset views: 90–120 minutes.</span>
            </div>
          </div>

          {/* Column 2 */}
          <div className="thesis-column p-8 lg:p-12 md:border-r border-b md:border-b-0 border-[#171914]/20 flex flex-col justify-between bg-[#EFE8DA]">
            <div>
              <span className="text-xs font-space font-bold uppercase tracking-wider text-[#315CE8] block mb-4">
                02 / THE GEOLOGIC TWIN
              </span>
              <h3 className="text-2xl font-bold font-syne uppercase tracking-tight mb-4">
                Shared Fault Lines & Biomes
              </h3>
              <p className="text-sm text-[#171914]/80 leading-relaxed font-sans mb-6">
                Nature does not stop at national borders. The limestone sea cliffs of the Amalfi Coast extend directly across the Adriatic into Albania's Ksamil. The volcanic calderas of Maui share the exact thermal ocean biome as Portugal's Azores archipelago.
              </p>
            </div>
            <div className="pt-6 border-t border-[#171914]/10 text-xs font-space">
              <strong className="text-[#315CE8] block">TOPOGRAPHIC MATCH:</strong>
              <span className="text-[#171914]/70">Identical sea water clarity, limestone coves, and mountain valleys.</span>
            </div>
          </div>

          {/* Column 3 */}
          <div className="thesis-column p-8 lg:p-12 flex flex-col justify-between">
            <div>
              <span className="text-xs font-space font-bold uppercase tracking-wider text-[#171914]/40 block mb-4">
                03 / THE ECONOMIC REALITY
              </span>
              <h3 className="text-2xl font-bold font-syne uppercase tracking-tight mb-4">
                Where Your Money Actually Goes
              </h3>
              <p className="text-sm text-[#171914]/80 leading-relaxed font-sans mb-6">
                In a destination dupe, you aren't paying corporate resort fees or international marketing surcharges. Your money goes straight to family-run tavernas, local boat captains, and boutique guesthouses—reducing your total 7-day budget by 58% to 75%.
              </p>
            </div>
            <div className="pt-6 border-t border-[#171914]/10 text-xs font-space">
              <strong className="text-[#171914] block">AUDIT METHODOLOGY:</strong>
              <span className="text-[#171914]/70">7-day stay for two, factoring 4-star boutique lodging, local dining & daily transport.</span>
            </div>
          </div>
        </div>

        {/* Bottom Editorial Quote Strip */}
        <div className="py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-space uppercase tracking-wider text-[#171914]/60">
          <div>DATA AUDIT V2.4 // 8 VERIFIED DESTINATIONS</div>
          <div className="flex items-center gap-2 text-[#171914] font-bold">
            <Scale className="w-4 h-4 text-[#FF673D]" />
            <span>AVERAGE TRIP SAVINGS: $3,050 PER COUPLE</span>
          </div>
        </div>
      </div>
    </section>
  );
}
