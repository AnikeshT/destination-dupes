"use client";

import { useState } from "react";
import { DupeDestination } from "@/data/dupes";
import { X, CheckCircle, Calendar, Users, Mail, Phone, Plane, Sparkles } from "lucide-react";

interface BookingModalProps {
  dupe: DupeDestination | null;
  onClose: () => void;
}

export function BookingModal({ dupe, onClose }: BookingModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    partySize: "2",
    travelMonth: "June 2026",
    notes: ""
  });

  if (!dupe) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl glass-panel rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/10 text-gray-300 hover:text-white hover:bg-white/20 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-10">
            <div className="w-16 h-16 rounded-full bg-[#10b981]/20 text-[#34d399] flex items-center justify-center mx-auto mb-4 border border-[#34d399]/40">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Itinerary & Guide Request Sent!</h3>
            <p className="text-sm text-[#9ba9bb] max-w-md mx-auto mb-6">
              We've dispatched your personalized 5-day itinerary and vetted boutique hotel rates for{" "}
              <strong className="text-[#f3eee3]">{dupe.dupeName}</strong> to <strong className="text-[#ee7a57]">{formData.email}</strong>.
            </p>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs text-emerald-300 font-medium mb-6">
              Estimated Trip Savings: ${dupe.savedAmount.toLocaleString()} ({dupe.savingsPercent}% vs {dupe.originalName})
            </div>
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl bg-[#ee7a57] text-white text-xs font-bold uppercase tracking-wider"
            >
              Back To Destination Dupes
            </button>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-md bg-[#ee7a57]/20 text-[#ee7a57]">
                Curated Travel Concierge
              </span>
              <span className="text-xs text-[#34d399] font-bold">Save {dupe.savingsPercent}%</span>
            </div>

            <h3 className="text-2xl font-bold text-[#f3eee3]">
              Plan Your Trip to {dupe.dupeName}
            </h3>
            <p className="text-xs text-[#9ba9bb] mt-1 mb-6">
              Get vetted boutique villa availability, secret local taverna recommendations, and private boat hire rates.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-[#9ba9bb] block mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#ee7a57]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-[#9ba9bb] block mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#ee7a57]"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-[#9ba9bb] block mb-1">WhatsApp / Phone</label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#ee7a57]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-[#9ba9bb] block mb-1">Number of Travelers</label>
                  <select
                    value={formData.partySize}
                    onChange={(e) => setFormData({ ...formData, partySize: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#ee7a57]"
                  >
                    <option value="1" className="bg-[#0a1727]">Solo Traveler</option>
                    <option value="2" className="bg-[#0a1727]">Couple / 2 People</option>
                    <option value="3-4" className="bg-[#0a1727]">Small Group (3–4)</option>
                    <option value="5+" className="bg-[#0a1727]">Family / Large Group (5+)</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-[#9ba9bb] block mb-1">Target Travel Window</label>
                  <input
                    type="text"
                    value={formData.travelMonth}
                    onChange={(e) => setFormData({ ...formData, travelMonth: e.target.value })}
                    placeholder="e.g. July 2026"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#ee7a57]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#9ba9bb] block mb-1">Special Preferences or Notes</label>
                <textarea
                  rows={2}
                  placeholder="Tell us if you want private boat transfers, hiking guides, or honeymoon suite perks..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#ee7a57]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#ee7a57] to-[#e66c48] text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-[#ee7a57]/30 hover:brightness-110 active:scale-95 transition-all mt-4"
              >
                Send Me Free {dupe.dupeName} Guide & Stays
              </button>

              <p className="text-[11px] text-gray-400 text-center">
                🔒 We respect your privacy. No spam. You'll receive instant PDF guide + verified rate unlocks.
              </p>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
