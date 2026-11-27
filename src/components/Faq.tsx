"use client";

import { useState } from "react";
import { FAQS } from "@/data/dupes";
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-28 bg-[#F5F0E6] text-[#171914] relative overflow-hidden border-b border-[#171914]/15">
      <div className="max-w-4xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-space font-bold uppercase tracking-widest text-[#315CE8] block mb-2">
            VOL. 08 // CLARITY & METHODOLOGY
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold font-syne tracking-tight uppercase leading-[0.95]">
            METHODOLOGY &
            <br />
            <span className="font-editorial italic font-normal text-[#171914]/75">
              Frequent Inquiries.
            </span>
          </h2>
          <p className="text-xs font-space text-[#171914]/70 uppercase tracking-wider mt-3">
            TRANSPARENT AUDIT DETAILS ON LOGISTICS, CRIME RATES, HOTEL STANDARDS, AND FLIGHT CONNECTIONS.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="border border-[#171914]/20 bg-[#EFE8DA] transition-colors"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 font-bold font-syne text-[#171914] text-base sm:text-lg uppercase tracking-tight hover:text-[#FF673D] transition-colors"
                >
                  <span>{faq.q}</span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-[#FF673D] shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#171914]/50 shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 text-sm text-[#171914]/80 leading-relaxed font-sans border-t border-[#171914]/10 pt-4">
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
