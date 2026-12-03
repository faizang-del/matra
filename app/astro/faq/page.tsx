'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  HelpCircle, ChevronDown, ChevronUp, ShieldCheck, Zap, 
  Sparkles, Award, Clock, ArrowRight, Compass, Star, Moon, Check
} from 'lucide-react';
import AstroHeader from '@/components/AstroHeader';
import AstroFooter from '@/components/AstroFooter';
import AstroBookingModal from '@/components/AstroBookingModal';

interface FAQItem {
  id: string;
  category: 'general' | 'accuracy' | 'kundli' | 'booking' | 'remedies';
  question: string;
  answer: string;
}

const FAQ_LIST: FAQItem[] = [
  {
    id: 'details-needed',
    category: 'kundli',
    question: 'What details do I need to provide for an accurate Janam Kundli reading?',
    answer: 'You need three essential birth coordinates: your Date of Birth, exact Time of Birth (to the nearest minute, if possible), and Place of Birth (City, State, Country). If you do not have your exact time of birth recorded, our senior astrologers can either perform Birth Time Rectification (BTR) based on key past life milestones or conduct a Prashna (Horary) divination chart for your specific inquiry.'
  },
  {
    id: 'how-consultations-work',
    category: 'general',
    question: 'How are the online 1-on-1 consultations conducted?',
    answer: 'Consultations are conducted over a private, encrypted Google Meet or Zoom video link. Immediately upon booking, you receive calendar invitations and reminders. If you prefer to keep your video off, audio-only consultation or phone call options are readily supported. You will also receive an audio recording and Kundli PDF after the session.'
  },
  {
    id: 'vedic-vs-western',
    category: 'accuracy',
    question: 'What makes Vedic Astrology (Jyotish) distinct from Western Astrology?',
    answer: 'Vedic Astrology is based on the Sidereal Zodiac, which accurately tracks observable astronomical constellations against the fixed stars, accounting for the precession of equinoxes (Ayanamsha). It also employs the profound 27 Nakshatras (lunar mansions) and planetary Dasha timeline sequences, enabling remarkable precision in timing life events.'
  },
  {
    id: 'specific-questions',
    category: 'general',
    question: 'Can I ask specific questions regarding my career, marriage, or finances?',
    answer: 'Yes! We actively encourage seekers to prepare 3 to 5 targeted questions. Whether you are contemplating a career pivot, evaluating a prospective marital match (Kundli Milan), preparing for legal proceedings, or deciding on real estate acquisition, your astrologer analyzes specific planetary houses and transits directly bearing on your goals.'
  },
  {
    id: 'remedies-fear-free',
    category: 'remedies',
    question: 'Are remedies compulsory, and do they involve fear-inducing rituals?',
    answer: 'Never. Matra Astrology strictly forbids superstitious or fear-based dogma. All remedial recommendations are constructive, Sattvic, and spiritually empowering—focusing on sacred mantra meditation, natural untreated Jyotish gemstones, conscious donations on specific planetary days, and positive lifestyle adjustments.'
  },
  {
    id: 'rescheduling-policy',
    category: 'booking',
    question: 'What if I need to reschedule my booked consultation slot?',
    answer: 'You can reschedule your consultation up to 4 hours prior to your scheduled time without any cancellation fees. You can do this directly from your confirmation email link or by contacting our 24/7 WhatsApp consultation desk.'
  },
  {
    id: 'privacy-data-safe',
    category: 'booking',
    question: 'Is my personal birth data and discussion completely confidential?',
    answer: '100%. We adhere to strict data privacy principles. Your birth coordinates, session audio recordings, and confidential discussions are protected by non-disclosure ethics and never shared, sold, or accessible to third parties.'
  },
  {
    id: 'accuracy-guarantee',
    category: 'accuracy',
    question: 'How does Matra Astrology achieve high accuracy in chart interpretation?',
    answer: 'Our council utilizes NASA JPL astronomical ephemeris data paired with classical Parashara and Jaimini mathematical algorithms. Each chart is manually inspected and cross-verified against divisional charts (such as Navamsha D-9 and Dashamsha D-10) before your session begins.'
  }
];

export default function FAQBenefitsPage() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>('details-needed');
  const [searchQuery, setSearchQuery] = useState('');
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const toggleAccordion = (id: string) => {
    setExpandedFaqId(prev => (prev === id ? null : id));
  };

  const filteredFaqs = FAQ_LIST.filter(item => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch = item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="astro-theme bg-[#150F3D] text-white min-h-screen selection:bg-[#CC9E75] selection:text-[#150F3D] relative overflow-x-hidden font-['Josefin_Sans']">

      {/* Header */}
      <AstroHeader onOpenBooking={() => setIsBookingOpen(true)} activePage="faq" />

      {/* =========================================================================
          1. HERO BANNER: FAQ & BENEFITS
          ========================================================================= */}
      <section className="relative pt-20 pb-16 px-4 sm:px-6 lg:px-8 text-center overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#2a1d63] via-[#150F3D] to-[#0d0926] -z-10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#CC9E75]/5 blur-3xl pointer-events-none -z-10" />

        <div className="max-w-4xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#CC9E75]/10 border border-[#CC9E75]/30 text-[#CC9E75] text-xs uppercase tracking-widest font-semibold">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Seeker Knowledge Base</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-normal text-white font-['Berkshire_Swash'] tracking-tight">
            FAQ &amp; Benefits
          </h1>

          <p className="text-sm sm:text-base uppercase tracking-[0.22em] text-[#EFDAB7] font-semibold max-w-2xl mx-auto">
            Frequently ask questions.
          </p>

          <p className="text-neutral-300 text-sm sm:text-base max-w-xl mx-auto font-light leading-relaxed pt-2">
            Clear, transparent answers on our Vedic astrology methodology, consultation preparation, and seeker privileges.
          </p>
        </div>
      </section>

      {/* =========================================================================
          2. BENEFITS SECTION: WHY CHOOSE MATRA ASTROLOGY (From Template)
          ========================================================================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-white/10">
        <div className="text-center space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#CC9E75]/10 border border-[#CC9E75]/30 text-[#CC9E75] text-xs uppercase tracking-widest font-semibold">
            <span>Why Choose Astrologia</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-white font-['Berkshire_Swash'] max-w-3xl mx-auto">
            Let us help guide you on your path to self-empowerment.
          </h2>
          <p className="text-neutral-300 text-sm sm:text-base max-w-xl mx-auto font-light">
            Rooted in classical antiquity, elevated by modern digital convenience and unconditional confidentiality.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Benefit 1: 80% Accurate Reading */}
          <div className="bg-[#201A46] rounded-3xl p-8 border border-white/10 hover:border-[#CC9E75]/50 transition-all duration-300 space-y-4 group">
            <div className="w-14 h-14 rounded-2xl bg-[#CC9E75]/10 border border-[#CC9E75]/30 flex items-center justify-center text-[#CC9E75] group-hover:scale-110 transition-transform">
              <Compass className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-normal text-white font-['Berkshire_Swash']">
              80% Accurate Reading
            </h3>
            <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed font-light">
              High-precision astronomical ephemerides verified against Dasha timeline cycles for mathematically reliable guidance.
            </p>
          </div>

          {/* Benefit 2: Personalized Reading */}
          <div className="bg-[#201A46] rounded-3xl p-8 border border-white/10 hover:border-[#CC9E75]/50 transition-all duration-300 space-y-4 group">
            <div className="w-14 h-14 rounded-2xl bg-[#CC9E75]/10 border border-[#CC9E75]/30 flex items-center justify-center text-[#CC9E75] group-hover:scale-110 transition-transform">
              <Sparkles className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-normal text-white font-['Berkshire_Swash']">
              Personalized Reading
            </h3>
            <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed font-light">
              Each session is crafted individually for your unique birth degrees and life stage—never recycled AI summaries.
            </p>
          </div>

          {/* Benefit 3: Safe Confidential Data */}
          <div className="bg-[#201A46] rounded-3xl p-8 border border-white/10 hover:border-[#CC9E75]/50 transition-all duration-300 space-y-4 group">
            <div className="w-14 h-14 rounded-2xl bg-[#CC9E75]/10 border border-[#CC9E75]/30 flex items-center justify-center text-[#CC9E75] group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-normal text-white font-['Berkshire_Swash']">
              Safe Confidential Data
            </h3>
            <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed font-light">
              End-to-end encrypted sessions and secure chart storage ensure complete discretion for executives and public figures.
            </p>
          </div>

          {/* Benefit 4: 24/7 Premium Support */}
          <div className="bg-[#201A46] rounded-3xl p-8 border border-white/10 hover:border-[#CC9E75]/50 transition-all duration-300 space-y-4 group">
            <div className="w-14 h-14 rounded-2xl bg-[#CC9E75]/10 border border-[#CC9E75]/30 flex items-center justify-center text-[#CC9E75] group-hover:scale-110 transition-transform">
              <Clock className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-normal text-white font-['Berkshire_Swash']">
              24/7 Premium Support
            </h3>
            <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed font-light">
              Dedicated concierge assistance for scheduling, urgent slot reservations, and post-reading remedial questions.
            </p>
          </div>

        </div>
      </section>

      {/* =========================================================================
          3. MOST POPULAR QUESTIONS (ACCORDION SECTION FROM TEMPLATE)
          ========================================================================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Heading & Graphic from template (img_2.png) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#CC9E75]/10 border border-[#CC9E75]/30 text-[#CC9E75] text-xs uppercase tracking-widest font-semibold">
              <span>Common Questions</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-white font-['Berkshire_Swash'] leading-tight">
              Most Popular Questions
            </h2>
            <p className="text-neutral-300 text-sm sm:text-base font-light leading-relaxed">
              Find instant clarity on the astrological consultation process, Janam Kundli chart requirements, and post-session deliverables.
            </p>

            {/* Template Celestial Clock Artwork (img_2.png) */}
            <div className="relative w-full max-w-[340px] aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-[#201A46] to-[#150F3D] border border-[#CC9E75]/30 p-6 flex items-center justify-center shadow-xl">
              <Image
                src="https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/img_2.png"
                alt="Celestial Astrological Astrolabe"
                fill
                className="object-contain p-4 animate-spin-slow"
                sizes="(max-width: 1024px) 100vw, 340px"
              />
            </div>

            <div className="pt-2">
              <div className="text-xs uppercase tracking-wider text-neutral-400 font-semibold mb-2">Have a personalized question?</div>
              <button
                onClick={() => setIsBookingOpen(true)}
                className="px-6 py-3 rounded-full bg-[#CC9E75] hover:bg-[#EFDAB7] text-[#150F3D] font-bold text-xs uppercase tracking-widest transition-all duration-300 shadow-md shadow-[#CC9E75]/20 flex items-center gap-2 cursor-pointer"
              >
                <span>Ask an Astrologer Directly</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right Column: Category Filters & Expandable Accordion */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Search Input */}
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search questions (e.g. birth time, remedies, recording)..."
                className="w-full px-5 py-3.5 pl-11 rounded-2xl bg-[#201A46] border border-white/10 text-white placeholder-neutral-400 text-sm focus:outline-none focus:border-[#CC9E75] transition-colors"
              />
              <HelpCircle className="w-4 h-4 text-[#CC9E75] absolute left-4 top-1/2 -translate-y-1/2" />
            </div>

            {/* Category Filter Pills */}
            <div className="flex gap-2 flex-wrap">
              {[
                { id: 'all', label: 'All' },
                { id: 'kundli', label: 'Birth Chart / Kundli' },
                { id: 'general', label: 'Consultations' },
                { id: 'accuracy', label: 'Accuracy & Science' },
                { id: 'remedies', label: 'Remedies' },
                { id: 'booking', label: 'Booking & Privacy' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                    activeCategory === tab.id
                      ? 'bg-[#CC9E75] text-[#150F3D]'
                      : 'bg-white/5 text-neutral-300 hover:text-white border border-white/10'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Accordion Cards List */}
            <div className="space-y-4 pt-2">
              {filteredFaqs.length === 0 ? (
                <div className="p-8 text-center bg-[#201A46] rounded-2xl border border-white/10 text-neutral-400 text-sm">
                  No matching questions found for &ldquo;{searchQuery}&rdquo;. Try another term or contact our support desk.
                </div>
              ) : (
                filteredFaqs.map((faq) => {
                  const isOpen = expandedFaqId === faq.id;
                  return (
                    <div
                      key={faq.id}
                      className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                        isOpen
                          ? 'bg-[#201A46] border-[#CC9E75]/60 shadow-lg shadow-[#CC9E75]/10'
                          : 'bg-[#201A46]/70 border-white/10 hover:border-white/20'
                      }`}
                    >
                      <button
                        onClick={() => toggleAccordion(faq.id)}
                        className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                        aria-expanded={isOpen}
                      >
                        <span className="text-base sm:text-lg font-medium text-white tracking-wide">
                          {faq.question}
                        </span>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${
                          isOpen ? 'bg-[#CC9E75] text-[#150F3D] rotate-180' : 'bg-white/5 text-neutral-300'
                        }`}>
                          <ChevronDown className="w-4 h-4" />
                        </div>
                      </button>

                      {isOpen && (
                        <div className="px-6 pb-6 pt-1 text-neutral-300 text-sm leading-relaxed font-light border-t border-white/5 animate-fade-in">
                          <p>{faq.answer}</p>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          4. CELESTIAL QUOTE BANNER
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

      {/* Booking Modal */}
      <AstroBookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />

    </div>
  );
}
