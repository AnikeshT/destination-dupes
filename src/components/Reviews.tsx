import Image from "next/image";
import { TESTIMONIALS } from "@/data/dupes";
import { Star, MessageSquareQuote } from "lucide-react";

export function Reviews() {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-[#ee7a57]/10 text-[#ee7a57] border border-[#ee7a57]/20 uppercase tracking-wider mb-3">
            <MessageSquareQuote className="w-3.5 h-3.5" />
            Verified Traveler Stories
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#f3eee3] tracking-tight">
            Real Travelers. Real Savings.
          </h2>
          <p className="text-[#9ba9bb] text-base mt-3">
            Read how travelers swapped overcrowded tourist traps for untouched duplicate destinations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((review, idx) => (
            <div
              key={idx}
              className="glass-panel rounded-3xl p-7 border border-white/10 hover:border-[#ee7a57]/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex gap-1 text-[#f59e0b]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full badge-savings">
                    {review.savings}
                  </span>
                </div>

                <p className="text-sm text-[#f3eee3] leading-relaxed italic mb-6">
                  "{review.quote}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                <div className="relative w-11 h-11 rounded-full overflow-hidden border border-[#ee7a57]" style={{ position: "relative" }}>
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
                  <span className="text-xs text-[#9ba9bb] block">{review.role}</span>
                  <span className="text-[11px] text-[#ee7a57] font-medium block mt-0.5">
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
