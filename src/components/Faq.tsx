"use client";

import { useState } from "react";
import { FAQS } from "@/data/dupes";
import { HelpCircle, ChevronDown, ChevronUp } from "lucide-react";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 relative bg-gradient-to-b from-[#050c16] via-[#0a1727]/50 to-[#050c16]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-[#ee7a57]/10 text-[#ee7a57] border border-[#ee7a57]/20 uppercase tracking-wider mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            Frequently Asked Questions
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#f3eee3] tracking-tight">
            Everything You Need To Know
          </h2>
          <p className="text-[#9ba9bb] text-base mt-2">
            Clear answers about flight connections, safety, accommodation quality, and booking.
          </p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="glass-panel rounded-2xl overflow-hidden border border-white/10 transition-colors"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-semibold text-[#f3eee3] text-base hover:text-[#ee7a57] transition-colors"
                >
                  <span>{faq.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-[#ee7a57] shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#9ba9bb] shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 text-sm text-[#9ba9bb] leading-relaxed border-t border-white/5 pt-4 animate-in fade-in duration-200">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
