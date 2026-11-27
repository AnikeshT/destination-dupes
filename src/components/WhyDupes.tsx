import { WHY_DUPES_STATS } from "@/data/dupes";
import { TrendingUp, Sparkles, ShieldCheck, HeartHandshake, Globe } from "lucide-react";
import { AnimeCounter } from "@/components/AnimeCounter";
import { SplitText, FadeIn } from "@/components/motion";

export function WhyDupes() {
  return (
    <section id="why-dupes" className="py-28 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#ee7a57]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-[#ee7a57]/10 text-[#ee7a57] border border-[#ee7a57]/20 uppercase tracking-wider mb-3">
              <TrendingUp className="w-3.5 h-3.5" />
              The Data Behind The Trend
            </div>
          </FadeIn>

          <SplitText
            text="Why The World Is Switching To Destination Dupes"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#f3eee3] tracking-tight"
          />

          <FadeIn delay={0.2}>
            <p className="text-[#9ba9bb] text-base mt-3 max-w-2xl mx-auto">
              Google Trends identified "Destination Dupes" as the #1 viral travel phenomenon with a +120% global surge. Here is why savvy travelers are leaving congested tourist hubs behind.
            </p>
          </FadeIn>
        </div>

        {/* 4 Stats Cards with AnimeCounter */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <FadeIn delay={0.1}>
            <div className="glass-panel rounded-2xl p-6 border border-white/10 hover:border-[#ee7a57]/40 transition-all group h-full">
              <div className="text-4xl sm:text-5xl font-extrabold text-[#ee7a57] group-hover:scale-105 transition-transform duration-300">
                <AnimeCounter value={64} suffix="%" />
              </div>
              <div className="text-base font-bold text-[#f3eee3] mt-2">Average Trip Cost Saved</div>
              <p className="text-xs text-[#9ba9bb] mt-1.5 leading-relaxed">Spend less than half on flights, luxury stays, and farm-to-table dining.</p>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="glass-panel rounded-2xl p-6 border border-white/10 hover:border-[#ee7a57]/40 transition-all group h-full">
              <div className="text-4xl sm:text-5xl font-extrabold text-[#34d399] group-hover:scale-105 transition-transform duration-300">
                <AnimeCounter value={3.4} suffix="x" />
              </div>
              <div className="text-base font-bold text-[#f3eee3] mt-2">Fewer Tourists / Sq Mile</div>
              <p className="text-xs text-[#9ba9bb] mt-1.5 leading-relaxed">Zero cruise ship gridlocks, no 4-hour queues, no selfie-stick crowds.</p>
            </div>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div className="glass-panel rounded-2xl p-6 border border-white/10 hover:border-[#ee7a57]/40 transition-all group h-full">
              <div className="text-4xl sm:text-5xl font-extrabold text-[#ee7a57] group-hover:scale-105 transition-transform duration-300">
                <AnimeCounter value={120} prefix="+" suffix="%" />
              </div>
              <div className="text-base font-bold text-[#f3eee3] mt-2">Google Trends Surge</div>
              <p className="text-xs text-[#9ba9bb] mt-1.5 leading-relaxed">The fastest growing travel trend recognized worldwide by Google data.</p>
            </div>
          </FadeIn>

          <FadeIn delay={0.4}>
            <div className="glass-panel rounded-2xl p-6 border border-white/10 hover:border-[#ee7a57]/40 transition-all group h-full">
              <div className="text-4xl sm:text-5xl font-extrabold text-[#34d399] group-hover:scale-105 transition-transform duration-300">
                <AnimeCounter value={100} suffix="%" />
              </div>
              <div className="text-base font-bold text-[#f3eee3] mt-2">Verified Vetted Stays</div>
              <p className="text-xs text-[#9ba9bb] mt-1.5 leading-relaxed">Every dupe tested and verified for safety, luxury standard, and local warmth.</p>
            </div>
          </FadeIn>
        </div>

        {/* Three Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FadeIn delay={0.2}>
            <div className="bg-white/5 rounded-3xl p-8 border border-white/10 flex flex-col justify-between h-full hover:bg-white/[0.08] transition-colors">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#ee7a57]/20 flex items-center justify-center text-[#ee7a57] mb-5">
                  <Globe className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Sustainable & Anti-Overtourism</h3>
                <p className="text-sm text-[#9ba9bb] leading-relaxed">
                  Popular destinations like Venice, Santorini, and Kyoto are struggling under ecological strain. By traveling to verified dupes, you support local economies that genuinely welcome tourism.
                </p>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div className="bg-white/5 rounded-3xl p-8 border border-white/10 flex flex-col justify-between h-full hover:bg-white/[0.08] transition-colors">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#10b981]/20 flex items-center justify-center text-[#34d399] mb-5">
                  <HeartHandshake className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">True Cultural Authenticity</h3>
                <p className="text-sm text-[#9ba9bb] leading-relaxed">
                  When you dine in Ksamil, Paros, or Kanazawa, you aren't treated as a tourist number. Family-owned tavernas and artisans take genuine pride in sharing their regional wines and recipes.
                </p>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.4}>
            <div className="bg-white/5 rounded-3xl p-8 border border-white/10 flex flex-col justify-between h-full hover:bg-white/[0.08] transition-colors">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-amber-500/20 flex items-center justify-center text-amber-400 mb-5">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Luxury at Non-Inflated Rates</h3>
                <p className="text-sm text-[#9ba9bb] leading-relaxed">
                  Instead of paying $600 for a cramped hotel room with caldera views, you can stay in a modern, private pool villa on the beach for $120/night. Your vacation budget goes 3x further.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
