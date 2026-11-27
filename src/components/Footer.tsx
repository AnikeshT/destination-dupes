import Link from "next/link";
import { Compass, Sparkles, Send, ShieldCheck, Heart, Orbit } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#02050b] text-[#8e9cb0] pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Col */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-4 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#ff5733] to-[#ff8c00] flex items-center justify-center text-white shadow-lg shadow-[#ff5733]/30">
                <Orbit className="w-5 h-5 text-white" />
              </div>
              <span className="font-extrabold text-xl tracking-wider text-[#fbf8f3] uppercase font-syne">
                DESTINATION<span className="text-[#ff5733]">DUPES</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed max-w-sm text-[#8e9cb0] mb-6 font-sans">
              The premier intelligence portal for viral destination dupes. Helping travelers bypass tourist congestion, reduce travel expenditure by up to 75%, and discover untouched parallel worlds.
            </p>

            {/* Live travel desk indicator */}
            <div className="flex items-center gap-2 mb-6 text-xs text-[#ccff00] font-space font-semibold">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ccff00] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#ccff00]"></span>
              </span>
              <span>PARALLEL REALITY PORTAL OPERATIONAL</span>
            </div>

            {/* Newsletter Pill Input */}
            <div className="max-w-md">
              <span className="text-xs font-space font-bold uppercase tracking-wider text-[#fbf8f3] block mb-2">
                Join The Private Dispatch
              </span>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="name@domain.com"
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#ff5733] flex-1 font-space"
                />
                <button className="px-5 py-3 rounded-xl bg-[#ff5733] text-white font-space text-xs font-bold uppercase tracking-wider hover:brightness-110 transition-all shrink-0 shadow-lg shadow-[#ff5733]/20">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs uppercase font-space font-bold tracking-widest text-[#fbf8f3] mb-4">
              Verified Twins
            </h4>
            <ul className="space-y-2.5 text-xs font-space">
              <li><a href="#matches" className="hover:text-white transition-colors">Paros (Santorini Dupe)</a></li>
              <li><a href="#matches" className="hover:text-white transition-colors">Ksamil (Amalfi Dupe)</a></li>
              <li><a href="#matches" className="hover:text-white transition-colors">Lakshadweep (Maldives Dupe)</a></li>
              <li><a href="#matches" className="hover:text-white transition-colors">Lombok (Bali Dupe)</a></li>
              <li><a href="#matches" className="hover:text-white transition-colors">Svaneti (Swiss Alps Dupe)</a></li>
              <li><a href="#matches" className="hover:text-white transition-colors">Puglia (Amalfi Coast Dupe)</a></li>
              <li><a href="#matches" className="hover:text-white transition-colors">Kanazawa (Kyoto Dupe)</a></li>
              <li><a href="#matches" className="hover:text-white transition-colors">Azores (Maui Dupe)</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-xs uppercase font-space font-bold tracking-widest text-[#fbf8f3] mb-4">
              Intelligence
            </h4>
            <ul className="space-y-2.5 text-xs font-space">
              <li><a href="#matches" className="hover:text-white transition-colors">Dual-Lens Wipe Tool</a></li>
              <li><a href="#finder" className="hover:text-white transition-colors">Dupe Matchmaker Engine</a></li>
              <li><a href="#calculator" className="hover:text-white transition-colors">Dynamic ROI Calculator</a></li>
              <li><a href="#big-idea" className="hover:text-white transition-colors">The Parallel Thesis</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">Traveler FAQ</a></li>
            </ul>
          </div>

          {/* Trust & Ethics */}
          <div>
            <h4 className="text-xs uppercase font-space font-bold tracking-widest text-[#fbf8f3] mb-4">
              Ethical Travel
            </h4>
            <div className="space-y-3.5 text-xs font-sans leading-relaxed">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#ccff00] shrink-0 mt-0.5" />
                <span>100% physically vetted destinations and boutique accommodations.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Heart className="w-4 h-4 text-[#ff5733] shrink-0 mt-0.5" />
                <span>Reversing over-tourism by directly supporting family-run local economies.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-space">
          <p>© 2026 DestinationDupes.com. All rights reserved. Powered by Google Trends Travel Intelligence.</p>
          <div className="flex gap-6 text-[#8e9cb0]">
            <span className="hover:text-white transition-colors cursor-pointer">Privacy Charter</span>
            <span className="hover:text-white transition-colors cursor-pointer">Editorial Methodology</span>
            <span className="hover:text-white transition-colors cursor-pointer">Overtourism Research</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

