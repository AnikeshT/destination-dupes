"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { DUPES_DATA } from "@/data/dupes";
import { ArrowRight, Sparkles, MapPin, DollarSign, ShieldCheck } from "lucide-react";

export function ParallelPinnedStory() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const stories = [
    {
      dupe: DUPES_DATA[0], // Ksamil
      leadQuote: "The same Ionian clarity, minus the €300 sunbed cartels.",
      fact: "Directly opposite Corfu, Albania's southern coast possesses untouched limestone coves and 4 uninhabited islets reachable by wooden paddleboat.",
      number: "01",
      tag: "POSITANO // KSAMIL",
      accent: "#D7F36A",
    },
    {
      dupe: DUPES_DATA[1], // Paros
      leadQuote: "Cycladic marble alleys where residents still know your name.",
      fact: "While 10,000 cruise passengers congest Oia's caldera paths daily, Naoussa in Paros preserves quiet Venetian harbors and golden sand beaches.",
      number: "02",
      tag: "SANTORINI // PAROS",
      accent: "#FF673D",
    },
    {
      dupe: DUPES_DATA[4], // Svaneti, Georgia
      leadQuote: "5,000m glacial walls higher and wilder than the Matterhorn.",
      fact: "Europe's highest continuously inhabited village sits beneath Mount Shkhara. 10th-century stone defensive towers and $10 clay-pot feasts.",
      number: "03",
      tag: "ZERMATT // SVANETI",
      accent: "#315CE8",
    },
    {
      dupe: DUPES_DATA[7], // Azores
      leadQuote: "Volcanic crater calderas in the middle of the Atlantic ocean.",
      fact: "Often called the Hawaii of Europe, São Miguel provides natural iron thermal pools, tea plantations, and resident sperm whales without US resort fees.",
      number: "04",
      tag: "MAUI // AZORES",
      accent: "#D7F36A",
    },
  ];

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      // Calculate total horizontal scroll distance
      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth + 80);

      // Main Pinned Horizontal Scroll Animation
      gsap.to(track, {
        x: getScrollAmount,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${Math.max(window.innerHeight * 2, track.scrollWidth - window.innerWidth)}`,
          invalidateOnRefresh: true,
        },
      });

      // Staggered reveal of progress bar
      gsap.from(".pinned-progress-bar", {
        scaleX: 0,
        transformOrigin: "left center",
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${Math.max(window.innerHeight * 2, track.scrollWidth - window.innerWidth)}`,
          scrub: 0.5,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen bg-[#10120E] text-[#F5F0E6] overflow-hidden border-b border-[#F5F0E6]/10 flex flex-col justify-between"
    >
      {/* Top Header Bar inside pinned viewport */}
      <div className="relative z-20 max-w-7xl mx-auto w-full px-6 sm:px-12 pt-8 flex items-center justify-between border-b border-[#F5F0E6]/10 pb-4">
        <div>
          <span className="text-[11px] font-space font-bold uppercase tracking-widest text-[#D7F36A] block">
            VOL. 07 // PINNED HORIZONTAL EXPEDITION
          </span>
          <h3 className="text-xl sm:text-2xl font-bold font-syne uppercase text-[#F5F0E6]">
            Four Parallel Worlds in Motion
          </h3>
        </div>
        <div className="flex items-center gap-3 text-xs font-space text-[#84877F] uppercase tracking-wider">
          <span className="hidden sm:inline">SCROLL VERTICALLY TO DRIFT HORIZONTALLY</span>
          <div className="w-24 h-1 bg-white/10 relative overflow-hidden">
            <div className="pinned-progress-bar absolute inset-y-0 left-0 w-full bg-[#D7F36A]" />
          </div>
        </div>
      </div>

      {/* Horizontal Filmstrip Track */}
      <div
        ref={trackRef}
        className="flex items-center gap-12 sm:gap-20 px-6 sm:px-12 py-auto my-auto w-max cursor-grab active:cursor-grabbing"
      >
        {stories.map((story, idx) => (
          <div
            key={story.number}
            className="w-[85vw] sm:w-[650px] lg:w-[780px] shrink-0 bg-[#171914] border border-[#F5F0E6]/15 p-6 sm:p-10 shadow-2xl flex flex-col justify-between"
          >
            {/* Top Card Metadata */}
            <div className="flex items-center justify-between pb-4 border-b border-[#F5F0E6]/10 mb-6">
              <span
                className="px-3 py-1 text-xs font-space font-bold uppercase tracking-widest"
                style={{ backgroundColor: story.accent, color: "#171914" }}
              >
                {story.tag}
              </span>
              <span className="text-3xl font-extrabold font-syne text-[#84877F]">
                {story.number} / 04
              </span>
            </div>

            {/* Photographic Viewport with Parallax Treatment */}
            <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#F5F0E6]/15 mb-6" style={{ position: "relative" }}>
              <Image
                src={story.dupe.heroImage}
                alt={story.dupe.dupeName}
                fill
                sizes="(max-width: 1024px) 85vw, 780px"
                className="object-cover filter brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#171914] via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
                <div>
                  <span className="text-xs font-space uppercase text-[#D7F36A] tracking-wider block">
                    {story.dupe.dupeCountry} • {story.dupe.hotelStyle}
                  </span>
                  <h4 className="text-2xl sm:text-3xl font-bold font-syne text-white uppercase mt-0.5">
                    {story.dupe.dupeName}
                  </h4>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-space uppercase text-[#84877F] block">CAPITAL SAVED</span>
                  <span className="text-lg sm:text-xl font-bold font-syne text-[#D7F36A]">
                    ${story.dupe.savedAmount.toLocaleString()} ({story.dupe.savingsPercent}%)
                  </span>
                </div>
              </div>
            </div>

            {/* Narrative & Details */}
            <div>
              <blockquote className="text-lg sm:text-xl font-editorial italic text-[#F5F0E6]/90 border-l-2 border-[#D7F36A] pl-4 mb-4 leading-relaxed">
                "{story.leadQuote}"
              </blockquote>
              <p className="text-xs sm:text-sm font-sans text-[#84877F] leading-relaxed mb-6">
                {story.fact}
              </p>
            </div>

            {/* Card Footer Bar */}
            <div className="pt-4 border-t border-[#F5F0E6]/10 flex items-center justify-between">
              <span className="text-xs font-space text-[#84877F]">
                CROWD SCORE: <strong className="text-[#D7F36A]">{story.dupe.dupeCrowdScore}/100</strong> (TRANQUIL)
              </span>
              <a
                href="#matches"
                className="inline-flex items-center gap-2 text-xs font-space font-bold uppercase tracking-wider text-[#D7F36A] hover:underline"
              >
                <span>COMPARE FULL AUDIT</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Coordinates Strip */}
      <div className="relative z-20 max-w-7xl mx-auto w-full px-6 sm:px-12 pb-6 flex items-center justify-between text-[11px] font-space text-[#84877F] uppercase tracking-wider border-t border-[#F5F0E6]/10 pt-4">
        <div>COASTAL & ALPINE PARALLEL SURVEY</div>
        <div>CONTINUE SCROLLING TO UNLOCK ARBITRAGE MODEL ↓</div>
      </div>
    </section>
  );
}
