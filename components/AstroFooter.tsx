'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, Phone, Facebook, Instagram, Twitter, Youtube, ArrowLeft, Send, Check } from 'lucide-react';

export default function AstroFooter() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSubscribed(true);
      setTimeout(() => setNewsletterSubscribed(false), 4000);
      setNewsletterEmail('');
    }
  };

  return (
    <footer className="bg-[#100B30] text-white border-t border-white/10 relative overflow-hidden font-['Josefin_Sans']">
      
      {/* =========================================================================
          NEWSLETTER BANNER
          ========================================================================= */}
      <div className="relative border-b border-white/10 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#CC9E75]/10 border border-[#CC9E75]/30 text-[#CC9E75] text-xs uppercase tracking-widest font-semibold">
            <span>Cosmic Dispatch & Transits</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-white font-['Berkshire_Swash']">
            Newsletter
          </h2>
          <p className="text-neutral-300 text-sm sm:text-base max-w-xl mx-auto font-light leading-relaxed">
            Receive monthly Vedic transit forecasts, auspicious Muhurta timings, and planetary remedies directly in your inbox.
          </p>

          <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-3 pt-2">
            <input
              type="email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="flex-1 px-5 py-3.5 rounded-full bg-white/5 border border-white/20 text-white placeholder-neutral-400 text-sm focus:outline-none focus:border-[#CC9E75] transition-colors"
            />
            <button
              type="submit"
              className="px-8 py-3.5 rounded-full bg-[#CC9E75] hover:bg-[#EFDAB7] text-[#150F3D] font-bold text-xs uppercase tracking-widest transition-all shadow-lg shadow-[#CC9E75]/20 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Subscribe</span>
            </button>
          </form>

          {newsletterSubscribed && (
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs animate-fade-in">
              <Check className="w-4 h-4 text-emerald-400" />
              <span>Blessed! You are subscribed to our monthly Vedic transit bulletins.</span>
            </div>
          )}
        </div>
      </div>

      {/* =========================================================================
          MAIN FOOTER COLUMNS
          ========================================================================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Column 1: Brand & Identity */}
          <div className="space-y-4">
            <Link href="/astro" className="flex items-center gap-3 group select-none">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#CC9E75]/30 via-[#201A46] to-[#423D62] border border-[#CC9E75]/60 flex items-center justify-center shadow-lg shadow-[#CC9E75]/20">
                <svg
                  className="w-5 h-5 text-[#CC9E75]"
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
                  <span className="text-2xl font-normal text-white font-['Berkshire_Swash']">
                    Matra
                  </span>
                  <span className="text-xl font-normal text-[#CC9E75] font-['Berkshire_Swash']">
                    Astrology
                  </span>
                </div>
                <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#EFDAB7]/80 font-['Josefin_Sans'] mt-0.5">
                  A Calmer Way of Living
                </span>
              </div>
            </Link>

            <p className="text-neutral-400 text-xs leading-relaxed font-light">
              Authentic Vedic horoscope, Janam Kundli analysis, Prashna divination, and personalized cosmic consultations for life clarity.
            </p>

            <div className="pt-2">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 hover:bg-[#CC9E75] hover:text-[#150F3D] text-[11px] font-bold uppercase tracking-wider text-neutral-300 transition-all border border-white/10"
              >
                <ArrowLeft className="w-3 h-3" />
                <span>Return to MATRA Portal</span>
              </Link>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3">
            <div className="text-[11px] uppercase tracking-wider text-[#CC9E75] font-semibold">
              Explore Pages
            </div>
            <ul className="space-y-2 text-xs text-neutral-300">
              <li>
                <Link href="/astro/single-horoscope" className="hover:text-[#CC9E75] transition-colors flex items-center gap-1.5">
                  <span className="text-[#CC9E75]">✦</span> Single Horoscope Analysis
                </Link>
              </li>
              <li>
                <Link href="/astro/team" className="hover:text-[#CC9E75] transition-colors flex items-center gap-1.5">
                  <span className="text-[#CC9E75]">✦</span> Astrologer Team & Council
                </Link>
              </li>
              <li>
                <Link href="/astro/testimonials" className="hover:text-[#CC9E75] transition-colors flex items-center gap-1.5">
                  <span className="text-[#CC9E75]">✦</span> Client Testimonials
                </Link>
              </li>
              <li>
                <Link href="/astro/faq" className="hover:text-[#CC9E75] transition-colors flex items-center gap-1.5">
                  <span className="text-[#CC9E75]">✦</span> FAQ & Seeker Benefits
                </Link>
              </li>
              <li>
                <Link href="/astro#zodiac" className="hover:text-[#CC9E75] transition-colors flex items-center gap-1.5">
                  <span className="text-[#CC9E75]">✦</span> 12 Zodiac Insights
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="space-y-4">
            <div>
              <div className="text-[11px] uppercase tracking-wider text-[#CC9E75] font-semibold mb-1">
                Email us
              </div>
              <a href="mailto:support@yourdomain.tld" className="text-white hover:text-[#CC9E75] text-sm transition-colors block">
                support@yourdomain.tld
              </a>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wider text-[#CC9E75] font-semibold mb-1">
                Call us
              </div>
              <a href="tel:+622120022012" className="text-white hover:text-[#CC9E75] text-sm transition-colors block">
                +6221.2002.2012
              </a>
            </div>
            <p className="text-[11px] text-neutral-400 font-light">
              Consultation Desks active Monday – Sunday, 9:00 AM to 10:00 PM IST.
            </p>
          </div>

          {/* Column 4: Social & Follow */}
          <div className="space-y-4">
            <div className="text-[11px] uppercase tracking-wider text-[#CC9E75] font-semibold">
              Follow our social
            </div>
            <div className="flex items-center gap-3">
              <a href="#" className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#CC9E75] hover:text-[#150F3D] flex items-center justify-center transition-all text-white">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#CC9E75] hover:text-[#150F3D] flex items-center justify-center transition-all text-white">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#CC9E75] hover:text-[#150F3D] flex items-center justify-center transition-all text-white">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#CC9E75] hover:text-[#150F3D] flex items-center justify-center transition-all text-white">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
            <div className="pt-2">
              <span className="text-[10px] tracking-wider uppercase text-neutral-400 block mb-1">Certified Lineage</span>
              <span className="text-xs text-[#EFDAB7] font-serif">Parashara & Jaimini Jyotish Samhita</span>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Legal Links */}
        <div className="pt-10 mt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
          <p>© {new Date().getFullYear()} Matra Astrology. All rights reserved. Powered by MATRA Ventures.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-neutral-200 transition-colors">Term of use</a>
            <a href="#" className="hover:text-neutral-200 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-neutral-200 transition-colors">Cookie Policy</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
