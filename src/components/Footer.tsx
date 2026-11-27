import Link from "next/link";
import { Compass, Sparkles, Send, ShieldCheck, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#040911] text-[#9ba9bb] pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Col */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#ee7a57] to-[#f4936f] flex items-center justify-center text-white shadow-lg shadow-[#ee7a57]/30">
                <Compass className="w-5 h-5" />
              </div>
              <span className="font-bold text-xl tracking-wider text-[#f3eee3] uppercase">
                Destination<span className="text-[#ee7a57]">Dupes</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed max-w-sm text-[#9ba9bb] mb-6">
              The premier intelligence portal for viral destination dupes. Helping modern travelers avoid over-tourism, cut travel costs by 64%, and experience unspoiled cultural authenticity.
            </p>

            {/* Newsletter Pill Input */}
            <div className="max-w-md">
              <span className="text-xs font-bold uppercase tracking-wider text-[#f3eee3] block mb-2">
                Get Weekly Secret Dupe Alerts
              </span>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#ee7a57] flex-1"
                />
                <button className="px-5 py-2.5 rounded-xl bg-[#ee7a57] text-white text-xs font-bold uppercase tracking-wider hover:brightness-110 transition-colors shrink-0">
                  Join
                </button>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs uppercase font-bold tracking-wider text-[#f3eee3] mb-4">
              Explore Dupes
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
            <h4 className="text-xs uppercase font-bold tracking-wider text-[#f3eee3] mb-4">
              Tools & Data
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><a href="#calculator" className="hover:text-white transition-colors">Trip Savings Calculator</a></li>
              <li><a href="#compare" className="hover:text-white transition-colors">Head-to-Head Price Audit</a></li>
              <li><a href="#why-dupes" className="hover:text-white transition-colors">Google Trends Research</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">Traveler FAQ</a></li>
              <li><span className="text-emerald-400">🔥 +120% Search Demand</span></li>
            </ul>
          </div>

          {/* Trust & Ethics */}
          <div>
            <h4 className="text-xs uppercase font-bold tracking-wider text-[#f3eee3] mb-4">
              Our Commitment
            </h4>
            <div className="space-y-3 text-xs leading-relaxed">
              <div className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-[#34d399] shrink-0 mt-0.5" />
                <span>100% physically vetted destinations and safe boutique hotel providers.</span>
              </div>
              <div className="flex items-start gap-2">
                <Heart className="w-4 h-4 text-[#ee7a57] shrink-0 mt-0.5" />
                <span>Combats over-tourism by dispersing traveler spending to local family businesses.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© 2026 DestinationDupes.com. All rights reserved. Powered by Google Trends Travel Intelligence.</p>
          <div className="flex gap-6">
            <span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white transition-colors cursor-pointer">Terms of Service</span>
            <span className="hover:text-white transition-colors cursor-pointer">Editorial Ethics</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
