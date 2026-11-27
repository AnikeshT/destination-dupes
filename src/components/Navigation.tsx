"use client";

import { useState } from "react";
import Link from "next/link";
import { Compass, Sparkles, Menu, X, ArrowRight, Orbit } from "lucide-react";

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 py-4 transition-all duration-300">
      <div className="max-w-7xl mx-auto glass-panel-surreal rounded-2xl px-5 sm:px-6 py-3.5 flex items-center justify-between shadow-2xl border border-white/10 backdrop-blur-2xl bg-[#040711]/80">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#ff5733] to-[#ff8c00] flex items-center justify-center text-white shadow-lg shadow-[#ff5733]/30 group-hover:scale-105 transition-transform duration-300">
            <Orbit className="w-5 h-5 transition-transform duration-500 group-hover:rotate-90 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-base sm:text-lg tracking-wider text-[#fbf8f3] uppercase font-syne">
              DESTINATION<span className="text-[#ff5733]">DUPES</span>
            </span>
            <span className="text-[9px] text-[#b8a4f9] font-space tracking-widest uppercase -mt-0.5">
              THE ALTERNATE REALITY
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-7 text-xs font-space font-semibold uppercase tracking-wider text-[#8e9cb0]">
          <Link href="#big-idea" className="hover:text-[#fbf8f3] transition-colors">
            The Thesis
          </Link>
          <Link href="#matches" className="hover:text-[#fbf8f3] transition-colors">
            Destination Matches
          </Link>
          <Link href="#finder" className="hover:text-[#fbf8f3] transition-colors">
            Dupe Finder
          </Link>
          <Link href="#calculator" className="hover:text-[#fbf8f3] transition-colors">
            ROI Calculator
          </Link>
          <Link href="#faq" className="hover:text-[#fbf8f3] transition-colors">
            FAQ
          </Link>
        </nav>

        {/* Action Button & Trend Pill */}
        <div className="hidden lg:flex items-center gap-4">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-space font-bold bg-[#ccff00]/10 text-[#ccff00] border border-[#ccff00]/25">
            <Sparkles className="w-3 h-3 animate-pulse" />
            <span>TRENDING +120%</span>
          </div>

          <a
            href="#finder"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#ff5733] text-white font-space text-xs font-bold tracking-wider uppercase hover:shadow-lg hover:shadow-[#ff5733]/30 hover:brightness-110 active:scale-95 transition-all"
          >
            <span>MATCH YOUR DUPE</span>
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
        <div className="md:hidden mt-2 mx-auto max-w-7xl glass-panel-surreal rounded-2xl p-6 flex flex-col gap-4 shadow-2xl border border-white/10 animate-in fade-in slide-in-from-top-4 duration-200 bg-[#040711]/95 backdrop-blur-2xl">
          <Link
            href="#big-idea"
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm font-space text-[#fbf8f3] py-2 border-b border-white/5"
          >
            01 / The Big Idea
          </Link>
          <Link
            href="#matches"
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm font-space text-[#fbf8f3] py-2 border-b border-white/5"
          >
            02 / Destination Matches
          </Link>
          <Link
            href="#finder"
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm font-space text-[#fbf8f3] py-2 border-b border-white/5"
          >
            03 / Dupe Matchmaker
          </Link>
          <Link
            href="#calculator"
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm font-space text-[#fbf8f3] py-2 border-b border-white/5"
          >
            04 / Savings Calculator
          </Link>
          <Link
            href="#faq"
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm font-space text-[#fbf8f3] py-2"
          >
            05 / FAQ
          </Link>
          <a
            href="#finder"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full text-center py-3.5 rounded-xl bg-[#ff5733] text-white font-space font-bold text-xs uppercase tracking-wider shadow-lg shadow-[#ff5733]/30"
          >
            FIND YOUR DESTINATION DUPE
          </a>
        </div>
      )}
    </header>
  );
}

