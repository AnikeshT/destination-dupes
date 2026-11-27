"use client";

import Image from "next/image";
import { TESTIMONIALS } from "@/data/dupes";
import { Star, MessageSquareQuote } from "lucide-react";
import { SplitText, FadeIn } from "@/components/motion";

export function Reviews() {
  return (
    <section className="py-32 relative bg-[#060b13] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <FadeIn>
            <span className="text-xs font-semibold tracking-widest uppercase text-[#e06341] block mb-3">
              06 / DISPATCHES FROM THE GROUND
            </span>
          </FadeIn>
          <SplitText
            text="Field Notes from Early Converts"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#f7f4ee] tracking-tight"
          />
          <p className="text-[#8e9cb0] text-base mt-4 font-normal">
            Independent travelers who bypassed over-trafficked tourist traps and documented their experience in pristine dupe destinations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((review, idx) => (
            <div
              key={idx}
              className="glass-panel rounded-3xl p-8 border border-white/10 hover:border-[#e06341]/40 transition-all flex flex-col justify-between group hover:-translate-y-1 duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="flex gap-1 text-[#d4a359]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#2dd4bf]/15 text-[#2dd4bf] border border-[#2dd4bf]/20">
                    {review.savings}
                  </span>
                </div>

                <p className="text-sm text-[#f7f4ee]/90 leading-relaxed italic mb-8 font-sans">
                  "{review.quote}"
                </p>
              </div>

              <div className="flex items-center gap-3.5 pt-5 border-t border-white/10">
                <div className="relative w-11 h-11 rounded-full overflow-hidden border border-[#e06341]/50" style={{ position: "relative" }}>
                  <Image
                    src={review.avatar}
                    alt={review.author}
                    fill
                    sizes="44px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white leading-tight">{review.author}</h4>
                  <span className="text-xs text-[#8e9cb0] block">{review.role}</span>
                  <span className="text-[11px] text-[#e06341] font-semibold block mt-0.5">
                    {review.destination}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
