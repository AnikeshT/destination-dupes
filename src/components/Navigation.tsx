"use client";

import { useState } from "react";
import Link from "next/link";
import { Compass, Sparkles, Menu, X, ArrowRight } from "lucide-react";

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 py-3 transition-all duration-300">
      <div className="max-w-7xl mx-auto glass-panel rounded-2xl px-5 py-3 flex items-center justify-between shadow-2xl">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#ee7a57] to-[#f4936f] flex items-center justify-center text-white shadow-lg shadow-[#ee7a57]/30 group-hover:scale-105 transition-transform duration-300">
            <Compass className="w-5 h-5 transition-transform duration-500 group-hover:rotate-45" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg tracking-wider text-[#f3eee3] uppercase font-sans">
              Destination<span className="text-[#ee7a57]">Dupes</span>
            </span>
            <span className="text-[10px] text-[#9ba9bb] tracking-widest uppercase -mt-1">
              Curated Travel Alternatives
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#9ba9bb]">
          <Link href="#explorer" className="hover:text-[#f3eee3] transition-colors">
            All Dupes
          </Link>
          <Link href="#compare" className="hover:text-[#f3eee3] transition-colors">
            Head-to-Head
          </Link>
          <Link href="#calculator" className="hover:text-[#f3eee3] transition-colors">
            Savings Calculator
          </Link>
          <Link href="#why-dupes" className="hover:text-[#f3eee3] transition-colors">
            Why Dupes
          </Link>
          <Link href="#faq" className="hover:text-[#f3eee3] transition-colors">
            FAQ
          </Link>
        </nav>

        {/* Action Button & Trend Pill */}
        <div className="hidden lg:flex items-center gap-4">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#ee7a57]/10 text-[#ee7a57] border border-[#ee7a57]/20">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>Google Trend: +120%</span>
          </div>

          <a
            href="#explorer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#ee7a57] to-[#e66c48] text-white text-xs font-semibold tracking-wide uppercase hover:shadow-lg hover:shadow-[#ee7a57]/25 hover:brightness-110 active:scale-95 transition-all"
          >
            <span>Explore Dupes</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg text-[#9ba9bb] hover:text-white hover:bg-white/5 transition-colors"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 mx-auto max-w-7xl glass-panel rounded-2xl p-5 flex flex-col gap-4 shadow-2xl animate-in fade-in slide-in-from-top-4 duration-200">
          <Link
            href="#explorer"
            onClick={() => setMobileMenuOpen(false)}
            className="text-base text-[#f3eee3] font-medium py-2 border-b border-white/5"
          >
            All Destination Dupes
          </Link>
          <Link
            href="#compare"
            onClick={() => setMobileMenuOpen(false)}
            className="text-base text-[#f3eee3] font-medium py-2 border-b border-white/5"
          >
            Head-to-Head Comparison
          </Link>
          <Link
            href="#calculator"
            onClick={() => setMobileMenuOpen(false)}
            className="text-base text-[#f3eee3] font-medium py-2 border-b border-white/5"
          >
            Trip Savings Calculator
          </Link>
          <Link
            href="#why-dupes"
            onClick={() => setMobileMenuOpen(false)}
            className="text-base text-[#f3eee3] font-medium py-2 border-b border-white/5"
          >
            Google Trends & Proof
          </Link>
          <Link
            href="#faq"
            onClick={() => setMobileMenuOpen(false)}
            className="text-base text-[#f3eee3] font-medium py-2"
          >
            FAQ
          </Link>
          <a
            href="#explorer"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full text-center py-3 rounded-xl bg-[#ee7a57] text-white font-semibold text-sm shadow-lg shadow-[#ee7a57]/30"
          >
            Find My Destination Dupe
          </a>
        </div>
      )}
    </header>
  );
}
