"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

const row1 = [
  { src: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=900&q=80", label: "Ksamil, Albania", orig: "Amalfi Alternative" },
  { src: "https://images.unsplash.com/photo-1601581875309-fafbf2d3ed3a?auto=format&fit=crop&w=900&q=80", label: "Paros, Cyclades", orig: "Santorini Alternative" },
  { src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80", label: "Lake Bohinj, Slovenia", orig: "Swiss Alps Alternative" },
  { src: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80", label: "Phu Quoc, Vietnam", orig: "Bali Alternative" },
  { src: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=900&q=80", label: "Kanazawa, Japan", orig: "Kyoto Alternative" },
  { src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80", label: "São Miguel, Azores", orig: "Maui Alternative" },
];

const row2 = [
  { src: "https://images.unsplash.com/photo-1512100356356-de1b84283e18?auto=format&fit=crop&w=900&q=80", label: "Con Dao Archipelago", orig: "Untouched Coral" },
  { src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80", label: "Julian Alps Crest", orig: "Zero Crowds" },
  { src: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=900&q=80", label: "Ionian Secret Coves", orig: "Emerald Water" },
  { src: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=900&q=80", label: "Antiparos Sea Caves", orig: "Cycladic Silence" },
  { src: "https://images.unsplash.com/photo-1492571350019-22de08371fd3?auto=format&fit=crop&w=900&q=80", label: "Higashi Chaya Lane", orig: "Preserved Edo" },
  { src: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=900&q=80", label: "Sete Cidades Rim", orig: "Volcanic Twin Lakes" },
];

export function MarqueeGallery() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x1 = useTransform(scrollYProgress, [0, 1], ["0%", "-26%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["-26%", "0%"]);

  return (
    <section ref={ref} className="py-24 overflow-hidden relative border-y border-white/5 bg-[#030810]">
      {/* Header Label */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 flex items-center justify-between">
        <div>
          <span className="text-xs uppercase font-bold tracking-widest text-[#ee7a57] block">
            Visual Proof
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Same Postcard Landscapes. Zero Tourist Traps.
          </h3>
        </div>
        <span className="hidden sm:inline-block text-xs text-[#9ba9bb] tracking-wider uppercase font-medium">
          Scroll to explore ↔
        </span>
      </div>

      {/* Row 1: Sliding Left */}
      <motion.div style={{ x: x1 }} className="flex w-max gap-4 sm:gap-6 will-change-transform">
        {row1.map((item, i) => (
          <div
            key={i}
            className="relative h-[48vw] w-[64vw] sm:h-[22vw] sm:w-[32vw] shrink-0 rounded-2xl overflow-hidden group shadow-2xl"
            style={{ position: "relative" }}
          >
            <Image
              src={item.src}
              alt={item.label}
              fill
              sizes="32vw"
              className="object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-[0.85]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-5 flex flex-col justify-end">
              <span className="text-[10px] text-[#34d399] uppercase font-bold tracking-wider">
                {item.orig}
              </span>
              <h4 className="text-base font-bold text-white leading-tight mt-0.5">
                {item.label}
              </h4>
            </div>
          </div>
        ))}
      </motion.div>

      {/* Row 2: Sliding Right */}
      <motion.div style={{ x: x2 }} className="mt-4 sm:mt-6 flex w-max gap-4 sm:gap-6 will-change-transform">
        {row2.map((item, i) => (
          <div
            key={i}
            className="relative h-[40vw] w-[54vw] sm:h-[18vw] sm:w-[26vw] shrink-0 rounded-2xl overflow-hidden group shadow-2xl"
            style={{ position: "relative" }}
          >
            <Image
              src={item.src}
              alt={item.label}
              fill
              sizes="26vw"
              className="object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-[0.85]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-4 flex flex-col justify-end">
              <span className="text-[10px] text-[#ee7a57] uppercase font-bold tracking-wider">
                {item.orig}
              </span>
              <h4 className="text-sm font-bold text-white leading-tight mt-0.5">
                {item.label}
              </h4>
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
