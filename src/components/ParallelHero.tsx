"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { ArrowDownRight, Compass, Sparkles, Orbit } from "lucide-react";
import { DUPES_DATA } from "@/data/dupes";
import { useMagnetic } from "@/hooks/useMagnetic";

export function ParallelHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const primaryBtnRef = useMagnetic<HTMLAnchorElement>(0.35);
  const secondaryBtnRef = useMagnetic<HTMLAnchorElement>(0.35);

  const heroDupe = DUPES_DATA[0]; // Positano vs Ksamil
  const altDupe = DUPES_DATA[1];  // Santorini vs Paros

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      // 1. Initial State Setup
      gsap.set(".hero-line-inner", { yPercent: 130 });
      gsap.set(".hero-cutout-pill", { scaleX: 0, opacity: 0, transformOrigin: "left center" });
      gsap.set(".hero-asymmetric-plate", { y: 60, opacity: 0, rotate: -3 });
      gsap.set(".hero-meta", { opacity: 0, y: -12 });
      gsap.set(".hero-footer", { opacity: 0, y: 15 });

      // 2. Choreographed Entrance Timeline
      const introTl = gsap.timeline({ defaults: { ease: "power4.out" } });

      introTl
        .to(".hero-meta", {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
        })
        .to(
          ".hero-line-inner",
          {
            yPercent: 0,
            duration: 1.1,
            stagger: 0.14,
            ease: "power4.out",
          },
          "-=0.5"
        )
        .to(
          ".hero-cutout-pill",
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.9,
            ease: "expo.out",
          },
          "-=0.7"
        )
        .to(
          ".hero-asymmetric-plate",
          {
            y: 0,
            opacity: 1,
            rotate: 0,
            duration: 1.2,
            ease: "power3.out",
          },
          "-=0.8"
        )
        .to(
          ".hero-footer",
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
          },
          "-=0.6"
        );

      // 3. ScrollTrigger Parallax Choreography
      gsap.to(".hero-asymmetric-plate", {
        y: -100,
        rotate: 3,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: 1.2,
        },
      });

      gsap.to(".hero-bg-lines", {
        yPercent: 20,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[100svh] bg-[#171914] text-[#F5F0E6] flex flex-col justify-between pt-28 pb-10 px-4 sm:px-8 lg:px-12 overflow-hidden selection:bg-[#D7F36A] selection:text-[#171914]"
    >
      {/* Editorial Grid Linework Background */}
      <div className="hero-bg-lines absolute inset-0 border-x border-[#F5F0E6]/10 max-w-7xl mx-auto pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#F5F0E608_1px,transparent_1px),linear-gradient(to_bottom,#F5F0E608_1px,transparent_1px)] bg-[size:6rem_6rem] pointer-events-none" />

      {/* Top Issue Bar */}
      <div className="hero-meta relative z-20 flex flex-wrap items-center justify-between gap-4 max-w-7xl mx-auto w-full pt-4 border-b border-[#F5F0E6]/10 pb-4 text-xs font-space uppercase tracking-widest text-[#84877F]">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-[#D7F36A] animate-ping" />
          <span className="text-[#F5F0E6] font-semibold">ISSUE 01: THE PARALLEL WORLD</span>
        </div>
        <div className="hidden sm:flex items-center gap-6">
          <span>CURATED TRAVEL ARBITRAGE</span>
          <span>•</span>
          <span>OVER-TOURISM COUNTER-INTELLIGENCE</span>
        </div>
        <div className="text-[#D7F36A] font-bold">
          GLOBAL DISPATCH DESK // 2026
        </div>
      </div>

      {/* Main Massive Editorial Composition */}
      <div className="relative z-10 max-w-7xl mx-auto w-full my-auto py-10">
        {/* Category Pill Tag */}
        <div className="hero-meta inline-flex items-center gap-2 px-3.5 py-1 bg-[#D7F36A] text-[#171914] text-xs font-space font-bold uppercase tracking-widest mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          <span>VETTED GEOGRAPHIC TWINS AT 1/3 THE COST</span>
        </div>

        {/* Masked Headline Lines */}
        <div className="relative">
          {/* Row 1 */}
          <div className="overflow-hidden">
            <h1 className="hero-line-inner text-5xl sm:text-7xl md:text-8xl lg:text-[7.2rem] xl:text-[8.5rem] font-extrabold font-syne leading-[0.92] tracking-tighter uppercase text-[#F5F0E6]">
              THE WORLD
            </h1>
          </div>

          {/* Row 2 with Inset Photographic Cutout */}
          <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-8 overflow-hidden my-2">
            <div className="overflow-hidden">
              <h1 className="hero-line-inner text-5xl sm:text-7xl md:text-8xl lg:text-[7.2rem] xl:text-[8.5rem] font-extrabold font-syne leading-[0.92] tracking-tighter uppercase text-[#F5F0E6]">
                HAS A
              </h1>
            </div>

            {/* Inset Cutout Pill */}
            <div className="hero-cutout-pill relative h-16 sm:h-20 lg:h-24 w-52 sm:w-64 lg:w-80 rounded-full overflow-hidden border-2 border-[#D7F36A] shadow-2xl shrink-0 my-2 lg:my-0 group cursor-pointer">
              <Image
                src={heroDupe.dupeImage}
                alt="Ksamil Riviera"
                fill
                priority
                sizes="320px"
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/20" />
              <div className="absolute inset-0 flex items-center justify-center text-[10px] sm:text-xs font-space font-bold uppercase tracking-wider text-white bg-black/40 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
                KSAMIL, ALBANIA (VS POSITANO)
              </div>
            </div>
          </div>

          {/* Row 3 - Giant Editorial Serif Italic */}
          <div className="overflow-hidden">
            <h1 className="hero-line-inner text-5xl sm:text-7xl md:text-8xl lg:text-[7.2rem] xl:text-[8.5rem] font-normal font-editorial italic leading-[0.92] tracking-tight text-[#FF673D]">
              Cheaper Side.
            </h1>
          </div>

          {/* Floating Asymmetric Photographic Plate (Offset Right) */}
          <div className="hero-asymmetric-plate hidden xl:block absolute -top-10 right-0 w-80 aspect-[3/4] bg-[#20241E] p-3 border border-[#F5F0E6]/15 shadow-2xl">
            <div className="relative w-full h-[78%] overflow-hidden">
              <Image
                src={altDupe.dupeImage}
                alt="Paros, Greece"
                fill
                priority
                sizes="320px"
                className="object-cover"
              />
              <div className="absolute top-2 left-2 px-2 py-0.5 bg-[#171914] text-[10px] font-space font-bold text-[#D7F36A] uppercase">
                TWIN PAIR #02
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
          </div>
        </div>

        {/* Editorial Subtitle & Actions Grid */}
        <div className="hero-footer grid grid-cols-1 md:grid-cols-12 gap-8 items-end mt-12 pt-8 border-t border-[#F5F0E6]/10">
          <div className="md:col-span-7">
            <p className="text-lg sm:text-xl font-light text-[#F5F0E6]/85 font-editorial leading-relaxed max-w-2xl italic">
              "Why pay €600 a night to navigate gridlocked buses in Positano or wait in a two-hour selfie queue in Oia? Nature sculpted identical coastlines and glacial peaks across parallel borders—where wild seafood dinners are €15 and the beaches are completely yours."
            </p>
          </div>

          <div className="md:col-span-5 flex flex-wrap items-center justify-start md:justify-end gap-4">
            <a
              ref={primaryBtnRef}
              href="#matches"
              className="btn-magnetic px-8 py-4 bg-[#D7F36A] text-[#171914] font-space font-bold text-xs uppercase tracking-widest hover:bg-[#F5F0E6] transition-all flex items-center gap-2 group shadow-lg"
            >
              <span>INSPECT THE 8 TWINS</span>
              <ArrowDownRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
            </a>

            <a
              ref={secondaryBtnRef}
              href="#finder"
              className="btn-magnetic px-6 py-4 bg-transparent border border-[#F5F0E6]/25 text-[#F5F0E6] font-space font-semibold text-xs uppercase tracking-widest hover:bg-[#F5F0E6]/10 transition-all"
            >
              <span>LAUNCH FINDER</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Ticker / Coordinates Bar */}
      <div className="hero-footer relative z-10 max-w-7xl mx-auto w-full pt-4 border-t border-[#F5F0E6]/10 flex flex-wrap items-center justify-between text-[11px] font-space text-[#84877F] uppercase tracking-wider">
        <div>
          COORDINATES: 39.7719° N, 19.9983° E (ALBANIAN IONIAN)
        </div>
        <div className="hidden sm:block">
          ALGORITHM-FREE INDEPENDENT TRAVEL INTELLIGENCE
        </div>
        <div className="text-[#D7F36A] font-bold">
          SCROLL TO EXPLORE PARALLEL UNIVERSE ↓
        </div>
      </div>
    </section>
  );
}
