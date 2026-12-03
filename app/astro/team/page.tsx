'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  Star, Sparkles, ArrowRight, ShieldCheck, Award, Users, 
  Calendar, Check, Moon, Facebook, Instagram, Twitter, Linkedin
} from 'lucide-react';
import AstroHeader from '@/components/AstroHeader';
import AstroFooter from '@/components/AstroFooter';
import AstroBookingModal from '@/components/AstroBookingModal';

interface AstrologerMember {
  id: string;
  name: string;
  title: string;
  experience: string;
  image: string;
  bio: string;
  specialties: string[];
  rating: number;
  readingsCount: string;
  serviceId: string;
}

const TEAM_MEMBERS: AstrologerMember[] = [
  {
    id: 'naomi-parker',
    name: 'Naomi Parker',
    title: 'Senior Vedic Astrologer & Kundli Master',
    experience: '18+ Years Vedic Lineage',
    image: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/pythoness-woman-meditates-with-tarot-cards-on-a-table-e1667956901281.jpg',
    bio: 'Renowned for razor-sharp Janam Kundli analysis and Dasha transit predictions, Naomi has guided over 4,500 seekers through vital life crossroads.',
    specialties: ['Janam Kundli Deep-Dive', 'Karmic Dasha Cycles', 'Life Path Clarification'],
    rating: 5.0,
    readingsCount: '4,500+',
    serviceId: 'kundli-deepdive'
  },
  {
    id: 'bridger-zamora',
    name: 'Bridger Zamora',
    title: 'Planetary Transits & Career Strategist',
    experience: '14+ Years Corporate Astrology',
    image: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/male-fashion-model-on-black-background-e1667956993483.jpg',
    bio: 'Bridger assists corporate executives, startup founders, and investors in synchronizing high-stakes mergers and career leaps with favorable cosmic windows.',
    specialties: ['Career & Wealth Strategy', 'Auspicious Muhurta', 'Financial Astrometry'],
    rating: 4.9,
    readingsCount: '3,200+',
    serviceId: 'career-growth'
  },
  {
    id: 'natasha-kelly',
    name: 'Natasha Kelly',
    title: 'Prashna Kundli & Horary Divination Expert',
    experience: '12+ Years Horary Consultations',
    image: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/beautiful-young-witch-fortune-teller-sitting-on-the-table-dark-room-candle-scull-halloween-1-e1667958202540.jpg',
    bio: 'Specialist in instantaneous Prashna charts for urgent binary questions—such as court matters, missing investments, or immediate relocations.',
    specialties: ['Prashna Horary Divination', 'Urgent Decision Clarity', 'Astro-Psychology'],
    rating: 5.0,
    readingsCount: '2,900+',
    serviceId: 'varshaphala'
  },
  {
    id: 'eleanor-miller',
    name: 'Eleanor Miller',
    title: 'Tarot & Intuitive Relationship Counselor',
    experience: '15+ Years Relationship Guidance',
    image: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/a-pythoness-woman-using-tarot-cards-to-predict-the-future-e1667956952465.jpg',
    bio: 'Eleanor marries ancient Vedic Ashtakoota matchmaking with archetypal tarot cards to heal emotional wounds and restore marital alignment.',
    specialties: ['Gun Milan Matchmaking', 'Couples Synastry', 'Emotional Reconnection'],
    rating: 4.9,
    readingsCount: '3,800+',
    serviceId: 'matchmaking'
  },
  {
    id: 'natasha-byrne',
    name: 'Natasha Byrne',
    title: 'Gemology & Planetary Remedial Specialist',
    experience: '16+ Years Remedial Jyotish',
    image: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/vintage-witch-with-elixir-in-hand-e1667958301661.jpg',
    bio: 'Certified Gemologist offering ethical, non-fear-based remedial recommendations, including unheated Jyotish gemstones, Rudraksha, and sacred Vedic mantras.',
    specialties: ['Natural Jyotish Gemstones', 'Kavach & Yantra Prescription', 'Chakra Balancing'],
    rating: 5.0,
    readingsCount: '2,400+',
    serviceId: 'gemstone-consult'
  },
  {
    id: 'sophia-hamilton',
    name: 'Sophia Hamilton',
    title: 'Numerology & Vastu Shastra Consultant',
    experience: '11+ Years Spatial Vibrations',
    image: 'https://kitnew.moxcreative.com/astrologia/wp-content/uploads/sites/12/2022/11/image-of-smiling-devious-young-witch-looking-at-camera-with-cunning-smirk-standing-over-white-e1667958264973.jpg',
    bio: 'Sophia aligns corporate workspaces, luxury estates, and personal brand name vibrations with magnetic universal abundance frequencies.',
    specialties: ['Vastu Space Alignment', 'Chaldean Numerology', 'Name Correction'],
    rating: 4.9,
    readingsCount: '2,100+',
    serviceId: 'kundli-deepdive'
  }
];

export default function TeamPage() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState<string>('kundli-deepdive');

  const handleBookWithMember = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setIsBookingOpen(true);
  };

  return (
    <div className="astro-theme bg-[#150F3D] text-white min-h-screen selection:bg-[#CC9E75] selection:text-[#150F3D] relative overflow-x-hidden font-['Josefin_Sans']">

      {/* Header */}
      <AstroHeader onOpenBooking={() => setIsBookingOpen(true)} activePage="team" />

      {/* =========================================================================
          1. HERO BANNER: TEAM & COUNCIL
          ========================================================================= */}
      <section className="relative pt-20 pb-16 px-4 sm:px-6 lg:px-8 text-center overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#2a1d63] via-[#150F3D] to-[#0d0926] -z-10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#CC9E75]/5 blur-3xl pointer-events-none -z-10" />

        <div className="max-w-4xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#CC9E75]/10 border border-[#CC9E75]/30 text-[#CC9E75] text-xs uppercase tracking-widest font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Senior Astrological Council</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-normal text-white font-['Berkshire_Swash'] tracking-tight">
            Team
          </h1>

          <p className="text-sm sm:text-base uppercase tracking-[0.22em] text-[#EFDAB7] font-semibold max-w-2xl mx-auto">
            Be Imagine, Be Artistic, and let’s Engage.
          </p>

          <p className="text-neutral-300 text-sm sm:text-base max-w-xl mx-auto font-light leading-relaxed pt-2">
            Meet the venerable practitioners, mathematicians, and spiritual masters guiding seekers under the sacred lineage of Matra Astrology.
          </p>
        </div>
      </section>

      {/* =========================================================================
          2. TEAM ROSTER GRID (6 Astrologers)
          ========================================================================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.id}
              className="bg-[#201A46] rounded-3xl overflow-hidden border border-white/10 hover:border-[#CC9E75]/50 transition-all duration-500 flex flex-col justify-between group shadow-xl hover:shadow-2xl hover:shadow-[#CC9E75]/10"
            >
              {/* Member Portrait */}
              <div className="relative aspect-[4/4.5] w-full overflow-hidden bg-[#150F3D]">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover object-center filter grayscale-[20%] contrast-110 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-700"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                
                {/* Subtle vignette overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#201A46] via-transparent to-transparent opacity-90" />

                {/* Rating Badge */}
                <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-[#150F3D]/90 backdrop-blur-md border border-[#CC9E75]/40 text-[#EFDAB7] text-xs font-bold flex items-center gap-1 shadow-lg">
                  <Star className="w-3.5 h-3.5 fill-[#CC9E75] text-[#CC9E75]" />
                  <span>{member.rating.toFixed(1)}</span>
                  <span className="text-neutral-400 font-normal">({member.readingsCount})</span>
                </div>

                {/* Experience Badge */}
                <div className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-[#CC9E75] text-[#150F3D] text-[10px] uppercase font-bold tracking-wider">
                  {member.experience}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-7 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <h3 className="text-2xl font-normal text-white font-['Berkshire_Swash'] group-hover:text-[#EFDAB7] transition-colors">
                    {member.name}
                  </h3>

                  {/* Gold divider separator */}
                  <div className="w-12 h-0.5 bg-[#CC9E75]/60 rounded-full" />

                  <p className="text-[#CC9E75] text-xs uppercase tracking-wider font-semibold">
                    {member.title}
                  </p>

                  <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed font-light">
                    {member.bio}
                  </p>

                  {/* Specialties Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {member.specialties.map((spec, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[11px] text-neutral-300"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Footer: Social & Book CTA */}
                <div className="pt-6 border-t border-white/10 flex items-center justify-between gap-3">
                  {/* Social icons */}
                  <div className="flex items-center gap-2">
                    <a href="#" className="w-7 h-7 rounded-full bg-white/5 hover:bg-[#CC9E75] hover:text-[#150F3D] flex items-center justify-center transition-all text-neutral-400">
                      <Facebook className="w-3.5 h-3.5" />
                    </a>
                    <a href="#" className="w-7 h-7 rounded-full bg-white/5 hover:bg-[#CC9E75] hover:text-[#150F3D] flex items-center justify-center transition-all text-neutral-400">
                      <Instagram className="w-3.5 h-3.5" />
                    </a>
                    <a href="#" className="w-7 h-7 rounded-full bg-white/5 hover:bg-[#CC9E75] hover:text-[#150F3D] flex items-center justify-center transition-all text-neutral-400">
                      <Twitter className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  {/* Book Button */}
                  <button
                    onClick={() => handleBookWithMember(member.serviceId)}
                    className="px-5 py-2 rounded-full bg-[#CC9E75] hover:bg-[#EFDAB7] text-[#150F3D] text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-md shadow-[#CC9E75]/20 flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Book Reading</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>

            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          3. WHY CONSULT OUR COUNCIL (4 Pillars)
          ========================================================================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/10">
        <div className="text-center space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#CC9E75]/10 border border-[#CC9E75]/30 text-[#CC9E75] text-xs uppercase tracking-widest font-semibold">
            <span>The Matra Standard</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal text-white font-['Berkshire_Swash']">
            Why Seek Counsel With Us
          </h2>
          <p className="text-neutral-300 text-sm sm:text-base max-w-xl mx-auto font-light">
            Every astrologer on our council undergoes rigorous vetting to preserve the sacred integrity of classical Jyotish.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-[#201A46] p-7 rounded-3xl border border-white/10 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#CC9E75]/10 border border-[#CC9E75]/30 flex items-center justify-center text-[#CC9E75]">
              <Award className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-normal text-white font-['Berkshire_Swash']">Classical Gurukul Lineage</h4>
            <p className="text-neutral-300 text-xs leading-relaxed font-light">
              Trained in authentic Parashara, Jaimini, and Bhrigu astrological traditions with mathematical rigor.
            </p>
          </div>

          <div className="bg-[#201A46] p-7 rounded-3xl border border-white/10 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#CC9E75]/10 border border-[#CC9E75]/30 flex items-center justify-center text-[#CC9E75]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-normal text-white font-['Berkshire_Swash']">100% Confidential</h4>
            <p className="text-neutral-300 text-xs leading-relaxed font-light">
              Your birth coordinates, recordings, and private questions are protected by strict non-disclosure ethics.
            </p>
          </div>

          <div className="bg-[#201A46] p-7 rounded-3xl border border-white/10 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#CC9E75]/10 border border-[#CC9E75]/30 flex items-center justify-center text-[#CC9E75]">
              <Users className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-normal text-white font-['Berkshire_Swash']">15,000+ Consultations</h4>
            <p className="text-neutral-300 text-xs leading-relaxed font-light">
              Decades of combined clinical astrology practice spanning seekers in over 42 nations worldwide.
            </p>
          </div>

          <div className="bg-[#201A46] p-7 rounded-3xl border border-white/10 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#CC9E75]/10 border border-[#CC9E75]/30 flex items-center justify-center text-[#CC9E75]">
              <Sparkles className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-normal text-white font-['Berkshire_Swash']">Ethical, Fear-Free</h4>
            <p className="text-neutral-300 text-xs leading-relaxed font-light">
              We never exploit celestial fears. Our readings empower your conscious free will with actionable remedies.
            </p>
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
        selectedServiceId={selectedServiceId}
      />

    </div>
  );
}
