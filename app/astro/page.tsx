'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Moon, Sparkles, ArrowRight, ArrowLeft, ShieldCheck, Star, 
  Compass, Award, Users, Zap, Mail, Phone,
  Facebook, Instagram, Twitter, Youtube, Check
} from 'lucide-react';
import AstroBookingModal, { ASTRO_SERVICES } from '@/components/AstroBookingModal';

// 12 Zodiac Signs data with exact image assets from Astrologia Template Kit
const ZODIAC_SIGNS = [
  {
    id: 'aries',
    name: 'Aries',
    dates: 'Mar 21 - Apr 19',
    image: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/Aries.png',
    element: 'Fire',
    ruler: 'Mars (Mangal)',
    luckyColor: 'Crimson Red',
    overview: 'Mars infuses you with bold initiative and pioneering drive this season. Ideal cosmic cycle for kicking off new business ventures and asserting your natural leadership.',
    affirmation: 'I channel divine vitality into focused, grounded achievement.',
  },
  {
    id: 'taurus',
    name: 'Taurus',
    dates: 'Apr 20 - May 20',
    image: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/Taurus.png',
    element: 'Earth',
    ruler: 'Venus (Shukra)',
    luckyColor: 'Lotus White & Soft Pink',
    overview: 'Venus shines beneficially in your career and wealth quadrants. High-yield opportunities for real estate, creative projects, and steady financial consolidation.',
    affirmation: 'I attract abundant prosperity and emotional serenity effortlessly.',
  },
  {
    id: 'gemini',
    name: 'Gemini',
    dates: 'May 21 - Jun 20',
    image: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/Gemini.png',
    element: 'Air',
    ruler: 'Mercury (Budha)',
    luckyColor: 'Emerald Green',
    overview: 'Mercury amplifies your intellectual clarity, commercial negotiation, and communicative charisma. A stellar phase for signing contracts, podcasts, and digital products.',
    affirmation: 'My words illuminate pathways of truth, wisdom, and harmony.',
  },
  {
    id: 'cancer',
    name: 'Cancer',
    dates: 'Jun 21 - Jul 22',
    image: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/Cancer.png',
    element: 'Water',
    ruler: 'Moon (Chandra)',
    luckyColor: 'Pearl Silver',
    overview: 'The Moon deepens your emotional intuition and ancestral grounding. Auspicious period for domestic harmony, property enrichment, and nurturing familial bonds.',
    affirmation: 'My heart is an unshakable sanctuary of intuitive wisdom.',
  },
  {
    id: 'leo',
    name: 'Leo',
    dates: 'Jul 23 - Aug 22',
    image: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/Leo.png',
    element: 'Fire',
    ruler: 'Sun (Surya)',
    luckyColor: 'Royal Gold & Saffron',
    overview: 'The Sun illuminates your royal 10th house of status and public recognition. Executive decisions taken this month bear long-term authority and high creative dividend.',
    affirmation: 'I radiate confident warmth and noble integrity in every room.',
  },
  {
    id: 'virgo',
    name: 'Virgo',
    dates: 'Aug 23 - Sep 22',
    image: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/Virgo.png',
    element: 'Earth',
    ruler: 'Mercury (Budha)',
    luckyColor: 'Deep Olive & Sand',
    overview: 'Analytical precision and daily routine optimization unlock sudden breakthroughs in wellness and finances. Simplify clutter to let strategic clarity emerge.',
    affirmation: 'Order, precision, and conscious service guide my everyday path.',
  },
  {
    id: 'libra',
    name: 'Libra',
    dates: 'Sep 23 - Oct 22',
    image: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/Libra.png',
    element: 'Air',
    ruler: 'Venus (Shukra)',
    luckyColor: 'Powder Blue & Rose',
    overview: 'Equilibrium returns to important personal and corporate partnerships. A favorable planetary alignment for legal clarity, contract finalization, and marital harmony.',
    affirmation: 'I stand centered in divine poise, cultivating beauty and justice.',
  },
  {
    id: 'scorpio',
    name: 'Scorpio',
    dates: 'Oct 23 - Nov 21',
    image: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/Scorpio.png',
    element: 'Water',
    ruler: 'Mars & Ketu',
    luckyColor: 'Deep Maroon & Black',
    overview: 'Profound transformative instincts awaken. Karmic knots dissolve through candid self-inquiry and spiritual release. Unlocks unexpected hidden revenue streams.',
    affirmation: 'I fearlessly evolve through every transition with renewed strength.',
  },
  {
    id: 'sagittarius',
    name: 'Sagittarius',
    dates: 'Nov 22 - Dec 21',
    image: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/Sagittarius.png',
    element: 'Fire',
    ruler: 'Jupiter (Guru)',
    luckyColor: 'Bright Yellow & Ochre',
    overview: 'Jupiter expands your horizon of higher learning, international ventures, and spiritual philosophical exploration. Take calculated, optimistic leaps forward.',
    affirmation: 'The universe is boundless, and my faith creates miracles.',
  },
  {
    id: 'capricorn',
    name: 'Capricorn',
    dates: 'Dec 22 - Jan 19',
    image: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/Capricornus.png',
    element: 'Earth',
    ruler: 'Saturn (Shani)',
    luckyColor: 'Charcoal & Midnight Indigo',
    overview: 'Saturn rewards diligent, disciplined compounding. Your long-term architectural career plans reach concrete milestones. Trust patient structural momentum.',
    affirmation: 'Through patience and discipline, I build lasting monuments of value.',
  },
  {
    id: 'aquarius',
    name: 'Aquarius',
    dates: 'Jan 20 - Feb 18',
    image: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/Aquarius.png',
    element: 'Air',
    ruler: 'Saturn & Rahu',
    luckyColor: 'Electric Cyan & Platinum',
    overview: 'Avant-garde creative solutions, tech innovations, and collaborative community networks thrive under current transits. Share your vision boldly with your tribe.',
    affirmation: 'I channel breakthrough visions that uplift humanity.',
  },
  {
    id: 'pisces',
    name: 'Pisces',
    dates: 'Feb 19 - Mar 20',
    image: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/Pisces.png',
    element: 'Water',
    ruler: 'Jupiter (Guru)',
    luckyColor: 'Sea Green & Haldi Gold',
    overview: 'Subtle mystical receptivity is at its peak. Auspicious time for meditation, artistic creativity, pilgrimages, and philanthropic contributions. Follow your deepest inner compass.',
    affirmation: 'I surrender to divine wisdom, trusting the infinite cosmic intelligence.',
  },
];

export default function MatraAstroPage() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState<string>('kundli-deepdive');
  const [activeZodiacIndex, setActiveZodiacIndex] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Form State for Join Membership / Birth Chart Form
  const [formName, setFormName] = useState('');
  const [formGender, setFormGender] = useState<'Male' | 'Female'>('Male');
  const [formDob, setFormDob] = useState('');
  const [formTob, setFormTob] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  useEffect(() => {
    document.body.classList.add('astro-page');
    return () => {
      document.body.classList.remove('astro-page');
    };
  }, []);

  const handleOpenBooking = (serviceId?: string) => {
    if (serviceId) setSelectedServiceId(serviceId);
    setIsBookingOpen(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsBookingOpen(true);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSubscribed(true);
      setTimeout(() => setNewsletterSubscribed(false), 4000);
      setNewsletterEmail('');
    }
  };

  return (
    <div className="astro-theme bg-[#150F3D] text-white min-h-screen selection:bg-[#CC9E75] selection:text-[#150F3D] relative overflow-x-hidden font-['Josefin_Sans']">

      {/* =========================================================================
          1. TOP BAR & MAIN HEADER NAVIGATION
          ========================================================================= */}
      {/* Top Notification Bar */}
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

      {/* Main Navigation Bar */}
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
            <Link href="/astro" className="text-[#CC9E75] font-semibold transition-colors">
              Home
            </Link>
            <a href="#about" className="hover:text-[#CC9E75] transition-colors">
              About us
            </a>
            <a href="#who-am-i" className="hover:text-[#CC9E75] transition-colors">
              About Me
            </a>
            <a href="#services" className="hover:text-[#CC9E75] transition-colors">
              Services
            </a>
            <a href="#membership" className="hover:text-[#CC9E75] transition-colors">
              Pricing plan
            </a>
            <a href="#contact" className="hover:text-[#CC9E75] transition-colors">
              Contact us
            </a>
          </nav>

          {/* Header Action Button */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleOpenBooking()}
              className="px-6 py-2.5 rounded-full bg-[#CC9E75] text-[#150F3D] font-bold text-xs uppercase tracking-wider hover:bg-[#EFDAB7] transition-all duration-300 shadow-md shadow-[#CC9E75]/20"
            >
              Get Started
            </button>

            {/* Mobile Menu Trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg bg-white/5 text-white"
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
          <div className="lg:hidden bg-[#150F3D] border-b border-white/10 px-6 py-6 space-y-4 text-sm font-medium">
            <Link href="/" className="block text-amber-400 font-bold">
              ← Return to MATRA Portal
            </Link>
            <Link href="/astro" className="block text-[#CC9E75]">Home</Link>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#CC9E75]">About us</a>
            <a href="#who-am-i" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#CC9E75]">About Me</a>
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#CC9E75]">Services</a>
            <a href="#zodiac" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#CC9E75]">12 Zodiac Signs</a>
            <a href="#membership" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#CC9E75]">Pricing & Membership</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#CC9E75]">Contact us</a>
          </div>
        )}
      </header>

      {/* =========================================================================
          2. HERO SECTION
          ========================================================================= */}
      <section className="relative min-h-[85vh] flex items-center justify-center text-center px-4 sm:px-6 lg:px-8 py-20 overflow-hidden">
        {/* Background Galaxy Image with Dark Purple Gradient */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/milky-way-at-night-natural-universe-space-landscape-galaxy-that-contains-our-solar-system.jpg')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#150F3D]/80 via-[#150F3D]/90 to-[#150F3D]" />

        {/* Rotating Celestial Astrolabe Background Watermark */}
        <div 
          className="absolute w-[600px] h-[600px] sm:w-[800px] sm:h-[800px] opacity-15 pointer-events-none animate-spin-slow bg-contain bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/img_1.png')`,
          }}
        />

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <div className="inline-block text-[#CC9E75] font-semibold text-xs sm:text-sm tracking-[0.25em] uppercase font-['Inter']">
            YOUR PATH IS ILLUMINATED BY A ROAD-MAP OF STARS.
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-normal leading-[1.08] text-white font-['Berkshire_Swash'] drop-shadow-lg">
            Your path is illuminated by a road-map of stars.
          </h1>

          <p className="text-neutral-300 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Risus venenatis nostra cubilia duis erat ut etiam accumsan laoreet massa faucibus. Online astrology consultations and personalised guidance, with service selection and online payment facilities.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => handleOpenBooking()}
              className="px-8 py-3.5 rounded-full bg-[#CC9E75] hover:bg-[#EFDAB7] text-[#150F3D] font-bold text-xs uppercase tracking-widest transition-all duration-300 shadow-xl shadow-[#CC9E75]/20 hover:scale-105"
            >
              Get Started
            </button>
            <a
              href="#services"
              className="px-8 py-3.5 rounded-full border border-[#CC9E75] text-white hover:bg-[#CC9E75]/15 font-bold text-xs uppercase tracking-widest transition-all duration-300"
            >
              Discover more
            </a>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. THREE FLOATING SERVICE FEATURE CARDS
          ========================================================================= */}
      <section id="services" className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          
          {/* Card 1: Horoscope */}
          <div className="bg-[#201A46]/95 border border-white/10 hover:border-[#CC9E75]/60 rounded-2xl p-8 sm:p-10 text-center space-y-5 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#CC9E75]/10 group">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#423D62] text-[#CC9E75] flex items-center justify-center transition-transform group-hover:scale-110">
              <Compass className="w-8 h-8" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-normal text-white font-['Berkshire_Swash']">
              Horoscope
            </h3>
            <p className="text-neutral-300 text-sm leading-relaxed font-light">
              Risus venenatis nostra cubilia duis erat ut etiam accumsan laoreet massa faucibus.
            </p>
            <button 
              onClick={() => handleOpenBooking('kundli-deepdive')}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#CC9E75] group-hover:text-[#EFDAB7] transition-colors"
            >
              <span>Learn more</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* Card 2: Tarot */}
          <div className="bg-[#201A46]/95 border border-white/10 hover:border-[#CC9E75]/60 rounded-2xl p-8 sm:p-10 text-center space-y-5 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#CC9E75]/10 group">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#423D62] text-[#CC9E75] flex items-center justify-center transition-transform group-hover:scale-110">
              <Sparkles className="w-8 h-8" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-normal text-white font-['Berkshire_Swash']">
              Tarot
            </h3>
            <p className="text-neutral-300 text-sm leading-relaxed font-light">
              Risus venenatis nostra cubilia duis erat ut etiam accumsan laoreet massa faucibus.
            </p>
            <button 
              onClick={() => handleOpenBooking('career-wealth')}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#CC9E75] group-hover:text-[#EFDAB7] transition-colors"
            >
              <span>Learn more</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* Card 3: Psychic */}
          <div className="bg-[#201A46]/95 border border-white/10 hover:border-[#CC9E75]/60 rounded-2xl p-8 sm:p-10 text-center space-y-5 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#CC9E75]/10 group">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#423D62] text-[#CC9E75] flex items-center justify-center transition-transform group-hover:scale-110">
              <Moon className="w-8 h-8" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-normal text-white font-['Berkshire_Swash']">
              Psychic
            </h3>
            <p className="text-neutral-300 text-sm leading-relaxed font-light">
              Risus venenatis nostra cubilia duis erat ut etiam accumsan laoreet massa faucibus.
            </p>
            <button 
              onClick={() => handleOpenBooking('gemstone-mantra')}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#CC9E75] group-hover:text-[#EFDAB7] transition-colors"
            >
              <span>Learn more</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

        </div>
      </section>

      {/* =========================================================================
          4. WHO AM I / ABOUT GEORGIA JONES SECTION
          ========================================================================= */}
      <section id="who-am-i" className="relative py-24 bg-[#150F3D] overflow-hidden">
        {/* Background Celestial Watermark */}
        <div 
          className="absolute inset-0 opacity-10 bg-center bg-no-repeat pointer-events-none"
          style={{
            backgroundImage: `url('https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/img_2.png')`,
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: Astrologer Portrait with Golden Arch Frame */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-md aspect-[4/5] rounded-[2.5rem] overflow-hidden border-2 border-[#CC9E75]/40 shadow-2xl shadow-[#CC9E75]/15">
                <Image
                  src="https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/img_5.png"
                  alt="Georgia Jones - Astrologer"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 450px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#150F3D]/80 via-transparent to-transparent" />
              </div>
            </div>

            {/* Right Column: Bio & Highlights */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-[#CC9E75] font-semibold text-xs uppercase tracking-[0.2em] font-['Inter']">
                WHO AM I
              </span>

              <h2 className="text-3xl sm:text-5xl font-normal text-white font-['Berkshire_Swash'] leading-tight">
                Hello, I&apos;m Georgia Jones
              </h2>

              <p className="text-neutral-300 text-sm sm:text-base leading-relaxed font-light">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo. Risus venenatis nostra cubilia duis erat ut etiam accumsan laoreet massa faucibus.
              </p>

              {/* Social Media Links */}
              <div className="flex items-center gap-3 pt-1">
                <a href="#" className="w-9 h-9 rounded-full bg-[#201A46] hover:bg-[#CC9E75] hover:text-[#150F3D] flex items-center justify-center transition-all">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href="#" className="w-9 h-9 rounded-full bg-[#201A46] hover:bg-[#CC9E75] hover:text-[#150F3D] flex items-center justify-center transition-all">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="#" className="w-9 h-9 rounded-full bg-[#201A46] hover:bg-[#CC9E75] hover:text-[#150F3D] flex items-center justify-center transition-all">
                  <Twitter className="w-4 h-4" />
                </a>
                <a href="#" className="w-9 h-9 rounded-full bg-[#201A46] hover:bg-[#CC9E75] hover:text-[#150F3D] flex items-center justify-center transition-all">
                  <Youtube className="w-4 h-4" />
                </a>
              </div>

              {/* Three Sub-Pillars */}
              <div className="space-y-4 pt-4 border-t border-white/10">
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-[#CC9E75]/20 text-[#CC9E75] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base">Horoscope</h4>
                    <p className="text-neutral-400 text-xs sm:text-sm font-light">Risus venenatis nostra cubilia duis erat ut etiam accumsan laoreet massa faucibus.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-[#CC9E75]/20 text-[#CC9E75] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base">Tarot</h4>
                    <p className="text-neutral-400 text-xs sm:text-sm font-light">Risus venenatis nostra cubilia duis erat ut etiam accumsan laoreet massa faucibus.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-[#CC9E75]/20 text-[#CC9E75] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base">Psychic</h4>
                    <p className="text-neutral-400 text-xs sm:text-sm font-light">Risus venenatis nostra cubilia duis erat ut etiam accumsan laoreet massa faucibus.</p>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          5. CHOOSE YOUR ZODIAC SIGN (12 ZODIAC SIGNS GRID)
          ========================================================================= */}
      <section id="zodiac" className="relative py-28 overflow-hidden">
        {/* Background Clock Image with Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/golden-zodiac-astrological-clock-sunlight-and-shadow.jpg')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#150F3D]/90 via-[#150F3D]/95 to-[#150F3D]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-[#CC9E75] font-semibold text-xs uppercase tracking-[0.2em] font-['Inter']">
              CHOOSE YOUR ZODIAC SIGN
            </span>
            <h2 className="text-3xl sm:text-5xl font-normal text-white font-['Berkshire_Swash'] leading-tight">
              The starry vault of heaven is in truth the open book of cosmic projection
            </h2>
            <p className="text-neutral-300 text-sm sm:text-base font-light">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
            </p>
          </div>

          {/* 12 Zodiac Cards Grid (Exact replica layout: 6 per row on large, 3-4 on tablet, 2 on mobile) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-6">
            {ZODIAC_SIGNS.map((sign, idx) => (
              <div
                key={sign.id}
                onClick={() => setActiveZodiacIndex(idx)}
                className="cursor-pointer bg-[#201A46]/80 hover:bg-[#423D62] border border-white/10 hover:border-[#CC9E75] rounded-2xl p-6 text-center space-y-4 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-[#CC9E75]/15 group"
              >
                {/* Zodiac PNG Illustration */}
                <div className="relative w-16 h-16 sm:w-20 sm:h-20 mx-auto transition-transform group-hover:scale-110">
                  <Image
                    src={sign.image}
                    alt={sign.name}
                    fill
                    className="object-contain"
                    sizes="80px"
                  />
                </div>

                {/* Title & Dates */}
                <div>
                  <h3 className="text-xl font-normal text-white font-['Berkshire_Swash'] group-hover:text-[#CC9E75] transition-colors">
                    {sign.name}
                  </h3>
                  <p className="text-[11px] uppercase tracking-wider text-neutral-400 mt-1 font-medium">
                    {sign.dates}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* =========================================================================
          6. FEATURE QUOTE 1 (DIVINATION DICE)
          ========================================================================= */}
      <section className="relative py-24 bg-[#150F3D] overflow-hidden">
        {/* Celestial Background Watermark */}
        <div 
          className="absolute inset-0 opacity-10 bg-center bg-no-repeat pointer-events-none"
          style={{
            backgroundImage: `url('https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/img_1.png')`,
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left: Divination Photo */}
            <div className="lg:col-span-6">
              <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                <Image
                  src="https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/zodiac-horoscope-with-divination-dice.jpg"
                  alt="Zodiac Horoscope with Divination Dice"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 600px"
                />
              </div>
            </div>

            {/* Right: Text & Quote */}
            <div className="lg:col-span-6 space-y-6">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-white font-['Berkshire_Swash'] leading-tight">
                Astrology is just a finger pointing at reality.
              </h2>
              <p className="text-neutral-300 text-sm sm:text-base leading-relaxed font-light">
                Mus vehicula dictumst mi sed libero himenaeos pede. Leo nibh tempus nunc elementum integer lacus ultrices. Himenaeos fermentum purus euismod placerat quisque luctus metus ornare nam rutrum potenti.
              </p>
              <p className="text-neutral-300 text-sm sm:text-base leading-relaxed font-light">
                Mus vehicula dictumst mi sed libero himenaeos pede. Leo nibh tempus nunc elementum integer lacus ultrices. Himenaeos fermentum purus euismod placerat quisque luctus metus ornare nam rutrum potenti.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => handleOpenBooking()}
                  className="px-8 py-3 rounded-full bg-[#CC9E75] hover:bg-[#EFDAB7] text-[#150F3D] font-bold text-xs uppercase tracking-widest transition-all duration-300 shadow-md"
                >
                  Discover more
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          7. FULL-WIDTH PARALLAX QUOTE 2 (TAROT TABLE)
          ========================================================================= */}
      <section className="relative py-32 bg-fixed bg-cover bg-center text-center px-4 overflow-hidden"
        style={{
          backgroundImage: `url('https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/close-up-of-a-fortune-teller-displaying-some-tarot-cards-on-a-wooden-table.jpg')`,
        }}
      >
        <div className="absolute inset-0 bg-[#150F3D]/90" />

        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-normal text-white font-['Berkshire_Swash'] leading-tight">
            Astrology is a Language. If you understand this language, The Sky Speaks to You.
          </h2>
          <p className="text-neutral-300 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
          </p>
          <div className="pt-4">
            <button
              onClick={() => handleOpenBooking()}
              className="px-8 py-3.5 rounded-full bg-[#CC9E75] hover:bg-[#EFDAB7] text-[#150F3D] font-bold text-xs uppercase tracking-widest transition-all duration-300 shadow-xl"
            >
              Discover more
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          8. FOUR STAT COUNTERS (DASHED BORDER BOX)
          ========================================================================= */}
      <section className="relative py-20 bg-[#150F3D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border border-dashed border-white/20 rounded-3xl p-8 sm:p-12">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-y lg:divide-y-0 lg:divide-x divide-white/10">
              
              <div className="space-y-2 pt-4 lg:pt-0">
                <div className="text-4xl sm:text-6xl font-normal text-white font-['Berkshire_Swash']">
                  1M<span className="text-[#CC9E75]">+</span>
                </div>
                <div className="text-xs sm:text-sm uppercase tracking-wider text-neutral-300 font-semibold font-['Inter']">
                  Trusted by Million Clients
                </div>
              </div>

              <div className="space-y-2 pt-4 lg:pt-0">
                <div className="text-4xl sm:text-6xl font-normal text-white font-['Berkshire_Swash']">
                  12
                </div>
                <div className="text-xs sm:text-sm uppercase tracking-wider text-neutral-300 font-semibold font-['Inter']">
                  Types of Horoscopes
                </div>
              </div>

              <div className="space-y-2 pt-4 lg:pt-0">
                <div className="text-4xl sm:text-6xl font-normal text-white font-['Berkshire_Swash']">
                  50<span className="text-[#CC9E75]">+</span>
                </div>
                <div className="text-xs sm:text-sm uppercase tracking-wider text-neutral-300 font-semibold font-['Inter']">
                  Qualified Astrologers
                </div>
              </div>

              <div className="space-y-2 pt-4 lg:pt-0">
                <div className="text-4xl sm:text-6xl font-normal text-white font-['Berkshire_Swash']">
                  25<span className="text-[#CC9E75]">+</span>
                </div>
                <div className="text-xs sm:text-sm uppercase tracking-wider text-neutral-300 font-semibold font-['Inter']">
                  Years of Experience
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          9. WHY CHOOSE ASTROLOGIA (2x2 FEATURES GRID)
          ========================================================================= */}
      <section id="why-choose" className="relative py-24 bg-[#150F3D]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-[#CC9E75] font-semibold text-xs uppercase tracking-[0.2em] font-['Inter']">
              WHY CHOOSE MATRA ASTROLOGY
            </span>
            <h2 className="text-3xl sm:text-5xl font-normal text-white font-['Berkshire_Swash'] leading-tight">
              Let us help guide you on your path to self-empowerment.
            </h2>
            <p className="text-neutral-300 text-sm sm:text-base font-light">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
            </p>
          </div>

          {/* 4 Feature Boxes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            
            {/* Box 1 */}
            <div className="bg-[#201A46]/60 border border-white/10 rounded-2xl p-8 flex items-start gap-5 hover:border-[#CC9E75]/50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-[#423D62] text-[#CC9E75] flex items-center justify-center flex-shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-white uppercase tracking-wider text-sm font-['Inter']">
                  80% Accurate Reading
                </h3>
                <p className="text-neutral-300 text-sm font-light leading-relaxed">
                  Posuere maecenas sociosqu laoreet aliquam nostra morbi bibendum porta eu dui iaculis.
                </p>
              </div>
            </div>

            {/* Box 2 */}
            <div className="bg-[#201A46]/60 border border-white/10 rounded-2xl p-8 flex items-start gap-5 hover:border-[#CC9E75]/50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-[#423D62] text-[#CC9E75] flex items-center justify-center flex-shrink-0">
                <Users className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-white uppercase tracking-wider text-sm font-['Inter']">
                  Personalized Reading
                </h3>
                <p className="text-neutral-300 text-sm font-light leading-relaxed">
                  Posuere maecenas sociosqu laoreet aliquam nostra morbi bibendum porta eu dui iaculis.
                </p>
              </div>
            </div>

            {/* Box 3 */}
            <div className="bg-[#201A46]/60 border border-white/10 rounded-2xl p-8 flex items-start gap-5 hover:border-[#CC9E75]/50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-[#423D62] text-[#CC9E75] flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-white uppercase tracking-wider text-sm font-['Inter']">
                  Safe Confidential Data
                </h3>
                <p className="text-neutral-300 text-sm font-light leading-relaxed">
                  Posuere maecenas sociosqu laoreet aliquam nostra morbi bibendum porta eu dui iaculis.
                </p>
              </div>
            </div>

            {/* Box 4 */}
            <div className="bg-[#201A46]/60 border border-white/10 rounded-2xl p-8 flex items-start gap-5 hover:border-[#CC9E75]/50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-[#423D62] text-[#CC9E75] flex items-center justify-center flex-shrink-0">
                <Zap className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-white uppercase tracking-wider text-sm font-['Inter']">
                  24/7 Premium Support
                </h3>
                <p className="text-neutral-300 text-sm font-light leading-relaxed">
                  Posuere maecenas sociosqu laoreet aliquam nostra morbi bibendum porta eu dui iaculis.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          10. JOIN MEMBERSHIP & BIRTH CHART REGISTRATION FORM
          ========================================================================= */}
      <section id="membership" className="relative py-28 overflow-hidden">
        {/* Background Astronomical Clock */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/astronomical-clock-in-prague-czech-republic-close-up-photo-e1668035871830.jpg')`,
          }}
        />
        <div className="absolute inset-0 bg-[#150F3D]/95" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: Form */}
            <div className="lg:col-span-6 bg-[#201A46]/95 border border-white/15 rounded-3xl p-8 sm:p-10 shadow-2xl">
              <div className="space-y-2 mb-6">
                <h3 className="text-2xl sm:text-3xl font-normal text-white font-['Berkshire_Swash']">
                  Join Membership
                </h3>
                <p className="text-neutral-300 text-xs sm:text-sm font-light">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
                </p>
              </div>

              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1 font-semibold">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="Your Full Name"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#150F3D] border border-white/15 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-[#CC9E75]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-2 font-semibold">
                    Gender
                  </label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 text-sm text-neutral-300 cursor-pointer">
                      <input
                        type="radio"
                        name="gender"
                        checked={formGender === 'Male'}
                        onChange={() => setFormGender('Male')}
                        className="accent-[#CC9E75]"
                      />
                      <span>Male</span>
                    </label>
                    <label className="flex items-center gap-2 text-sm text-neutral-300 cursor-pointer">
                      <input
                        type="radio"
                        name="gender"
                        checked={formGender === 'Female'}
                        onChange={() => setFormGender('Female')}
                        className="accent-[#CC9E75]"
                      />
                      <span>Female</span>
                    </label>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1 font-semibold">
                      Date of Birth
                    </label>
                    <input
                      type="date"
                      required
                      value={formDob}
                      onChange={(e) => setFormDob(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#150F3D] border border-white/15 text-white text-sm focus:outline-none focus:border-[#CC9E75]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1 font-semibold">
                      Time of Birth
                    </label>
                    <input
                      type="time"
                      required
                      value={formTob}
                      onChange={(e) => setFormTob(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#150F3D] border border-white/15 text-white text-sm focus:outline-none focus:border-[#CC9E75]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1 font-semibold">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    placeholder="your.email@example.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#150F3D] border border-white/15 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-[#CC9E75]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-neutral-400 mb-1 font-semibold">
                    Message
                  </label>
                  <textarea
                    rows={3}
                    value={formMessage}
                    onChange={(e) => setFormMessage(e.target.value)}
                    placeholder="Specific questions regarding career, relationship, or life guidance..."
                    className="w-full px-4 py-2.5 rounded-xl bg-[#150F3D] border border-white/15 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-[#CC9E75] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#CC9E75] hover:bg-[#EFDAB7] text-[#150F3D] font-bold text-xs uppercase tracking-widest transition-all duration-300 shadow-xl"
                >
                  Register Now
                </button>
              </form>
            </div>

            {/* Right Column: Benefits Checklist */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-[#CC9E75] font-semibold text-xs uppercase tracking-[0.2em] font-['Inter']">
                MEMBERSHIP BENEFITS
              </span>

              <h2 className="text-3xl sm:text-5xl font-normal text-white font-['Berkshire_Swash'] leading-tight">
                Astrology+ Subscription Includes:
              </h2>

              <p className="text-neutral-300 text-sm sm:text-base leading-relaxed font-light">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
              </p>

              <div className="space-y-6 pt-2">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#CC9E75]/20 text-[#CC9E75] flex items-center justify-center flex-shrink-0 mt-1">
                    <Star className="w-4 h-4 fill-[#CC9E75]" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white font-['Inter']">Detailed Birth Chart</h4>
                    <p className="text-neutral-400 text-sm font-light mt-1">
                      Dictumst massa mauris vel primis et aenean euismod congue nisi elementum rutrum.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#CC9E75]/20 text-[#CC9E75] flex items-center justify-center flex-shrink-0 mt-1">
                    <Star className="w-4 h-4 fill-[#CC9E75]" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white font-['Inter']">Personalized Daily Horoscopes</h4>
                    <p className="text-neutral-400 text-sm font-light mt-1">
                      Dictumst massa mauris vel primis et aenean euismod congue nisi elementum rutrum.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#CC9E75]/20 text-[#CC9E75] flex items-center justify-center flex-shrink-0 mt-1">
                    <Star className="w-4 h-4 fill-[#CC9E75]" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white font-['Inter']">Full-Moon Reading</h4>
                    <p className="text-neutral-400 text-sm font-light mt-1">
                      Dictumst massa mauris vel primis et aenean euismod congue nisi elementum rutrum.
                    </p>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* =========================================================================
          11. TESTIMONIAL ("WHAT THEY SAY ABOUT US")
          ========================================================================= */}
      <section id="testimonials" className="relative py-28 bg-[#150F3D] overflow-hidden">
        {/* Background Watermark */}
        <div 
          className="absolute inset-0 opacity-10 bg-center bg-no-repeat pointer-events-none"
          style={{
            backgroundImage: `url('https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/img_2.png')`,
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-[#CC9E75] font-semibold text-xs uppercase tracking-[0.2em] font-['Inter']">
              TESTIMONIAL
            </span>
            <h2 className="text-3xl sm:text-5xl font-normal text-white font-['Berkshire_Swash'] leading-tight">
              What they say about us
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Review 1 */}
            <div className="bg-[#201A46]/70 border border-white/10 rounded-3xl p-8 space-y-6 flex flex-col justify-between">
              <div className="flex gap-1 text-[#CC9E75]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-neutral-300 text-sm leading-relaxed font-light italic">
                &ldquo;Turpis porttitor mi justo non proin eros. Habitant augue consequat ac hac viverra primis aliquam taciti vehicula feugiat tincidunt. Sodales porttitor vestibulum nisi sapien mus luctus.&rdquo;
              </p>
              <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#CC9E75]">
                  <Image
                    src="https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/img__0007_Layer-1.jpg"
                    alt="Eleanor Vance"
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white font-['Inter']">Eleanor Vance</h4>
                  <p className="text-xs text-[#CC9E75]">Entrepreneur & Seeker</p>
                </div>
              </div>
            </div>

            {/* Review 2 */}
            <div className="bg-[#201A46]/70 border border-white/10 rounded-3xl p-8 space-y-6 flex flex-col justify-between">
              <div className="flex gap-1 text-[#CC9E75]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-neutral-300 text-sm leading-relaxed font-light italic">
                &ldquo;Turpis porttitor mi justo non proin eros. Habitant augue consequat ac hac viverra primis aliquam taciti vehicula feugiat tincidunt. Sodales porttitor vestibulum nisi sapien mus luctus.&rdquo;
              </p>
              <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#CC9E75]">
                  <Image
                    src="https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/img__0003_Layer-5.jpg"
                    alt="Marcus Thorne"
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white font-['Inter']">Marcus Thorne</h4>
                  <p className="text-xs text-[#CC9E75]">Creative Director</p>
                </div>
              </div>
            </div>

            {/* Review 3 */}
            <div className="bg-[#201A46]/70 border border-white/10 rounded-3xl p-8 space-y-6 flex flex-col justify-between">
              <div className="flex gap-1 text-[#CC9E75]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-neutral-300 text-sm leading-relaxed font-light italic">
                &ldquo;Turpis porttitor mi justo non proin eros. Habitant augue consequat ac hac viverra primis aliquam taciti vehicula feugiat tincidunt. Sodales porttitor vestibulum nisi sapien mus luctus.&rdquo;
              </p>
              <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#CC9E75]">
                  <Image
                    src="https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/img__0005_Layer-3.jpg"
                    alt="Sophia Lin"
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white font-['Inter']">Sophia Lin</h4>
                  <p className="text-xs text-[#CC9E75]">Architect & Yogi</p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          12. NEWSLETTER BANNER
          ========================================================================= */}
      <section className="relative py-20 bg-[#100B30] border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-3xl sm:text-5xl font-normal text-white font-['Berkshire_Swash']">
            Newsletter
          </h2>
          <p className="text-neutral-300 text-sm sm:text-base font-light max-w-xl mx-auto">
            Signup our newsletter to get update information, news, insight or promotions.
          </p>

          <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              required
              placeholder="Your email address"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              className="flex-1 px-5 py-3 rounded-full bg-[#150F3D] border border-white/20 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-[#CC9E75]"
            />
            <button
              type="submit"
              className="px-8 py-3 rounded-full bg-[#CC9E75] hover:bg-[#EFDAB7] text-[#150F3D] font-bold text-xs uppercase tracking-widest transition-all shadow-md flex-shrink-0"
            >
              Sign Up
            </button>
          </form>

          {newsletterSubscribed && (
            <p className="text-emerald-400 text-xs font-semibold animate-fade-in">
              ✓ Thank you! You have successfully subscribed to Matra Astrology updates.
            </p>
          )}
        </div>
      </section>

      {/* =========================================================================
          13. FOOTER
          ========================================================================= */}
      <footer id="contact" className="bg-[#0C0824] border-t border-white/10 pt-16 pb-10 text-neutral-400 text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
            
            {/* Column 1: Logo & Brand */}
            <div className="space-y-4">
              <Link href="/astro" className="flex items-center gap-3 group select-none">
                <div className="relative w-10 h-10 rounded-2xl bg-gradient-to-br from-[#CC9E75]/30 via-[#201A46] to-[#423D62] border border-[#CC9E75]/60 flex items-center justify-center shadow-lg shadow-[#CC9E75]/20 transition-transform duration-300 group-hover:scale-105">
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
                    <span className="text-2xl font-normal text-white font-['Berkshire_Swash'] tracking-tight">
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
              <p className="text-xs text-neutral-400 leading-relaxed max-w-xs font-light">
                Matra Astrology – Online astrology consultations and personalised guidance, with service selection and online payment facilities.
              </p>
              <div>
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 hover:bg-[#CC9E75] hover:text-[#150F3D] text-[11px] font-bold uppercase tracking-wider text-neutral-300 transition-all border border-white/10"
                >
                  <ArrowLeft className="w-3 h-3" />
                  <span>Return to MATRA Portal</span>
                </Link>
              </div>
            </div>

            {/* Column 2: Explore Pages */}
            <div className="space-y-3">
              <div className="text-[11px] uppercase tracking-wider text-[#CC9E75] font-semibold">
                Explore Pages
              </div>
              <ul className="space-y-2 text-xs text-neutral-300">
                <li>
                  <Link href="/astro/single-horoscope" className="hover:text-[#CC9E75] transition-colors flex items-center gap-1.5">
                    <span className="text-[#CC9E75]">✦</span> Single Horoscope
                  </Link>
                </li>
                <li>
                  <Link href="/astro/team" className="hover:text-[#CC9E75] transition-colors flex items-center gap-1.5">
                    <span className="text-[#CC9E75]">✦</span> Astrologer Team
                  </Link>
                </li>
                <li>
                  <Link href="/astro/testimonials" className="hover:text-[#CC9E75] transition-colors flex items-center gap-1.5">
                    <span className="text-[#CC9E75]">✦</span> Testimonials
                  </Link>
                </li>
                <li>
                  <Link href="/astro/faq" className="hover:text-[#CC9E75] transition-colors flex items-center gap-1.5">
                    <span className="text-[#CC9E75]">✦</span> FAQ &amp; Benefits
                  </Link>
                </li>
                <li>
                  <a href="#zodiac" className="hover:text-[#CC9E75] transition-colors flex items-center gap-1.5">
                    <span className="text-[#CC9E75]">✦</span> 12 Zodiac Insights
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 2: Contact Info */}
            <div className="space-y-4">
              <div>
                <div className="text-[11px] uppercase tracking-wider text-[#CC9E75] font-semibold">Email us</div>
                <a href="mailto:support@yourdomain.tld" className="text-white hover:text-[#CC9E75] text-base transition-colors">
                  support@yourdomain.tld
                </a>
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-wider text-[#CC9E75] font-semibold">Call us</div>
                <a href="tel:+622120022012" className="text-white hover:text-[#CC9E75] text-base transition-colors">
                  +6221.2002.2012
                </a>
              </div>
            </div>

            {/* Column 3: Social & Hours */}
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
              <p className="text-xs text-neutral-400 font-light pt-2">
                Consultation Desks active Monday – Sunday, 9:00 AM to 10:00 PM IST.
              </p>
            </div>

          </div>

          {/* Bottom Copyright & Legal Links */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
            <p>© {new Date().getFullYear()} Matra Astrology. All rights reserved. Powered by MATRA Ventures.</p>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-neutral-300 transition-colors">Term of use</a>
              <a href="#" className="hover:text-neutral-300 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-neutral-300 transition-colors">Cookie Policy</a>
            </div>
          </div>

        </div>
      </footer>

      {/* =========================================================================
          14. INTERACTIVE ZODIAC DETAILS MODAL
          ========================================================================= */}
      {activeZodiacIndex !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-lg bg-[#201A46] border border-[#CC9E75] rounded-3xl p-6 sm:p-8 text-center space-y-5 shadow-2xl">
            <button
              onClick={() => setActiveZodiacIndex(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              ✕
            </button>

            <div className="relative w-24 h-24 mx-auto">
              <Image
                src={ZODIAC_SIGNS[activeZodiacIndex].image}
                alt={ZODIAC_SIGNS[activeZodiacIndex].name}
                fill
                className="object-contain"
                sizes="96px"
              />
            </div>

            <div>
              <h3 className="text-3xl font-normal text-white font-['Berkshire_Swash']">
                {ZODIAC_SIGNS[activeZodiacIndex].name}
              </h3>
              <p className="text-xs uppercase tracking-widest text-[#CC9E75] font-semibold mt-1">
                {ZODIAC_SIGNS[activeZodiacIndex].dates} • Ruling Planet: {ZODIAC_SIGNS[activeZodiacIndex].ruler}
              </p>
            </div>

            <p className="text-neutral-300 text-sm leading-relaxed font-light">
              {ZODIAC_SIGNS[activeZodiacIndex].overview}
            </p>

            <div className="bg-[#150F3D] rounded-2xl p-4 border border-white/10 text-xs text-neutral-300 text-left space-y-1.5">
              <div><strong className="text-white">Cosmic Element:</strong> {ZODIAC_SIGNS[activeZodiacIndex].element}</div>
              <div><strong className="text-white">Auspicious Color:</strong> {ZODIAC_SIGNS[activeZodiacIndex].luckyColor}</div>
              <div><strong className="text-white">Daily Affirmation:</strong> &ldquo;{ZODIAC_SIGNS[activeZodiacIndex].affirmation}&rdquo;</div>
            </div>

            <div className="pt-2 flex gap-3">
              <button
                onClick={() => {
                  setActiveZodiacIndex(null);
                  handleOpenBooking();
                }}
                className="flex-1 py-3 rounded-full bg-[#CC9E75] hover:bg-[#EFDAB7] text-[#150F3D] font-bold text-xs uppercase tracking-widest transition-all"
              >
                Book Reading for this Sign
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          15. ASTROLOGIA BOOKING & ONLINE PAYMENT MODAL
          ========================================================================= */}
      <AstroBookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        selectedServiceId={selectedServiceId}
      />

    </div>
  );
}
