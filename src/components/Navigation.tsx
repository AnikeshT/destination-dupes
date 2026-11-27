"use client";

import { useState } from "react";
import Link from "next/link";
import { Compass, Sparkles, Menu, X, ArrowDownRight, Orbit } from "lucide-react";

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 lg:px-12 py-4 transition-all duration-300">
      <div className="max-w-7xl mx-auto bg-[#171914]/90 backdrop-blur-xl border border-[#F5F0E6]/15 px-6 py-3.5 flex items-center justify-between shadow-2xl">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <div className="w-7 h-7 sm:w-8 sm:h-8 bg-[#D7F36A] flex items-center justify-center text-[#171914] shadow-md group-hover:rotate-45 transition-transform duration-300 shrink-0">
            <Orbit className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#171914]" />
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-sm sm:text-base tracking-wider text-[#F5F0E6] uppercase font-syne whitespace-nowrap">
              DESTINATION<span className="text-[#D7F36A]">DUPES</span>
            </span>
            <span className="text-[8px] sm:text-[9px] text-[#84877F] font-space tracking-widest uppercase -mt-1">
              THE PARALLEL WORLD // ED. 01
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-xs font-space font-bold uppercase tracking-widest text-[#84877F]">
          <Link href="#thesis" className="hover:text-[#F5F0E6] transition-colors">
            Thesis
          </Link>
          <Link href="#matches" className="hover:text-[#F5F0E6] transition-colors">
            The 8 Twins
          </Link>
          <Link href="#calculator" className="hover:text-[#F5F0E6] transition-colors">
            Arbitrage Model
          </Link>
          <Link href="#finder" className="hover:text-[#F5F0E6] transition-colors">
            Dupe Finder
          </Link>
          <Link href="#faq" className="hover:text-[#F5F0E6] transition-colors">
            FAQ
          </Link>
        </nav>

        {/* Right Action */}
        <div className="hidden lg:flex items-center gap-4">
          <div className="flex items-center gap-1.5 px-3 py-1 bg-[#F5F0E6]/5 border border-[#F5F0E6]/10 text-[10px] font-space font-bold uppercase text-[#D7F36A]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D7F36A] animate-ping" />
            <span>TREND +120%</span>
          </div>

          <a
            href="#finder"
            className="px-5 py-2.5 bg-[#D7F36A] hover:bg-[#F5F0E6] text-[#171914] font-space font-bold text-xs uppercase tracking-widest transition-all flex items-center gap-1.5 shadow-lg"
          >
            <span>MATCH DUPE</span>
            <ArrowDownRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-[#84877F] hover:text-[#F5F0E6]"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 max-w-7xl mx-auto bg-[#171914] border border-[#F5F0E6]/15 p-6 flex flex-col gap-4 shadow-2xl">
          <Link
            href="#thesis"
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm font-space font-bold uppercase text-[#F5F0E6] py-2 border-b border-[#F5F0E6]/10"
          >
            01 // The Thesis
          </Link>
          <Link
            href="#matches"
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm font-space font-bold uppercase text-[#F5F0E6] py-2 border-b border-[#F5F0E6]/10"
          >
            02 // The 8 Destination Twins
          </Link>
          <Link
            href="#calculator"
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm font-space font-bold uppercase text-[#F5F0E6] py-2 border-b border-[#F5F0E6]/10"
          >
            03 // Arbitrage Model
          </Link>
          <Link
            href="#finder"
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm font-space font-bold uppercase text-[#F5F0E6] py-2 border-b border-[#F5F0E6]/10"
          >
            04 // Visual Dupe Finder
          </Link>
          <Link
            href="#faq"
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm font-space font-bold uppercase text-[#F5F0E6] py-2"
          >
            05 // FAQ
          </Link>
          <a
            href="#finder"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full py-3.5 bg-[#D7F36A] text-[#171914] text-center font-space font-bold text-xs uppercase tracking-widest mt-2"
          >
            MATCH YOUR PARALLEL TWIN
          </a>
        </div>
      )}
    </header>
  );
}
