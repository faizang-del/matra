'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Heart, Briefcase, Users, Star, Sparkles, ArrowRight, ShieldCheck, 
  Compass, Check, Calendar, Sun, Moon
} from 'lucide-react';
import AstroHeader from '@/components/AstroHeader';
import AstroFooter from '@/components/AstroFooter';
import AstroBookingModal from '@/components/AstroBookingModal';

interface ZodiacDetail {
  id: string;
  name: string;
  sanskritName: string;
  dates: string;
  image: string;
  illustration: string;
  element: 'Fire' | 'Earth' | 'Air' | 'Water';
  ruler: string;
  gemstone: string;
  luckyColor: string;
  overview: string;
  loveScore: number;
  careerScore: number;
  moneyScore: number;
  friendshipScore: number;
  loveDaily: string;
  workDaily: string;
  socialDaily: string;
  affirmation: string;
}

const ZODIAC_DATA: ZodiacDetail[] = [
  {
    id: 'libra',
    name: 'Libra',
    sanskritName: 'Tula Rashi',
    dates: 'Sep 23 - Oct 22',
    image: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/Libra.png',
    illustration: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/img_4.png',
    element: 'Air',
    ruler: 'Venus (Shukra)',
    gemstone: 'Diamond / White Zircon',
    luckyColor: 'Powder Blue & Rose Gold',
    overview: 'As the cardinal Air sign ruled by Venus, Libra represents the celestial principle of equilibrium, sacred partnership, and refined aesthetic discernment. Under current planetary transits, the celestial scales tilt toward harmonic resolution in negotiations and long-standing legal or personal disputes. Channel your diplomatic charm with grounded boundaries.',
    loveScore: 75,
    careerScore: 67,
    moneyScore: 61,
    friendshipScore: 79,
    loveDaily: 'Venus casts a gentle glow over your intimate 7th house. Unspoken tensions dissolve effortlessly over an intimate candlelit dinner or honest, heart-to-heart dialogue.',
    workDaily: 'Collaborative projects take precedence today. Your mediator instincts will prevent boardroom friction, positioning you for an influential advisory role.',
    socialDaily: 'Your social magnetism is at peak brightness. An old acquaintance reaches out with an invitation that sparks a fruitful artistic or humanitarian collaboration.',
    affirmation: 'I stand poised in divine symmetry, radiating peace, beauty, and unwavering justice.'
  },
  {
    id: 'aries',
    name: 'Aries',
    sanskritName: 'Mesha Rashi',
    dates: 'Mar 21 - Apr 19',
    image: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/Aries.png',
    illustration: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/img_4.png',
    element: 'Fire',
    ruler: 'Mars (Mangal)',
    gemstone: 'Red Coral (Moonga)',
    luckyColor: 'Crimson Red & Saffron',
    overview: 'Pioneering, fearless, and ignited by Mars, Aries is the spark that awakens the cosmic cycle. Your solar vitality is reaching high potency this cycle. New leadership initiatives launched now carry unstoppable forward momentum.',
    loveScore: 82,
    careerScore: 88,
    moneyScore: 74,
    friendshipScore: 70,
    loveDaily: 'Passions burn bright. Initiate that spontaneous romantic adventure you have contemplated.',
    workDaily: 'Mars grants unmatched execution stamina. Finish overdue strategic deliverables before noon.',
    socialDaily: 'Lead your inner circle with warmth; avoid unnecessary debates over trivial differences.',
    affirmation: 'I channel warrior strength into creative manifestation and compassionate service.'
  },
  {
    id: 'taurus',
    name: 'Taurus',
    sanskritName: 'Vrishabha Rashi',
    dates: 'Apr 20 - May 20',
    image: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/Taurus.png',
    illustration: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/img_4.png',
    element: 'Earth',
    ruler: 'Venus (Shukra)',
    gemstone: 'Emerald & Opal',
    luckyColor: 'Lotus White & Forest Green',
    overview: 'Grounded in unshakable patience and sensory appreciation, Taurus embodies the fertility of mother earth. Venus guides your financial quadrants, supporting asset purchases and wealth preservation.',
    loveScore: 88,
    careerScore: 79,
    moneyScore: 85,
    friendshipScore: 80,
    loveDaily: 'Loyalty and physical affection deepen bonds. Simple comforting home rituals create deep intimacy.',
    workDaily: 'Steady persistence overcomes sudden procedural hurdles. Your consistency is being noticed by leadership.',
    socialDaily: 'Host a quiet dinner for trusted lifelong friends. Quality company restores your grounding spirit.',
    affirmation: 'I am rooted in boundless abundance, cultivating lasting peace and tangible wealth.'
  },
  {
    id: 'gemini',
    name: 'Gemini',
    sanskritName: 'Mithuna Rashi',
    dates: 'May 21 - Jun 20',
    image: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/Gemini.png',
    illustration: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/img_4.png',
    element: 'Air',
    ruler: 'Mercury (Budha)',
    gemstone: 'Emerald (Panna)',
    luckyColor: 'Bright Emerald & Light Yellow',
    overview: 'Curious, versatile, and electrically articulate, Gemini bridges ideas and souls. Mercury brings sharp discernment for writing, negotiation, digital projects, and rapid skill acquisition.',
    loveScore: 70,
    careerScore: 84,
    moneyScore: 68,
    friendshipScore: 92,
    loveDaily: 'Witty communication and mental rapport ignite romantic spark. Express your playful appreciation freely.',
    workDaily: 'Exceptional clarity for pitch presentations, content creation, and high-stakes contract signatures.',
    socialDaily: 'Your calendar fills with exciting networking opportunities. Choose gatherings that stimulate wisdom.',
    affirmation: 'My words illuminate pathways of truth, clarity, and joyful connection.'
  },
  {
    id: 'cancer',
    name: 'Cancer',
    sanskritName: 'Karka Rashi',
    dates: 'Jun 21 - Jul 22',
    image: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/Cancer.png',
    illustration: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/img_4.png',
    element: 'Water',
    ruler: 'Moon (Chandra)',
    gemstone: 'Natural Pearl (Moti)',
    luckyColor: 'Moonlight Silver & Cream',
    overview: 'Deeply intuitive and bound to the celestial rhythm of the tides, Cancer provides sacred sanctuary. The Moon enriches your emotional wisdom, opening doors to ancestral healing and property enrichment.',
    loveScore: 89,
    careerScore: 65,
    moneyScore: 73,
    friendshipScore: 82,
    loveDaily: 'Vulnerable openness brings soulful healing. Honour emotional boundaries while offering unconditional warmth.',
    workDaily: 'Rely on intuitive gut checks when evaluating prospective business partners or new project directions.',
    socialDaily: 'A family elder or close childhood friend provides comforting perspective on a current life crossroad.',
    affirmation: 'My heart is an unshakable sanctuary of intuitive wisdom and divine serenity.'
  },
  {
    id: 'leo',
    name: 'Leo',
    sanskritName: 'Simha Rashi',
    dates: 'Jul 23 - Aug 22',
    image: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/Leo.png',
    illustration: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/img_4.png',
    element: 'Fire',
    ruler: 'Sun (Surya)',
    gemstone: 'Ruby (Manikya)',
    luckyColor: 'Royal Gold & Bright Orange',
    overview: 'Radiant with solar dignity and generous magnanimity, Leo shines as the sovereign heart. The Sun commands your 10th house of career triumph and executive public recognition.',
    loveScore: 85,
    careerScore: 91,
    moneyScore: 80,
    friendshipScore: 86,
    loveDaily: 'Shower your beloved with grand gestures and heartfelt admiration. Romance flourishes under your radiant warmth.',
    workDaily: 'Public presentations and executive pitches command total applause. Step into the spotlight with nobility.',
    socialDaily: 'Your natural charisma draws people toward you. Uplift those around you with inspiring encouragement.',
    affirmation: 'I radiate confident warmth, royal benevolence, and noble integrity everywhere I go.'
  },
  {
    id: 'virgo',
    name: 'Virgo',
    sanskritName: 'Kanya Rashi',
    dates: 'Aug 23 - Sep 22',
    image: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/Virgo.png',
    illustration: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/img_4.png',
    element: 'Earth',
    ruler: 'Mercury (Budha)',
    gemstone: 'Green Tourmaline / Emerald',
    luckyColor: 'Olive Green & Sand Gold',
    overview: 'Masters of sacred order, health, and devotional craftsmanship, Virgo refines the material plane. Current transits reward meticulous planning, nutritional resets, and methodical systems optimization.',
    loveScore: 72,
    careerScore: 89,
    moneyScore: 81,
    friendshipScore: 76,
    loveDaily: 'Acts of thoughtful service communicate love far deeper than flowery words. Support your partner practical needs.',
    workDaily: 'Error-detection is at superhuman levels. Audit financial sheets, codebases, or legal agreements today.',
    socialDaily: 'Offer practical counsel to a peer seeking guidance. Your grounded insight saves them costly missteps.',
    affirmation: 'Conscious precision, devotional service, and pristine clarity govern my path.'
  },
  {
    id: 'scorpio',
    name: 'Scorpio',
    sanskritName: 'Vrishchika Rashi',
    dates: 'Oct 23 - Nov 21',
    image: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/Scorpio.png',
    illustration: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/img_4.png',
    element: 'Water',
    ruler: 'Mars & Ketu',
    gemstone: 'Red Coral & Cat Eye',
    luckyColor: 'Deep Maroon & Jet Black',
    overview: 'Alchemical, penetrative, and fiercely protective of esoteric truth, Scorpio transfigures lead into gold. Planetary shifts invite karmic release, empowering you to monetize latent intuitive faculties.',
    loveScore: 94,
    careerScore: 83,
    moneyScore: 87,
    friendshipScore: 68,
    loveDaily: 'Profound soul-bonding unfolds. Superficial dynamics fall away as genuine soul truth takes root.',
    workDaily: 'Uncover hidden market efficiencies or audit discrepancies others overlooked. Strategic secrecy is your advantage.',
    socialDaily: 'Select your inner circle with uncompromising discretion. Quality of trust far outshines quantity.',
    affirmation: 'I fearlessly evolve through all transformations, emerging stronger, wiser, and sovereign.'
  },
  {
    id: 'sagittarius',
    name: 'Sagittarius',
    sanskritName: 'Dhanu Rashi',
    dates: 'Nov 22 - Dec 21',
    image: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/Sagittarius.png',
    illustration: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/img_4.png',
    element: 'Fire',
    ruler: 'Jupiter (Brihaspati)',
    gemstone: 'Yellow Sapphire (Pukhraj)',
    luckyColor: 'Golden Yellow & Royal Purple',
    overview: 'Guided by Jupiter expansive benevolence, the celestial Centaur seeks philosophical truth across distant horizons. Auspicious period for higher scholarship, spiritual retreats, and cross-border commercial expansions.',
    loveScore: 78,
    careerScore: 86,
    moneyScore: 82,
    friendshipScore: 90,
    loveDaily: 'Shared intellectual adventures and laughter bring hearts closer. Plan a scenic weekend getaway with your partner.',
    workDaily: 'Pitch big-picture visions to stakeholders. Jupiter amplifies your capacity to inspire and mobilize capital.',
    socialDaily: 'Encounter mentors and kindred philosophical thinkers. A casual discussion seeds a transformative new path.',
    affirmation: 'The cosmos is limitless, and my unshakable faith unlocks boundless abundance.'
  },
  {
    id: 'capricorn',
    name: 'Capricorn',
    sanskritName: 'Makara Rashi',
    dates: 'Dec 22 - Jan 19',
    image: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/Capricornus.png',
    illustration: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/img_4.png',
    element: 'Earth',
    ruler: 'Saturn (Shani)',
    gemstone: 'Blue Sapphire (Neelam)',
    luckyColor: 'Charcoal Slate & Midnight Navy',
    overview: 'Architect of empires and keeper of cosmic discipline, Capricorn compounds effort into enduring legacy. Saturn rewards your relentless grit with long-delayed promotions, real estate titles, and institutional respect.',
    loveScore: 68,
    careerScore: 95,
    moneyScore: 91,
    friendshipScore: 73,
    loveDaily: 'Demonstrate steadfast reliability. Shared practical commitments cement lifelong trust and emotional security.',
    workDaily: 'Executive strategy day. Sign off on multi-quarter roadmaps and solidify operational governance structures.',
    socialDaily: 'Connect with seasoned industry veterans. Mutual professional respect yields fruitful long-term alliances.',
    affirmation: 'Through patience, discipline, and right action, I build eternal monuments of value.'
  },
  {
    id: 'aquarius',
    name: 'Aquarius',
    sanskritName: 'Kumbha Rashi',
    dates: 'Jan 20 - Feb 18',
    image: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/Aquarius.png',
    illustration: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/img_4.png',
    element: 'Air',
    ruler: 'Saturn & Rahu',
    gemstone: 'Amethyst & Blue Topaz',
    luckyColor: 'Electric Cyan & Platinum',
    overview: 'The visionary water-bearer pours cosmic consciousness down upon collective humanity. Transits favor decentralized networks, radical technological breakthroughs, and progressive humanitarian initiatives.',
    loveScore: 76,
    careerScore: 87,
    moneyScore: 79,
    friendshipScore: 96,
    loveDaily: 'Intellectual freedom and mutual eccentricity create deep romantic resonance. Embrace individuality.',
    workDaily: 'Rethink traditional industry paradigms. A non-linear technical solution resolves a persistent roadblock.',
    socialDaily: 'Gather your progressive tribe or mastermind collective. Collaborative brainstorming achieves genius solutions.',
    affirmation: 'I channel cutting-edge cosmic wisdom that uplifts the human collective.'
  },
  {
    id: 'pisces',
    name: 'Pisces',
    sanskritName: 'Meena Rashi',
    dates: 'Feb 19 - Mar 20',
    image: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/Pisces.png',
    illustration: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/img_4.png',
    element: 'Water',
    ruler: 'Jupiter (Brihaspati)',
    gemstone: 'Yellow Sapphire & Aquamarine',
    luckyColor: 'Sea Green & Haldi Gold',
    overview: 'The mystic culmination of the zodiac circle, Pisces dissolves all borders into the ocean of universal oneness. Mystical dreams, artistic transcendence, and compassionate spiritual service are highly favored.',
    loveScore: 92,
    careerScore: 74,
    moneyScore: 71,
    friendshipScore: 88,
    loveDaily: 'Telepathic intimacy and gentle romantic devotion. Trust synchronicities that draw you toward your true soulmate.',
    workDaily: 'Infuse artistic flair and intuitive resonance into your presentations. Creative outputs enchant clients.',
    socialDaily: 'Participate in meditative or musical gatherings. Spiritual connection replenishes your subtle energetic aura.',
    affirmation: 'I surrender to divine grace, trusting the infinite wisdom of cosmic intelligence.'
  }
];

export default function SingleHoroscopePage() {
  const [selectedSignId, setSelectedSignId] = useState<string>('libra');
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState<string>('kundli-deepdive');

  const currentSign = ZODIAC_DATA.find(z => z.id === selectedSignId) || ZODIAC_DATA[0];

  const handleOpenBooking = (serviceId?: string) => {
    if (serviceId) setSelectedServiceId(serviceId);
    setIsBookingOpen(true);
  };

  return (
    <div className="astro-theme bg-[#150F3D] text-white min-h-screen selection:bg-[#CC9E75] selection:text-[#150F3D] relative overflow-x-hidden font-['Josefin_Sans']">

      {/* Header */}
      <AstroHeader onOpenBooking={() => handleOpenBooking()} activePage="single-horoscope" />

      {/* =========================================================================
          1. HERO BANNER: SIGN TITLE & DATES
          ========================================================================= */}
      <section className="relative pt-16 pb-12 px-4 sm:px-6 lg:px-8 text-center overflow-hidden border-b border-white/10">
        {/* Celestial Starfield Background Decor */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#2a1d63] via-[#150F3D] to-[#0d0926] -z-10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#CC9E75]/5 blur-3xl pointer-events-none -z-10" />

        <div className="max-w-4xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#CC9E75]/10 border border-[#CC9E75]/30 text-[#CC9E75] text-xs uppercase tracking-widest font-semibold">
            <Calendar className="w-3.5 h-3.5" />
            <span>{currentSign.dates}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-normal text-white font-['Berkshire_Swash'] tracking-tight">
            {currentSign.name} Zodiac Sign
          </h1>

          <p className="text-sm uppercase tracking-[0.25em] text-[#EFDAB7] font-semibold">
            {currentSign.sanskritName} • Element: {currentSign.element} • Ruler: {currentSign.ruler}
          </p>
        </div>

        {/* 12 Signs Quick Switcher Strip */}
        <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-white/10">
          <div className="flex items-center justify-start md:justify-center gap-2.5 overflow-x-auto pb-4 no-scrollbar">
            {ZODIAC_DATA.map((sign) => {
              const isActive = sign.id === currentSign.id;
              return (
                <button
                  key={sign.id}
                  onClick={() => setSelectedSignId(sign.id)}
                  className={`flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                    isActive
                      ? 'bg-[#CC9E75] text-[#150F3D] shadow-lg shadow-[#CC9E75]/30 scale-105'
                      : 'bg-white/5 text-neutral-300 hover:bg-white/10 hover:text-white border border-white/10'
                  }`}
                >
                  <div className="relative w-4 h-4">
                    <Image src={sign.image} alt={sign.name} fill className="object-contain" sizes="16px" />
                  </div>
                  <span>{sign.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. MAIN SIGN TRAITS & OVERVIEW WITH PROGRESS BARS
          ========================================================================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Celestial Zodiac Artwork */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-[420px] aspect-[4/5] rounded-3xl overflow-hidden bg-gradient-to-b from-[#201A46] to-[#150F3D] border border-[#CC9E75]/40 p-4 shadow-2xl shadow-[#CC9E75]/10 group">
              {/* Outer decorative celestial glow ring */}
              <div className="absolute inset-0 rounded-3xl bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#CC9E75]/20 via-transparent to-transparent pointer-events-none" />

              <div className="relative w-full h-full rounded-2xl overflow-hidden bg-[#150F3D] flex items-center justify-center p-6 border border-white/10">
                <Image
                  src={currentSign.illustration}
                  alt={`${currentSign.name} Celestial Artwork`}
                  fill
                  priority
                  className="object-contain p-4 transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 420px"
                />

                {/* Floating Zodiac Badge at Corner */}
                <div className="absolute bottom-4 left-4 right-4 bg-[#201A46]/90 backdrop-blur-md rounded-2xl p-3 border border-[#CC9E75]/30 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className="relative w-8 h-8 rounded-full bg-white/5 p-1 border border-[#CC9E75]/40">
                      <Image src={currentSign.image} alt={currentSign.name} fill className="object-contain" sizes="32px" />
                    </div>
                    <div>
                      <div className="font-bold text-white text-sm font-['Berkshire_Swash']">{currentSign.name}</div>
                      <div className="text-[10px] text-[#CC9E75]">{currentSign.dates}</div>
                    </div>
                  </div>
                  <div className="text-right text-[11px] text-[#EFDAB7]">
                    <div>{currentSign.gemstone}</div>
                    <div className="text-neutral-400 text-[9px]">{currentSign.ruler}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Traits, Dropped Cap & Skill Progress Bars */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <div className="text-xs uppercase tracking-[0.25em] text-[#CC9E75] font-semibold mb-2 flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#CC9E75]" />
                <span>Cosmic Persona & Alignment</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-white font-['Berkshire_Swash'] leading-tight">
                {currentSign.name} Traits &amp; Overview
              </h2>
            </div>

            {/* Dropped Cap Paragraph */}
            <div className="relative text-neutral-300 text-base sm:text-lg leading-relaxed font-light">
              <p className="first-letter:float-left first-letter:text-5xl first-letter:pr-4 first-letter:font-['Berkshire_Swash'] first-letter:text-[#CC9E75] first-letter:leading-none">
                {currentSign.overview}
              </p>
            </div>

            {/* Aspect Progress Bars (from Astrologia template) */}
            <div className="space-y-5 pt-2">
              {/* Love Bar */}
              <div>
                <div className="flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-neutral-200 mb-2">
                  <span className="flex items-center gap-1.5">
                    <Heart className="w-3.5 h-3.5 text-rose-400" />
                    <span>Love &amp; Emotional Harmony</span>
                  </span>
                  <span className="text-[#CC9E75] font-bold">{currentSign.loveScore}%</span>
                </div>
                <div className="w-full h-3 rounded-full bg-white/5 border border-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#CC9E75] to-[#EFDAB7] transition-all duration-1000 ease-out"
                    style={{ width: `${currentSign.loveScore}%` }}
                  />
                </div>
              </div>

              {/* Careers Bar */}
              <div>
                <div className="flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-neutral-200 mb-2">
                  <span className="flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5 text-sky-400" />
                    <span>Careers &amp; Ambition</span>
                  </span>
                  <span className="text-[#CC9E75] font-bold">{currentSign.careerScore}%</span>
                </div>
                <div className="w-full h-3 rounded-full bg-white/5 border border-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#CC9E75] to-[#EFDAB7] transition-all duration-1000 ease-out"
                    style={{ width: `${currentSign.careerScore}%` }}
                  />
                </div>
              </div>

              {/* Money Bar */}
              <div>
                <div className="flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-neutral-200 mb-2">
                  <span className="flex items-center gap-1.5">
                    <Star className="w-3.5 h-3.5 text-amber-400" />
                    <span>Money &amp; Wealth Preservation</span>
                  </span>
                  <span className="text-[#CC9E75] font-bold">{currentSign.moneyScore}%</span>
                </div>
                <div className="w-full h-3 rounded-full bg-white/5 border border-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#CC9E75] to-[#EFDAB7] transition-all duration-1000 ease-out"
                    style={{ width: `${currentSign.moneyScore}%` }}
                  />
                </div>
              </div>

              {/* Friendship Bar */}
              <div>
                <div className="flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-neutral-200 mb-2">
                  <span className="flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Friendship &amp; Social Alliances</span>
                  </span>
                  <span className="text-[#CC9E75] font-bold">{currentSign.friendshipScore}%</span>
                </div>
                <div className="w-full h-3 rounded-full bg-white/5 border border-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#CC9E75] to-[#EFDAB7] transition-all duration-1000 ease-out"
                    style={{ width: `${currentSign.friendshipScore}%` }}
                  />
                </div>
              </div>
            </div>

            {/* CTA action button */}
            <div className="pt-4 flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => handleOpenBooking()}
                className="px-8 py-3.5 rounded-full bg-[#CC9E75] hover:bg-[#EFDAB7] text-[#150F3D] font-bold text-xs uppercase tracking-widest transition-all duration-300 shadow-lg shadow-[#CC9E75]/25 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Book Personal {currentSign.name} Natal Reading</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          3. THREE TRANSIT ASPECTS (Love Daily, Work Daily, Social Daily)
          ========================================================================= */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1: Love Daily */}
          <div className="bg-[#201A46] rounded-3xl p-8 border border-white/10 hover:border-[#CC9E75]/50 transition-all duration-300 space-y-4 flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 group-hover:scale-110 transition-transform">
                <Heart className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-normal text-white font-['Berkshire_Swash']">
                {currentSign.name} Love Daily
              </h3>
              <p className="text-neutral-300 text-sm leading-relaxed font-light">
                {currentSign.loveDaily}
              </p>
            </div>
            <div className="pt-4 border-t border-white/10">
              <button
                onClick={() => handleOpenBooking('kundli-deepdive')}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#CC9E75] font-semibold hover:text-[#EFDAB7] transition-colors"
              >
                <span>Read Relationship Guidance</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Card 2: Work Daily */}
          <div className="bg-gradient-to-b from-[#251f52] to-[#201A46] rounded-3xl p-8 border border-[#CC9E75]/40 shadow-xl shadow-[#CC9E75]/10 space-y-4 flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-[#CC9E75]/10 border border-[#CC9E75]/30 flex items-center justify-center text-[#CC9E75] group-hover:scale-110 transition-transform">
                <Briefcase className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-normal text-white font-['Berkshire_Swash']">
                {currentSign.name} Work Daily
              </h3>
              <p className="text-neutral-300 text-sm leading-relaxed font-light">
                {currentSign.workDaily}
              </p>
            </div>
            <div className="pt-4 border-t border-white/10">
              <button
                onClick={() => handleOpenBooking('career-growth')}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#CC9E75] font-semibold hover:text-[#EFDAB7] transition-colors"
              >
                <span>Read Career Guidance</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Card 3: Social / Family Daily */}
          <div className="bg-[#201A46] rounded-3xl p-8 border border-white/10 hover:border-[#CC9E75]/50 transition-all duration-300 space-y-4 flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                <Users className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-normal text-white font-['Berkshire_Swash']">
                {currentSign.name} Social Daily
              </h3>
              <p className="text-neutral-300 text-sm leading-relaxed font-light">
                {currentSign.socialDaily}
              </p>
            </div>
            <div className="pt-4 border-t border-white/10">
              <button
                onClick={() => handleOpenBooking('varshaphala')}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#CC9E75] font-semibold hover:text-[#EFDAB7] transition-colors"
              >
                <span>Read Social Guidance</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          4. READ MORE ZODIAC GRID (12 Signs)
          ========================================================================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/10">
        <div className="text-center space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#CC9E75]/10 border border-[#CC9E75]/30 text-[#CC9E75] text-xs uppercase tracking-widest font-semibold">
            <span>Celestial Pantheon</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-white font-['Berkshire_Swash']">
            Read More Zodiac Signs
          </h2>
          <p className="text-neutral-300 text-sm sm:text-base max-w-xl mx-auto font-light">
            Select any cosmic sign to examine its ruling graha, auspicious elements, and current transit forecasting.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
          {ZODIAC_DATA.map((sign) => {
            const isCurrent = sign.id === currentSign.id;
            return (
              <button
                key={sign.id}
                onClick={() => {
                  setSelectedSignId(sign.id);
                  window.scrollTo({ top: 180, behavior: 'smooth' });
                }}
                className={`p-5 rounded-2xl flex flex-col items-center text-center transition-all duration-300 cursor-pointer ${
                  isCurrent
                    ? 'bg-[#201A46] border-2 border-[#CC9E75] shadow-xl shadow-[#CC9E75]/20 scale-105'
                    : 'bg-[#201A46]/60 border border-white/10 hover:border-[#CC9E75]/40 hover:bg-[#201A46]'
                }`}
              >
                <div className="relative w-16 h-16 mb-3 transition-transform duration-300 group-hover:scale-110">
                  <Image src={sign.image} alt={sign.name} fill className="object-contain" sizes="64px" />
                </div>
                <h4 className="text-lg font-normal text-white font-['Berkshire_Swash']">{sign.name}</h4>
                <p className="text-[10px] uppercase tracking-wider text-[#CC9E75] font-semibold mt-0.5">{sign.dates}</p>
                <span className="text-[9px] text-neutral-400 mt-1">{sign.element}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          5. CELESTIAL QUOTE BANNER
          ========================================================================= */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 text-center bg-gradient-to-r from-[#150F3D] via-[#201A46] to-[#150F3D] border-t border-b border-white/10 overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-6 relative z-10">
          <div className="w-12 h-12 mx-auto rounded-full bg-[#CC9E75]/20 flex items-center justify-center text-[#CC9E75]">
            <Moon className="w-6 h-6" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-white font-['Berkshire_Swash'] leading-snug">
            &ldquo;Astrology is a Language. If you understand this language, The Sky Speaks to You.&rdquo;
          </h2>
          <p className="text-xs uppercase tracking-[0.25em] text-[#EFDAB7] font-semibold">
            Vedic Astrological Wisdom • Matra Astrology Council
          </p>
        </div>
      </section>

      {/* Footer */}
      <AstroFooter />

      {/* Astrologia Booking Modal */}
      <AstroBookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        selectedServiceId={selectedServiceId}
      />

    </div>
  );
}
