"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ScrollWords, FadeIn, SplitText } from "./motion";

export function EditorialManifesto() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY1 = useTransform(scrollYProgress, [0, 1], ["40px", "-60px"]);
  const imgY2 = useTransform(scrollYProgress, [0, 1], ["80px", "-40px"]);

  return (
    <section ref={ref} className="relative py-32 sm:py-44 bg-[#050910] border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Eyebrow Header */}
        <div className="flex items-center justify-between pb-8 mb-16 border-b border-white/10">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#e06341]" />
            <span className="text-xs uppercase font-bold tracking-widest text-[#e06341]">
              01 / THE MANIFESTO
            </span>
          </div>
          <span className="text-xs text-[#8e9cb0] tracking-widest uppercase font-mono">
            VOLUME 01 • ISSUE 2026
          </span>
        </div>

        {/* 12-Column Asymmetric Editorial Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Framed Archival Photograph (3 cols) */}
          <div className="hidden lg:block lg:col-span-3">
            <motion.div
              style={{ y: imgY1 }}
              className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border border-white/10 group"
            >
              <Image
                src="https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=700&q=80"
                alt="Ksamil turquoise coves"
                fill
                sizes="25vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-[0.9]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-4 flex flex-col justify-end">
                <span className="text-[10px] text-[#2dd4bf] uppercase font-bold tracking-widest">
                  PLATE 01 • UNTOUCHED IONIAN
                </span>
                <span className="text-xs text-white font-medium mt-0.5">
                  Ksamil Coves, Albanian Riviera
                </span>
              </div>
            </motion.div>
          </div>

          {/* Center Column: High-Impact Typography (6 cols) */}
          <div className="lg:col-span-6 flex flex-col justify-center text-center px-2 sm:px-6">
            <span className="font-serif text-6xl text-[#e06341]/40 block select-none -mb-6 leading-none">
              “
            </span>

            <ScrollWords
              text="Modern tourism has become a crowded conveyor belt. You save for a year, fly ten hours, and end up standing in a two-hour line for a selfie in Santorini or paying €40 for a frozen pizza in Positano. We scouted identical coastlines and untouched alpine valleys to give you the real magic of travel again: wild azure water, welcoming tavernas, and freedom at a fraction of the cost."
              className="text-xl sm:text-2xl lg:text-3xl font-light text-[#f7f4ee] leading-[1.45] tracking-tight"
            />

            <div className="mt-8 pt-6 border-t border-white/10 max-w-xs mx-auto">
              <span className="text-xs font-serif italic text-[#8e9cb0] block">
                Destination Dupes Research Collective
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#e06341] mt-0.5 block">
                Field Scouts Across 34 Continents
              </span>
            </div>
          </div>

          {/* Right Column: Secondary Framed Photograph (3 cols) */}
          <div className="hidden lg:block lg:col-span-3">
            <motion.div
              style={{ y: imgY2 }}
              className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border border-white/10 group"
            >
              <Image
                src="https://images.unsplash.com/photo-1601581875309-fafbf2d3ed3a?auto=format&fit=crop&w=700&q=80"
                alt="Paros quiet alleys"
                fill
                sizes="25vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-[0.9]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-4 flex flex-col justify-end">
                <span className="text-[10px] text-[#e06341] uppercase font-bold tracking-widest">
                  PLATE 02 • THE CYCLADES REALITY
                </span>
                <span className="text-xs text-white font-medium mt-0.5">
                  Parikia Harbor, Paros Island
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
