"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ScrollWords, FadeIn } from "./motion";

export function EditorialManifesto() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [80, -120]);
  const y2 = useTransform(scrollYProgress, [0, 1], [40, -180]);

  return (
    <section ref={ref} className="relative overflow-hidden py-28 sm:py-36 bg-[#040a14]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <FadeIn>
          <span className="text-xs uppercase font-bold tracking-widest text-[#ee7a57] block mb-6">
            The Philosophy of The Dupe
          </span>
        </FadeIn>

        <ScrollWords
          text="Modern tourism has become a crowded conveyor belt. You save for a year, fly ten hours, and end up standing in a two-hour line for a selfie in Santorini or paying €40 for a frozen pizza in Positano. We scouted identical coastlines and untouched alpine valleys to give you the real magic of travel again: wild azure water, welcoming tavernas, and freedom at a fraction of the cost."
          className="text-2xl sm:text-3xl lg:text-4xl font-light text-[#f3eee3] leading-[1.35] tracking-tight max-w-4xl mx-auto"
        />

        {/* Floating parallax photos */}
        <motion.div
          style={{ y: y1 }}
          className="absolute -top-10 left-2 hidden xl:block w-36 aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border border-white/10 opacity-70 pointer-events-none"
        >
          <Image
            src="https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=400&q=80"
            alt="Ksamil coves"
            fill
            className="object-cover"
          />
        </motion.div>

        <motion.div
          style={{ y: y2 }}
          className="absolute -bottom-10 right-2 hidden xl:block w-40 aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl border border-white/10 opacity-70 pointer-events-none"
        >
          <Image
            src="https://images.unsplash.com/photo-1601581875309-fafbf2d3ed3a?auto=format&fit=crop&w=400&q=80"
            alt="Paros alleys"
            fill
            className="object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
