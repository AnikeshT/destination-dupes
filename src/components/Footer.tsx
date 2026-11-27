import Link from "next/link";
import { Compass, Sparkles, Send, ShieldCheck, Heart, Radio } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#040810] text-[#8e9cb0] pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Col */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#e06341] to-[#f4936f] flex items-center justify-center text-white shadow-lg shadow-[#e06341]/30">
                <Compass className="w-5 h-5" />
              </div>
              <span className="font-bold text-xl tracking-wider text-[#f7f4ee] uppercase">
                Destination<span className="text-[#e06341]">Dupes</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed max-w-sm text-[#8e9cb0] mb-6">
              The premier intelligence portal for viral destination dupes. Helping travelers bypass tourist congestion, reduce travel expenditure by 64%, and rediscover unspoiled cultural authenticity.
            </p>

            {/* Live travel desk indicator */}
            <div className="flex items-center gap-2 mb-6 text-xs text-[#2dd4bf] font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2dd4bf] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2dd4bf]"></span>
              </span>
              <span>Live Global Dispatch: All 6 Dupes Operational & Open</span>
            </div>

            {/* Newsletter Pill Input */}
            <div className="max-w-md">
              <span className="text-xs font-bold uppercase tracking-wider text-[#f7f4ee] block mb-2">
                Join the Private Dispatch
              </span>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="name@domain.com"
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#e06341] flex-1"
                />
                <button className="px-5 py-3 rounded-xl bg-[#e06341] text-white text-xs font-bold uppercase tracking-wider hover:brightness-110 transition-all shrink-0 shadow-lg shadow-[#e06341]/20">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs uppercase font-bold tracking-widest text-[#f7f4ee] mb-4">
              Verified Dupes
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><a href="#amalfi-ksamil" className="hover:text-white transition-colors">Ksamil (Amalfi Dupe)</a></li>
              <li><a href="#santorini-paros" className="hover:text-white transition-colors">Paros (Santorini Dupe)</a></li>
              <li><a href="#swiss-alps-slovenia" className="hover:text-white transition-colors">Julian Alps (Swiss Dupe)</a></li>
              <li><a href="#bali-phu-quoc" className="hover:text-white transition-colors">Phu Quoc (Bali Dupe)</a></li>
              <li><a href="#maui-azores" className="hover:text-white transition-colors">Azores (Maui Dupe)</a></li>
              <li><a href="#kyoto-kanazawa" className="hover:text-white transition-colors">Kanazawa (Kyoto Dupe)</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-xs uppercase font-bold tracking-widest text-[#f7f4ee] mb-4">
              Intelligence
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><a href="#compare" className="hover:text-white transition-colors">Dual-Lens Wipe Tool</a></li>
              <li><a href="#calculator" className="hover:text-white transition-colors">Dynamic ROI Calculator</a></li>
              <li><a href="#compare-table" className="hover:text-white transition-colors">Head-to-Head Line Items</a></li>
              <li><a href="#why-dupes" className="hover:text-white transition-colors">Google Trends Breakout</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">Traveler FAQ</a></li>
            </ul>
          </div>

          {/* Trust & Ethics */}
          <div>
            <h4 className="text-xs uppercase font-bold tracking-widest text-[#f7f4ee] mb-4">
              Ethical Travel
            </h4>
            <div className="space-y-3.5 text-xs leading-relaxed">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#2dd4bf] shrink-0 mt-0.5" />
                <span>100% physically vetted destinations and boutique accommodations.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Heart className="w-4 h-4 text-[#e06341] shrink-0 mt-0.5" />
                <span>Reversing over-tourism by directly supporting family-run local economies.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© 2026 DestinationDupes.com. All rights reserved. Powered by Google Trends Travel Intelligence.</p>
          <div className="flex gap-6">
            <span className="hover:text-white transition-colors cursor-pointer">Privacy Charter</span>
            <span className="hover:text-white transition-colors cursor-pointer">Editorial Methodology</span>
            <span className="hover:text-white transition-colors cursor-pointer">Overtourism Research</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
