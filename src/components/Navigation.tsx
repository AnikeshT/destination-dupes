"use client";

import { useState } from "react";
import Link from "next/link";
import { Compass, Sparkles, Menu, X, ArrowRight } from "lucide-react";

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 py-4 transition-all duration-300">
      <div className="max-w-7xl mx-auto glass-panel rounded-2xl px-5 sm:px-6 py-3 flex items-center justify-between shadow-2xl border border-white/10 backdrop-blur-xl bg-[#060b13]/80">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#e06341] to-[#f4936f] flex items-center justify-center text-white shadow-lg shadow-[#e06341]/30 group-hover:scale-105 transition-transform duration-300">
            <Compass className="w-5 h-5 transition-transform duration-500 group-hover:rotate-45" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-base sm:text-lg tracking-wider text-[#f7f4ee] uppercase font-sans">
              Destination<span className="text-[#e06341]">Dupes</span>
            </span>
            <span className="text-[9px] text-[#8e9cb0] tracking-widest uppercase -mt-0.5">
              Curated Travel Alternatives
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-7 text-xs font-semibold uppercase tracking-wider text-[#8e9cb0]">
          <Link href="#manifesto" className="hover:text-[#f7f4ee] transition-colors">
            Manifesto
          </Link>
          <Link href="#compare" className="hover:text-[#f7f4ee] transition-colors">
            Dual Lens
          </Link>
          <Link href="#explorer" className="hover:text-[#f7f4ee] transition-colors">
            All Dupes
          </Link>
          <Link href="#calculator" className="hover:text-[#f7f4ee] transition-colors">
            Calculator
          </Link>
          <Link href="#why-dupes" className="hover:text-[#f7f4ee] transition-colors">
            Intelligence
          </Link>
          <Link href="#faq" className="hover:text-[#f7f4ee] transition-colors">
            FAQ
          </Link>
        </nav>

        {/* Action Button & Trend Pill */}
        <div className="hidden lg:flex items-center gap-4">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-[#e06341]/10 text-[#e06341] border border-[#e06341]/20">
            <Sparkles className="w-3 h-3 animate-pulse" />
            <span>Google Trend: +120%</span>
          </div>

          <a
            href="#explorer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#e06341] text-white text-xs font-bold tracking-wider uppercase hover:shadow-lg hover:shadow-[#e06341]/30 hover:brightness-110 active:scale-95 transition-all"
          >
            <span>Explore Dupes</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg text-[#8e9cb0] hover:text-white hover:bg-white/5 transition-colors"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 mx-auto max-w-7xl glass-panel rounded-2xl p-5 flex flex-col gap-4 shadow-2xl border border-white/10 animate-in fade-in slide-in-from-top-4 duration-200 bg-[#060b13]/95 backdrop-blur-2xl">
          <Link
            href="#manifesto"
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm text-[#f7f4ee] font-medium py-2 border-b border-white/5"
          >
            The Manifesto
          </Link>
          <Link
            href="#compare"
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm text-[#f7f4ee] font-medium py-2 border-b border-white/5"
          >
            Dual Lens Comparison
          </Link>
          <Link
            href="#explorer"
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm text-[#f7f4ee] font-medium py-2 border-b border-white/5"
          >
            All Destination Dupes
          </Link>
          <Link
            href="#calculator"
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm text-[#f7f4ee] font-medium py-2 border-b border-white/5"
          >
            Trip Savings Calculator
          </Link>
          <Link
            href="#why-dupes"
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm text-[#f7f4ee] font-medium py-2 border-b border-white/5"
          >
            Google Trends & Proof
          </Link>
          <Link
            href="#faq"
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm text-[#f7f4ee] font-medium py-2"
          >
            FAQ
          </Link>
          <a
            href="#explorer"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full text-center py-3.5 rounded-xl bg-[#e06341] text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-[#e06341]/30"
          >
            Find My Destination Dupe
          </a>
        </div>
      )}
    </header>
  );
}
