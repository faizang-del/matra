import type { Metadata } from 'next';
import HeroSlider from '@/components/HeroSlider';
import FeaturesBar from '@/components/FeaturesBar';
import ProductShop from '@/components/ProductShop';
import AboutSection from '@/components/AboutSection';
import ProcessSection from '@/components/ProcessSection';
import ServicesSection from '@/components/ServicesSection';
import NewsletterSection from '@/components/NewsletterSection';
import ContactSection from '@/components/ContactSection';
import Link from 'next/link';
import { ArrowLeft, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Mātra Foods | Healthy Vegetarian Living | Single-Origin Staples',
  description:
    'Mātra Foods – Made Fresh to Order Classic Salted Makhana from Bihar, single-origin Bodinayakanur Fresh Green Elaichi, and ceremonial cardamom garlands. 100% natural with homely ingredients and zero artificial flavours.',
};

export default function MatraFoodsPage() {
  return (
    <div className="space-y-0">
      {/* Top Breadcrumb / Return to Portal Banner */}
      <div className="bg-agri-dark text-white text-xs py-2 px-4 sm:px-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-agri-mint hover:text-agri-gold transition-colors font-bold uppercase tracking-wider"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>← MATRA Ventures Portal</span>
          </Link>
          <div className="flex items-center gap-1.5 text-[11px] text-emerald-200/80">
            <Sparkles className="w-3 h-3 text-agri-gold" />
            <span>A Venture of MATRA Ventures Private Limited</span>
          </div>
        </div>
      </div>

      {/* 1. Hero Banner Slider – Pure Single-Origin Sourcing & Heritage */}
      <HeroSlider />

      {/* 2. Four Pillars Feature Bar (floating over hero bottom) */}
      <FeaturesBar />

      {/* 3. MATRA Foods – Healthy Vegetarian Living (Makhana, Elaichi, Garlands) */}
      <ProductShop showCatalogLink />

      {/* 4. 4-Step Sourcing & Fresh Roasting Journey */}
      <ProcessSection />

      {/* 5. About MATRA – A Calmer Way of Living */}
      <AboutSection />

      {/* 6. Farming, Purity & Quality Testing Specialties */}
      <ServicesSection />

      {/* 7. Newsletter & Community Voucher Box */}
      <NewsletterSection />

      {/* 8. Direct Contact & Sourcing Inquiries */}
      <ContactSection />
    </div>
  );
}
