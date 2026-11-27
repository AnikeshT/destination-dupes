"use client";

import { useState } from "react";
import Link from "next/link";
import { Compass, Menu, X, ArrowRight, Sparkles } from "lucide-react";

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 lg:px-12 py-3.5 transition-all duration-300">
      <div className="max-w-7xl mx-auto bg-[#171914]/95 backdrop-blur-md border border-[#F5F0E6]/15 px-5 sm:px-7 py-3 flex items-center justify-between shadow-2xl">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <div className="w-8 h-8 bg-[#D7F36A] flex items-center justify-center text-[#171914] shadow-md group-hover:rotate-45 transition-transform duration-300 shrink-0">
            <Compass className="w-4 h-4 text-[#171914]" />
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-base tracking-wider text-[#F5F0E6] uppercase font-syne whitespace-nowrap">
              DESTINATION<span className="text-[#D7F36A]">DUPES</span>
            </span>
            <span className="text-[9px] text-[#84877F] font-space tracking-widest uppercase -mt-0.5">
              Affordable Travel Alternatives
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-xs font-space font-bold uppercase tracking-widest text-[#84877F]">
          <Link href="#explore" className="hover:text-[#F5F0E6] transition-colors">
            Explore Dupes
          </Link>
          <Link href="#how-it-works" className="hover:text-[#F5F0E6] transition-colors">
            How It Works
          </Link>
          <Link href="#finder" className="hover:text-[#F5F0E6] transition-colors">
            Find My Dupe
          </Link>
          <Link href="#savings" className="hover:text-[#F5F0E6] transition-colors">
            Trip Savings
          </Link>
          <Link href="#faq" className="hover:text-[#F5F0E6] transition-colors">
            FAQ
          </Link>
        </nav>

        {/* Right Action */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="#finder"
            className="px-5 py-2.5 bg-[#D7F36A] hover:bg-[#F5F0E6] text-[#171914] font-space font-bold text-xs uppercase tracking-widest transition-all flex items-center gap-2 shadow-lg"
          >
            <span>FIND MY DUPE</span>
            <ArrowRight className="w-3.5 h-3.5" />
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
            href="#explore"
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm font-space font-bold uppercase text-[#F5F0E6] py-2 border-b border-[#F5F0E6]/10"
          >
            Explore Dupes
          </Link>
          <Link
            href="#how-it-works"
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm font-space font-bold uppercase text-[#F5F0E6] py-2 border-b border-[#F5F0E6]/10"
          >
            How It Works
          </Link>
          <Link
            href="#finder"
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm font-space font-bold uppercase text-[#F5F0E6] py-2 border-b border-[#F5F0E6]/10"
          >
            Find My Dupe
          </Link>
          <Link
            href="#savings"
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm font-space font-bold uppercase text-[#F5F0E6] py-2 border-b border-[#F5F0E6]/10"
          >
            Trip Savings Calculator
          </Link>
          <Link
            href="#faq"
            onClick={() => setMobileMenuOpen(false)}
            className="text-sm font-space font-bold uppercase text-[#F5F0E6] py-2"
          >
            Frequently Asked Questions
          </Link>
          <a
            href="#finder"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full py-3.5 bg-[#D7F36A] text-[#171914] text-center font-space font-bold text-xs uppercase tracking-widest mt-2"
          >
            FIND MY DESTINATION DUPE
          </a>
        </div>
      )}
    </header>
  );
}
