'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, Phone, Facebook, Instagram, Twitter, Youtube, ArrowLeft } from 'lucide-react';

interface AstroHeaderProps {
  onOpenBooking?: (serviceId?: string) => void;
  activePage?: string;
}

export default function AstroHeader({ onOpenBooking, activePage }: AstroHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* =========================================================================
          TOP NOTIFICATION BAR
          ========================================================================= */}
      <div className="bg-[#100B30] border-b border-white/10 text-xs text-neutral-300 py-2.5 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <a href="mailto:support@yourdomain.tld" className="flex items-center gap-2 hover:text-[#CC9E75] transition-colors">
              <Mail className="w-3.5 h-3.5 text-[#CC9E75]" />
              <span>support@yourdomain.tld</span>
            </a>
            <a href="tel:+622120022012" className="flex items-center gap-2 hover:text-[#CC9E75] transition-colors">
              <Phone className="w-3.5 h-3.5 text-[#CC9E75]" />
              <span>+6221.2002.2012</span>
            </a>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <span className="text-[11px] uppercase tracking-wider text-neutral-400">Follow our social:</span>
              <a href="#" className="w-6 h-6 rounded-full bg-white/5 hover:bg-[#CC9E75] hover:text-[#150F3D] flex items-center justify-center transition-all">
                <Facebook className="w-3 h-3" />
              </a>
              <a href="#" className="w-6 h-6 rounded-full bg-white/5 hover:bg-[#CC9E75] hover:text-[#150F3D] flex items-center justify-center transition-all">
                <Instagram className="w-3 h-3" />
              </a>
              <a href="#" className="w-6 h-6 rounded-full bg-white/5 hover:bg-[#CC9E75] hover:text-[#150F3D] flex items-center justify-center transition-all">
                <Twitter className="w-3 h-3" />
              </a>
              <a href="#" className="w-6 h-6 rounded-full bg-white/5 hover:bg-[#CC9E75] hover:text-[#150F3D] flex items-center justify-center transition-all">
                <Youtube className="w-3 h-3" />
              </a>
            </div>

            {/* Portal Return Pill */}
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 hover:bg-[#CC9E75] hover:text-[#150F3D] text-[11px] font-bold uppercase tracking-wider transition-all"
            >
              <ArrowLeft className="w-3 h-3" />
              <span>MATRA Portal</span>
            </Link>
          </div>
        </div>
      </div>

      {/* =========================================================================
          MAIN NAVIGATION BAR
          ========================================================================= */}
      <header className="sticky top-0 z-50 bg-[#150F3D]/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Matra Astrology Logo */}
          <Link href="/astro" className="flex items-center gap-3 group select-none">
            <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-br from-[#CC9E75]/30 via-[#201A46] to-[#423D62] border border-[#CC9E75]/60 flex items-center justify-center shadow-lg shadow-[#CC9E75]/20 transition-transform duration-300 group-hover:scale-105 group-hover:border-[#CC9E75]">
              <svg
                className="w-6 h-6 text-[#CC9E75] transition-transform duration-500 group-hover:rotate-12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" fill="currentColor" fillOpacity="0.25" />
                <path d="M19 3v4" />
                <path d="M21 5h-4" />
                <circle cx="12" cy="12" r="1.5" fill="currentColor" />
              </svg>
            </div>
            <div className="flex flex-col">
              <div className="flex items-baseline gap-1.5 leading-none">
                <span className="text-2xl sm:text-[26px] font-normal text-white font-['Berkshire_Swash'] tracking-tight">
                  Matra
                </span>
                <span className="text-xl sm:text-[23px] font-normal text-[#CC9E75] font-['Berkshire_Swash']">
                  Astrology
                </span>
              </div>
              <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#EFDAB7]/80 font-['Josefin_Sans'] mt-0.5">
                A Calmer Way of Living
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 text-[15px] font-medium tracking-wide">
            <Link 
              href="/astro" 
              className={`transition-colors ${activePage === 'home' ? 'text-[#CC9E75] font-semibold' : 'text-neutral-200 hover:text-[#CC9E75]'}`}
            >
              Home
            </Link>
            <Link 
              href="/astro#about" 
              className="text-neutral-200 hover:text-[#CC9E75] transition-colors"
            >
              About us
            </Link>
            <Link 
              href="/astro#who-am-i" 
              className="text-neutral-200 hover:text-[#CC9E75] transition-colors"
            >
              About Me
            </Link>
            <Link 
              href="/astro#services" 
              className="text-neutral-200 hover:text-[#CC9E75] transition-colors"
            >
              Services
            </Link>
            <Link 
              href="/astro#membership" 
              className="text-neutral-200 hover:text-[#CC9E75] transition-colors"
            >
              Pricing plan
            </Link>
            <Link 
              href="/astro#contact" 
              className="text-neutral-200 hover:text-[#CC9E75] transition-colors"
            >
              Contact us
            </Link>
          </nav>

          {/* Header Action Button */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => onOpenBooking ? onOpenBooking() : window.location.assign('/astro#services')}
              className="px-6 py-2.5 rounded-full bg-[#CC9E75] text-[#150F3D] font-bold text-xs uppercase tracking-wider hover:bg-[#EFDAB7] transition-all duration-300 shadow-md shadow-[#CC9E75]/20"
            >
              Get Started
            </button>

            {/* Mobile Menu Trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg bg-white/5 text-white"
              aria-label="Toggle navigation menu"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Nav */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#150F3D] border-b border-white/10 px-6 py-6 space-y-3.5 text-sm font-medium">
            <Link href="/" className="block text-amber-400 font-bold">
              ← Return to MATRA Portal
            </Link>
            <Link 
              href="/astro" 
              onClick={() => setMobileMenuOpen(false)}
              className="block text-[#CC9E75]"
            >
              Home
            </Link>
            <Link 
              href="/astro#about" 
              onClick={() => setMobileMenuOpen(false)} 
              className="block hover:text-[#CC9E75]"
            >
              About us
            </Link>
            <Link 
              href="/astro#who-am-i" 
              onClick={() => setMobileMenuOpen(false)} 
              className="block hover:text-[#CC9E75]"
            >
              About Me
            </Link>
            <Link 
              href="/astro#services" 
              onClick={() => setMobileMenuOpen(false)} 
              className="block hover:text-[#CC9E75]"
            >
              Services
            </Link>
            <Link 
              href="/astro#membership" 
              onClick={() => setMobileMenuOpen(false)} 
              className="block hover:text-[#CC9E75]"
            >
              Pricing plan
            </Link>
            <Link 
              href="/astro#contact" 
              onClick={() => setMobileMenuOpen(false)} 
              className="block hover:text-[#CC9E75]"
            >
              Contact us
            </Link>
          </div>
        )}
      </header>
    </>
  );
}
