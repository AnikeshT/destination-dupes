"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { Sparkles, Compass, MapPin, ArrowUpRight } from "lucide-react";

const MOODBOARD_FRAMES = [
  {
    id: "01",
    title: "Naoussa Venetian Quays",
    location: "Paros, Cyclades",
    coords: "37.1245° N, 25.2411° E",
    dupeFor: "Santorini Dupe",
    img: "https://images.unsplash.com/photo-1601581875309-fafbf2d3ed3a?auto=format&fit=crop&w=1200&q=85",
    aspect: "aspect-[4/5]",
    colSpan: "lg:col-span-4",
    offset: "lg:translate-y-8",
  },
  {
    id: "02",
    title: "Four Islets Shallows",
    location: "Ksamil, Albanian Riviera",
    coords: "39.7719° N, 19.9983° E",
    dupeFor: "Amalfi Coast Dupe",
    img: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1200&q=85",
    aspect: "aspect-[16/10]",
    colSpan: "lg:col-span-8",
    offset: "",
  },
  {
    id: "03",
    title: "Bangaram Coral Atoll",
    location: "Lakshadweep, Arabian Sea",
    coords: "10.9416° N, 72.2905° E",
    dupeFor: "Maldives Dupe",
    img: "https://images.unsplash.com/photo-1589556264800-08ae9e129a8c?auto=format&fit=crop&w=1200&q=85",
    aspect: "aspect-[16/10]",
    colSpan: "lg:col-span-7",
    offset: "",
  },
  {
    id: "04",
    title: "Medieval Stone Towers",
    location: "Ushguli & Svaneti, Georgia",
    coords: "43.0441° N, 42.7297° E",
    dupeFor: "Zermatt Alps Dupe",
    img: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=1200&q=85",
    aspect: "aspect-[4/5]",
    colSpan: "lg:col-span-5",
    offset: "lg:-translate-y-12",
  },
  {
    id: "05",
    title: "Kenroku-en Meditative Moss",
    location: "Kanazawa, Japan",
    coords: "36.5613° N, 136.6562° E",
    dupeFor: "Kyoto Dupe",
    img: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1200&q=85",
    aspect: "aspect-[4/5]",
    colSpan: "lg:col-span-5",
    offset: "",
  },
  {
    id: "06",
    title: "Twin Volcanic Lagoons",
    location: "Sete Cidades, Azores",
    coords: "37.7412° N, 25.6756° W",
    dupeFor: "Maui Dupe",
    img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85",
    aspect: "aspect-[16/10]",
    colSpan: "lg:col-span-7",
    offset: "lg:translate-y-6",
  },
];

export function ParallelMoodboard() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [-30, 30]);

  return (
    <section
      ref={containerRef}
      className="py-28 bg-[#F5F0E6] text-[#171914] relative overflow-hidden border-b border-[#171914]/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#171914]/20 mb-16">
          <div>
            <span className="text-xs font-space font-bold uppercase tracking-widest text-[#315CE8] block mb-2">
              VOL. 06 // CINEMATIC ARCHIVE
            </span>
            <h2 className="text-4xl sm:text-6xl font-extrabold font-syne tracking-tight uppercase leading-[0.95]">
              FRAGMENTS OF
              <br />
              <span className="font-editorial italic font-normal text-[#171914]/75">
                The Parallel World.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-xs font-space text-[#171914]/70 uppercase tracking-wider leading-relaxed">
            AN ASYMMETRICAL EDITORIAL SURVEY OF PRISTINE COASTLINES, MEDIEVAL TOWERS, AND VOLCANIC CALDERAS OUTSIDE THE TOURIST MACHINE.
          </p>
        </div>

        {/* Asymmetrical Grid Compositions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {MOODBOARD_FRAMES.map((frame) => (
            <div
              key={frame.id}
              className={`${frame.colSpan} ${frame.offset} group relative transition-transform duration-500`}
            >
              <div className={`relative ${frame.aspect} w-full overflow-hidden border border-[#171914]/20 bg-[#EFE8DA]`}>
                <Image
                  src={frame.img}
                  alt={frame.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 800px"
                  className="object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-95"
                />
                {/* Floating Tag */}
                <div className="absolute top-4 left-4 z-10 px-2.5 py-1 bg-[#171914] text-[#D7F36A] text-[10px] font-space font-bold uppercase tracking-wider">
                  {frame.dupeFor}
                </div>
                <div className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-[#F5F0E6] text-[#171914] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>

              {/* Caption Line */}
              <div className="mt-3 flex items-start justify-between text-xs font-space border-b border-[#171914]/15 pb-2">
                <div>
                  <h4 className="font-bold uppercase tracking-wider text-[#171914] font-syne text-sm">
                    {frame.title}
                  </h4>
                  <span className="text-[#171914]/60 text-[11px] block mt-0.5">
                    {frame.location}
                  </span>
                </div>
                <div className="text-right text-[10px] text-[#171914]/50">
                  {frame.coords}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
