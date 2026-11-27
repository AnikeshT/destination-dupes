import Link from "next/link";
import { Compass, Sparkles, Send, ShieldCheck, Heart, Orbit, ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#10120E] text-[#84877F] pt-24 pb-12 border-t border-[#F5F0E6]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16 pb-16 border-b border-[#F5F0E6]/10">
          {/* Brand Col */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6 group">
              <div className="w-8 h-8 bg-[#D7F36A] flex items-center justify-center text-[#171914]">
                <Orbit className="w-4 h-4 text-[#171914]" />
              </div>
              <span className="font-extrabold text-xl tracking-wider text-[#F5F0E6] uppercase font-syne">
                DESTINATION<span className="text-[#D7F36A]">DUPES</span>
              </span>
            </Link>

            <p className="text-sm font-sans text-[#84877F] max-w-sm leading-relaxed mb-6">
              The premier independent travel publication analyzing over-tourism arbitrage. We document verified parallel coordinates that deliver identical beauty, dignity, and culture for a fraction of the cost.
            </p>

            <div className="text-xs font-space text-[#D7F36A] uppercase tracking-wider flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D7F36A] animate-ping" />
              <span>GLOBAL DISPATCH DESK ACTIVE // ALL 8 TWINS OPERATIONAL</span>
            </div>
          </div>

          {/* Quick Twins */}
          <div>
            <h4 className="text-xs uppercase font-space font-bold tracking-widest text-[#F5F0E6] mb-4">
              The 8 Twins
            </h4>
            <ul className="space-y-2 text-xs font-space">
              <li><a href="#matches" className="hover:text-white transition-colors">Ksamil (Positano Dupe)</a></li>
              <li><a href="#matches" className="hover:text-white transition-colors">Paros (Santorini Dupe)</a></li>
              <li><a href="#matches" className="hover:text-white transition-colors">Lakshadweep (Maldives Dupe)</a></li>
              <li><a href="#matches" className="hover:text-white transition-colors">Lombok (Bali Dupe)</a></li>
              <li><a href="#matches" className="hover:text-white transition-colors">Svaneti (Swiss Alps Dupe)</a></li>
              <li><a href="#matches" className="hover:text-white transition-colors">Puglia (Amalfi Dupe)</a></li>
              <li><a href="#matches" className="hover:text-white transition-colors">Kanazawa (Kyoto Dupe)</a></li>
              <li><a href="#matches" className="hover:text-white transition-colors">Azores (Maui Dupe)</a></li>
            </ul>
          </div>

          {/* Methodology */}
          <div>
            <h4 className="text-xs uppercase font-space font-bold tracking-widest text-[#F5F0E6] mb-4">
              Intelligence
            </h4>
            <ul className="space-y-2 text-xs font-space">
              <li><a href="#thesis" className="hover:text-white transition-colors">The Parallel Thesis</a></li>
              <li><a href="#matches" className="hover:text-white transition-colors">Before/After Split Lens</a></li>
              <li><a href="#calculator" className="hover:text-white transition-colors">Arbitrage ROI Model</a></li>
              <li><a href="#finder" className="hover:text-white transition-colors">Discovery Matchmaker</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">Factual Audit FAQ</a></li>
            </ul>
          </div>

          {/* Dispatch Subscription */}
          <div>
            <h4 className="text-xs uppercase font-space font-bold tracking-widest text-[#F5F0E6] mb-4">
              Private Dispatch
            </h4>
            <p className="text-xs font-sans text-[#84877F] mb-4">
              Receive secret parallel coordinates and flight flash sales directly. No spam.
            </p>
            <div className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="name@domain.com"
                className="bg-[#171914] border border-[#F5F0E6]/15 p-3 text-xs text-[#F5F0E6] placeholder-[#84877F] focus:outline-none focus:border-[#D7F36A] font-space"
              />
              <button className="py-2.5 bg-[#D7F36A] text-[#171914] text-xs font-space font-bold uppercase tracking-widest hover:bg-[#F5F0E6] transition-colors">
                SUBSCRIBE
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Editorial Strip */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-space text-[#84877F] uppercase tracking-wider">
          <p>© 2026 DESTINATION DUPES. ALL AUDITS INDEPENDENTLY COMPILED.</p>
          <div className="flex gap-6">
            <span className="hover:text-[#F5F0E6] cursor-pointer">METHODOLOGY</span>
            <span className="hover:text-[#F5F0E6] cursor-pointer">ETHICAL TRAVEL CHARTER</span>
            <span className="hover:text-[#F5F0E6] cursor-pointer">PRIVACY</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
