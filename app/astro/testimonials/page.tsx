'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Star, Sparkles, ArrowRight, ShieldCheck, Check, MessageSquare, 
  Quote, Heart, Calendar, Moon, Send
} from 'lucide-react';
import AstroHeader from '@/components/AstroHeader';
import AstroFooter from '@/components/AstroFooter';
import AstroBookingModal from '@/components/AstroBookingModal';

interface TestimonialItem {
  id: string;
  name: string;
  location: string;
  category: 'kundli' | 'career' | 'relationship' | 'remedies';
  consultation: string;
  date: string;
  rating: number;
  image: string;
  quote: string;
  verified: boolean;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'leon-thompson',
    name: 'Leon Thompson',
    location: 'Jakarta, Indonesia',
    category: 'kundli',
    consultation: 'Vedic Janam Kundli Deep-Dive',
    date: 'October 2026',
    rating: 5,
    image: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/img__0007_Layer-1.jpg',
    quote: 'The Janam Kundli reading with Naomi was revelatory. She pinpointed my exact career transition timing down to the month without me saying a word. Her recommended remedy of Yellow Sapphire and daily Gayatri recitation brought absolute calmness to my anxiety.',
    verified: true
  },
  {
    id: 'courtney-parry',
    name: 'Courtney Parry',
    location: 'Bandung, Indonesia',
    category: 'relationship',
    consultation: 'Kundli Milan & Marriage Synastry',
    date: 'November 2026',
    rating: 5,
    image: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/img__0003_Layer-5.jpg',
    quote: 'I was skeptical about astrological matchmaking until Eleanor examined our Gun Milan and planetary houses. Rather than just giving numbers, she gave us deep psychological insight into how to communicate through our differences. It saved our relationship.',
    verified: true
  },
  {
    id: 'landon-allison',
    name: 'Landon Allison',
    location: 'Bandung, Indonesia',
    category: 'career',
    consultation: 'Business Muhurta & Sade Sati Strategy',
    date: 'September 2026',
    rating: 5,
    image: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/img__0005_Layer-3.jpg',
    quote: 'Bridger calculated our startup incorporation date and walked me through my Saturn transit. Navigating my peak Sade Sati period with his strategic discipline changed my entire enterprise trajectory. We closed our pre-seed round right within his predicted window.',
    verified: true
  },
  {
    id: 'devika-sengupta',
    name: 'Devika Sengupta',
    location: 'London, United Kingdom',
    category: 'kundli',
    consultation: 'Annual Varshaphala (Solar Return) Forecast',
    date: 'August 2026',
    rating: 5,
    image: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/img__0007_Layer-1.jpg',
    quote: 'The Varshaphala solar return report gave me a clear month-by-month roadmap. Avoiding speculative real estate investments during my Rahu antardasha saved our family substantial capital. Exceptional precision and zero fear tactics.',
    verified: true
  },
  {
    id: 'rajesh-varma',
    name: 'Rajesh K. Varma',
    location: 'Mumbai, India',
    category: 'remedies',
    consultation: 'Vastu & Remedial Gemstone Consultation',
    date: 'November 2026',
    rating: 5,
    image: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/img__0005_Layer-3.jpg',
    quote: 'Unlike typical commercial astrologers who instill dread to sell expensive rituals, Natasha Byrne prescribed simple, pure Vedic corrections—copper Yantras and directional changes in our home office. The energetic heaviness lifted within weeks.',
    verified: true
  },
  {
    id: 'alistair-vance',
    name: 'Alistair Vance',
    location: 'Melbourne, Australia',
    category: 'career',
    consultation: 'Prashna Horary Urgent Guidance',
    date: 'July 2026',
    rating: 5,
    image: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/img__0003_Layer-5.jpg',
    quote: 'The Prashna chart reading answered a multi-year intellectual property lawsuit question with mind-boggling precision. The date of settlement occurred exactly within the fortnight predicted. Truly astonished by Vedic science.',
    verified: true
  }
];

export default function TestimonialsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  
  // Feedback form state
  const [reviewName, setReviewName] = useState('');
  const [reviewLocation, setReviewLocation] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [submittedReview, setSubmittedReview] = useState(false);

  const filteredTestimonials = selectedCategory === 'all'
    ? TESTIMONIALS
    : TESTIMONIALS.filter(t => t.category === selectedCategory);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (reviewName && reviewComment) {
      setSubmittedReview(true);
      setTimeout(() => setSubmittedReview(false), 5000);
      setReviewName('');
      setReviewLocation('');
      setReviewComment('');
    }
  };

  return (
    <div className="astro-theme bg-[#150F3D] text-white min-h-screen selection:bg-[#CC9E75] selection:text-[#150F3D] relative overflow-x-hidden font-['Josefin_Sans']">

      {/* Header */}
      <AstroHeader onOpenBooking={() => setIsBookingOpen(true)} activePage="testimonials" />

      {/* =========================================================================
          1. HERO BANNER: TESTIMONIALS
          ========================================================================= */}
      <section className="relative pt-20 pb-16 px-4 sm:px-6 lg:px-8 text-center overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#2a1d63] via-[#150F3D] to-[#0d0926] -z-10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#CC9E75]/5 blur-3xl pointer-events-none -z-10" />

        <div className="max-w-4xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#CC9E75]/10 border border-[#CC9E75]/30 text-[#CC9E75] text-xs uppercase tracking-widest font-semibold">
            <Quote className="w-3.5 h-3.5" />
            <span>Seeker Voices &amp; Transformations</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-normal text-white font-['Berkshire_Swash'] tracking-tight">
            Testimonials
          </h1>

          <p className="text-sm sm:text-base uppercase tracking-[0.22em] text-[#EFDAB7] font-semibold max-w-2xl mx-auto">
            What they say about us
          </p>

          <p className="text-neutral-300 text-sm sm:text-base max-w-xl mx-auto font-light leading-relaxed pt-2">
            Real seeker experiences from across the globe experiencing peace, strategic foresight, and spiritual alignment with Matra Astrology.
          </p>
        </div>

        {/* Trust Stats Bar */}
        <div className="max-w-5xl mx-auto mt-12 pt-8 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-3xl sm:text-4xl font-normal text-[#EFDAB7] font-['Berkshire_Swash']">4.9 / 5.0</div>
            <div className="text-xs text-neutral-400 uppercase tracking-wider mt-1">Average Seeker Rating</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-normal text-[#EFDAB7] font-['Berkshire_Swash']">15,000+</div>
            <div className="text-xs text-neutral-400 uppercase tracking-wider mt-1">Consultations Done</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-normal text-[#EFDAB7] font-['Berkshire_Swash']">98.4%</div>
            <div className="text-xs text-neutral-400 uppercase tracking-wider mt-1">Reported Life Clarity</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-normal text-[#EFDAB7] font-['Berkshire_Swash']">42+</div>
            <div className="text-xs text-neutral-400 uppercase tracking-wider mt-1">Nations Worldwide</div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. FILTER TABS & TESTIMONIALS GRID
          ========================================================================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        
        {/* Category Filters */}
        <div className="flex items-center justify-center gap-2.5 flex-wrap pb-12">
          {[
            { id: 'all', label: 'All Reviews' },
            { id: 'kundli', label: 'Janam Kundli' },
            { id: 'career', label: 'Career & Wealth' },
            { id: 'relationship', label: 'Relationships & Marriage' },
            { id: 'remedies', label: 'Vedic Remedies' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setSelectedCategory(tab.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                selectedCategory === tab.id
                  ? 'bg-[#CC9E75] text-[#150F3D] shadow-lg shadow-[#CC9E75]/30'
                  : 'bg-[#201A46] text-neutral-300 hover:text-white border border-white/10 hover:border-white/20'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTestimonials.map((item) => (
            <div
              key={item.id}
              className="bg-[#201A46] rounded-3xl p-8 border border-white/10 hover:border-[#CC9E75]/50 transition-all duration-300 flex flex-col justify-between space-y-6 group hover:shadow-2xl hover:shadow-[#CC9E75]/10"
            >
              {/* Quote & Stars */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-[#CC9E75]">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#CC9E75]" />
                    ))}
                  </div>
                  {item.verified && (
                    <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400 font-semibold">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Verified Seeker</span>
                    </span>
                  )}
                </div>

                <p className="text-neutral-200 text-sm leading-relaxed font-light italic">
                  &ldquo;{item.quote}&rdquo;
                </p>

                <div className="pt-2">
                  <span className="inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase tracking-wider text-[#EFDAB7] font-semibold">
                    {item.consultation}
                  </span>
                </div>
              </div>

              {/* Seeker Profile Footer */}
              <div className="pt-6 border-t border-white/10 flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-[#CC9E75]/60 flex-shrink-0">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
                <div>
                  <h4 className="text-base font-normal text-white font-['Berkshire_Swash']">
                    {item.name}
                  </h4>
                  <p className="text-xs text-[#CC9E75] font-light">
                    {item.location} • <span className="text-neutral-400">{item.date}</span>
                  </p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </section>

      {/* =========================================================================
          3. SUBMIT YOUR TESTIMONIAL FORM
          ========================================================================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto border-t border-white/10">
        <div className="bg-[#201A46] rounded-3xl p-8 sm:p-12 border border-[#CC9E75]/40 shadow-2xl relative overflow-hidden">
          <div className="text-center space-y-3 mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#CC9E75]/10 border border-[#CC9E75]/30 text-[#CC9E75] text-xs uppercase tracking-widest font-semibold">
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Share Your Journey</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-normal text-white font-['Berkshire_Swash']">
              Did a Consultation Shift Your Perspective?
            </h3>
            <p className="text-neutral-300 text-xs sm:text-sm font-light max-w-lg mx-auto">
              We welcome thoughtful reflections from our seekers. Your experience illuminates the path for others seeking clarity.
            </p>
          </div>

          <form onSubmit={handleSubmitReview} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-neutral-300 mb-1.5 font-semibold">
                  Your Full Name
                </label>
                <input
                  type="text"
                  required
                  value={reviewName}
                  onChange={(e) => setReviewName(e.target.value)}
                  placeholder="e.g. Maya R."
                  className="w-full px-4 py-3 rounded-xl bg-[#150F3D] border border-white/10 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-[#CC9E75]"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-neutral-300 mb-1.5 font-semibold">
                  Your City / Country
                </label>
                <input
                  type="text"
                  required
                  value={reviewLocation}
                  onChange={(e) => setReviewLocation(e.target.value)}
                  placeholder="e.g. New Delhi, India"
                  className="w-full px-4 py-3 rounded-xl bg-[#150F3D] border border-white/10 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-[#CC9E75]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-neutral-300 mb-1.5 font-semibold">
                Your Reflection &amp; Experience
              </label>
              <textarea
                rows={4}
                required
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                placeholder="Describe how the astrological insights or remedies aided your life decisions..."
                className="w-full px-4 py-3 rounded-xl bg-[#150F3D] border border-white/10 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-[#CC9E75]"
              />
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <div className="flex items-center gap-2">
                <span className="text-xs text-neutral-400">Rating:</span>
                <div className="flex gap-1 text-[#CC9E75]">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewRating(star)}
                      className="cursor-pointer"
                    >
                      <Star className={`w-5 h-5 ${star <= reviewRating ? 'fill-[#CC9E75]' : 'text-neutral-600'}`} />
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3 rounded-full bg-[#CC9E75] hover:bg-[#EFDAB7] text-[#150F3D] font-bold text-xs uppercase tracking-widest transition-all duration-300 shadow-lg shadow-[#CC9E75]/20 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Testimony</span>
              </button>
            </div>

            {submittedReview && (
              <div className="mt-4 p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs text-center animate-fade-in">
                Thank you! Your testimonial has been submitted to our council for editorial verification.
              </div>
            )}
          </form>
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
