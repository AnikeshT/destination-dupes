"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { Sparkles, Compass, MapPin } from "lucide-react";
import { SplitText, FadeIn } from "@/components/motion";

const MOODBOARD_PLATES = [
  {
    title: "Naoussa Venetian Harbor",
    location: "Paros, Greece",
    coord: "37.1245° N, 25.2411° E",
    tag: "Santorini Dupe",
    img: "https://images.unsplash.com/photo-1601581875309-fafbf2d3ed3a?auto=format&fit=crop&w=1000&q=80",
    tilt: "-rotate-2",
  },
  {
    title: "Four Islands Lagoon",
    location: "Ksamil, Albania",
    coord: "39.7719° N, 19.9983° E",
    tag: "Amalfi Dupe",
    img: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1000&q=80",
    tilt: "rotate-3",
  },
  {
    title: "Bangaram Coral Atoll",
    location: "Lakshadweep, India",
    coord: "10.9416° N, 72.2905° E",
    tag: "Maldives Dupe",
    img: "https://images.unsplash.com/photo-1589556264800-08ae9e129a8c?auto=format&fit=crop&w=1000&q=80",
    tilt: "-rotate-1",
  },
  {
    title: "Mt. Shkhara Glacier Wall",
    location: "Svaneti, Georgia",
    coord: "43.0441° N, 42.7297° E",
    tag: "Swiss Alps Dupe",
    img: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=1000&q=80",
    tilt: "rotate-2",
  },
  {
    title: "Polignano Limestone Cliffs",
    location: "Puglia, Italy",
    coord: "40.9959° N, 17.2185° E",
    tag: "Capri Dupe",
    img: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1000&q=80",
    tilt: "-rotate-3",
  },
  {
    title: "Kenroku-en Pine Gardens",
    location: "Kanazawa, Japan",
    coord: "36.5613° N, 136.6562° E",
    tag: "Kyoto Dupe",
    img: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1000&q=80",
    tilt: "rotate-1",
  },
  {
    title: "Sete Cidades Twin Caldera",
    location: "São Miguel, Azores",
    coord: "37.7412° N, 25.6756° W",
    tag: "Maui Dupe",
    img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80",
    tilt: "-rotate-2",
  },
  {
    title: "Tanjung Aan Horseshoe Bay",
    location: "Lombok, Indonesia",
    coord: "8.5833° S, 116.1167° E",
    tag: "Bali Dupe",
    img: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80",
    tilt: "rotate-2",
  },
];

export function SurrealMoodboard() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const row1X = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const row2X = useTransform(scrollYProgress, [0, 1], ["-25%", "5%"]);

  return (
    <section ref={containerRef} className="py-32 bg-[#040711] relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-[#ff8c00]/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-16 text-center">
        <FadeIn>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-space font-semibold tracking-widest uppercase bg-white/[0.04] text-[#b8a4f9] border border-[#b8a4f9]/30 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            06 / THE ALTERNATE MOODBOARD
          </span>
        </FadeIn>
        <SplitText
          text="Fragments of a More Genuine World"
          className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#fbf8f3] font-syne tracking-tight"
        />
        <p className="text-base sm:text-lg text-[#8e9cb0] font-sans mt-4 max-w-2xl mx-auto">
          An archival photographic survey of alternate coastlines, volcanic islands, and alpine valleys that exist outside the tourist brochure loop.
        </p>
      </div>

      {/* Stream 1 */}
      <motion.div style={{ x: row1X }} className="flex gap-6 mb-8 w-[250%] sm:w-[180%] cursor-grab">
        {MOODBOARD_PLATES.slice(0, 4).map((plate, idx) => (
          <div
            key={idx}
            className={`w-[320px] sm:w-[420px] shrink-0 glass-panel p-4 rounded-3xl border border-white/10 ${plate.tilt} hover:rotate-0 transition-transform duration-500 group shadow-2xl`}
          >
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden mb-4" style={{ position: "relative" }}>
              <Image
                src={plate.img}
                alt={plate.title}
                fill
                sizes="420px"
                className="object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-95"
              />
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-space font-bold uppercase bg-black/60 text-[#ccff00] border border-[#ccff00]/30 backdrop-blur-md">
                {plate.tag}
              </div>
            </div>
            <div className="flex items-center justify-between text-xs font-space text-[#8e9cb0]">
              <span className="font-bold text-white font-syne text-base">{plate.title}</span>
              <span className="text-[#ff5733] font-medium">{plate.location}</span>
            </div>
            <div className="text-[10px] font-space text-gray-500 mt-1">
              {plate.coord}
            </div>
          </div>
        ))}
      </motion.div>

      {/* Stream 2 (Reversed) */}
      <motion.div style={{ x: row2X }} className="flex gap-6 w-[250%] sm:w-[180%] cursor-grab">
        {MOODBOARD_PLATES.slice(4).map((plate, idx) => (
          <div
            key={idx}
            className={`w-[320px] sm:w-[420px] shrink-0 glass-panel p-4 rounded-3xl border border-white/10 ${plate.tilt} hover:rotate-0 transition-transform duration-500 group shadow-2xl`}
          >
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden mb-4" style={{ position: "relative" }}>
              <Image
                src={plate.img}
                alt={plate.title}
                fill
                sizes="420px"
                className="object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-95"
              />
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-space font-bold uppercase bg-black/60 text-[#ccff00] border border-[#ccff00]/30 backdrop-blur-md">
                {plate.tag}
              </div>
            </div>
            <div className="flex items-center justify-between text-xs font-space text-[#8e9cb0]">
              <span className="font-bold text-white font-syne text-base">{plate.title}</span>
              <span className="text-[#ff5733] font-medium">{plate.location}</span>
            </div>
            <div className="text-[10px] font-space text-gray-500 mt-1">
              {plate.coord}
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
