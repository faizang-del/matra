import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Mātra | A Calmer Way of Living | MATRA Ventures Private Limited',
  description:
    'MATRA Ventures Private Limited – A Calmer Way of Living. Operating Mātra Foods, Mātra Digital, Mātra Astro, Mātra Consultants, and Mātra Home Services.',
};

export default function HomePage() {
  const projects = [
    {
      id: 'foods',
      title: 'Mātra Foods',
      subtitle: 'Healthy Vegetarian Living',
      href: '/foods',
      external: false,
      icon: (
        // Leaf Icon
        <svg
          className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-[#4ade80] stroke-current"
          viewBox="0 0 24 24"
          fill="none"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
          <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
        </svg>
      ),
    },
    {
      id: 'digital',
      title: 'Mātra Digital',
      subtitle: 'Apps & Digital Solutions',
      icon: (
        // Smartphone Icon
        <svg
          className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-[#4ade80] stroke-current"
          viewBox="0 0 24 24"
          fill="none"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
          <path d="M12 18h.01" />
        </svg>
      ),
    },
    {
      id: 'astro',
      title: 'Mātra Astrology',
      subtitle: 'Astrology & Consultations',
      href: '/astro',
      icon: (
        // Crescent Moon with 3 Stars Icon
        <svg
          className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-[#4ade80] stroke-current"
          viewBox="0 0 24 24"
          fill="none"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
          <path d="M19 3v4" />
          <path d="M21 5h-4" />
        </svg>
      ),
    },
    {
      id: 'consultants',
      title: 'Mātra Consultants',
      subtitle: 'Business & Advisory',
      icon: (
        // Briefcase Icon
        <svg
          className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-[#4ade80] stroke-current"
          viewBox="0 0 24 24"
          fill="none"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
          <rect width="20" height="14" x="2" y="6" rx="2" />
        </svg>
      ),
    },
    {
      id: 'home-services',
      title: 'Mātra Home Services',
      subtitle: 'Home Repair & Maintenance',
      icon: (
        // House with Wrench Icon
        <svg
          className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-[#4ade80] stroke-current"
          viewBox="0 0 24 24"
          fill="none"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <path d="M14.7 10.7a2.5 2.5 0 0 0-3.4 3.4l2 2a.5.5 0 0 0 .7 0l1.4-1.4a.5.5 0 0 0 0-.7l-2-2a2.5 2.5 0 0 0 1.3-1.3z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="fixed inset-0 w-screen h-screen max-h-screen bg-[#000000] text-white flex flex-col justify-between py-1.5 sm:py-3 md:py-4 px-3 sm:px-6 md:px-8 overflow-hidden z-30 selection:bg-emerald-500 selection:text-black">
      {/* Top Header Section: Logo, Tagline, Divider, Company Name */}
      <header className="max-w-3xl mx-auto w-full flex flex-col items-center text-center flex-shrink-0 pt-0.5 sm:pt-1">
        {/* Brand Logo: Green Mātra with Gold Macron Bar */}
        <div className="flex flex-col items-center select-none">
          <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[#48a169] flex items-center justify-center font-heading">
            <span>M</span>
            <span className="relative inline-block">
              {/* Gold Macron bar above 'a' */}
              <span className="absolute -top-0.5 sm:-top-1 left-1/2 -translate-x-1/2 w-2.5 sm:w-4 h-0.5 sm:h-1 bg-[#d4a373] rounded-full" />
              <span>a</span>
            </span>
            <span>tra</span>
          </div>

          {/* Golden Tagline */}
          <div className="text-[9px] sm:text-[11px] md:text-xs font-extrabold tracking-[0.22em] sm:tracking-[0.26em] text-[#d4a373] uppercase mt-0.5 font-heading">
            A CALMER WAY OF LIVING
          </div>
        </div>

        {/* Thin Horizontal Divider Line */}
        <div className="w-full max-w-2xl my-1.5 sm:my-2 border-t border-neutral-800" />

        {/* Parent Company Name */}
        <h2 className="text-xs sm:text-sm text-white/90 font-medium tracking-wide">
          MATRA Ventures Private Limited
        </h2>
      </header>

      {/* Main 5-Projects Symmetrical Grid - Perfectly Centered in Viewport */}
      <main className="flex-1 flex flex-col justify-center max-w-3xl mx-auto w-full my-auto py-0 sm:py-1">
        {/* Row 1 & 2: 2-Column Grid (Foods & Astro on Left, Digital & Consultants on Right) */}
        <div className="grid grid-cols-2 gap-x-4 sm:gap-x-12 md:gap-x-16 lg:gap-x-24 gap-y-3 sm:gap-y-4 md:gap-y-5">
          {/* Top Left: Mātra Foods (Active Website) */}
          <div className="flex flex-col items-center text-center space-y-0.5 sm:space-y-1 group">
            <div className="transition-transform duration-300 group-hover:scale-110">
              {projects[0].icon}
            </div>
            <h3 className="text-xs sm:text-sm md:text-base font-bold text-white tracking-wide">
              {projects[0].title}
            </h3>
            <p className="text-[10px] sm:text-xs text-neutral-400 font-normal leading-tight">
              {projects[0].subtitle}
            </p>
            <div className="pt-0.5 sm:pt-1">
              <Link
                href={projects[0].href || '/foods'}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-4 py-0.5 sm:px-5 sm:py-1 rounded-full border border-[#4ade80]/80 text-[#4ade80] hover:text-black hover:bg-[#4ade80] font-bold text-[9px] sm:text-[11px] uppercase tracking-wider transition-all duration-200 shadow-sm hover:shadow-[0_0_15px_rgba(74,222,128,0.4)] active:scale-95"
              >
                <span>Visit</span>
                <ArrowUpRight className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
              </Link>
            </div>
          </div>

          {/* Top Right: Mātra Digital */}
          <div className="flex flex-col items-center text-center space-y-0.5 sm:space-y-1 group">
            <div className="transition-transform duration-300 group-hover:scale-110">
              {projects[1].icon}
            </div>
            <h3 className="text-xs sm:text-sm md:text-base font-bold text-white tracking-wide">
              {projects[1].title}
            </h3>
            <p className="text-[10px] sm:text-xs text-neutral-400 font-normal leading-tight">
              {projects[1].subtitle}
            </p>
          </div>

          {/* Mid Left: Mātra Astro (Active Website) */}
          <div className="flex flex-col items-center text-center space-y-0.5 sm:space-y-1 group">
            <div className="transition-transform duration-300 group-hover:scale-110">
              {projects[2].icon}
            </div>
            <h3 className="text-xs sm:text-sm md:text-base font-bold text-white tracking-wide">
              {projects[2].title}
            </h3>
            <p className="text-[10px] sm:text-xs text-neutral-400 font-normal leading-tight">
              {projects[2].subtitle}
            </p>
            <div className="pt-0.5 sm:pt-1">
              <Link
                href={projects[2].href || '/astro'}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-4 py-0.5 sm:px-5 sm:py-1 rounded-full border border-[#4ade80]/80 text-[#4ade80] hover:text-black hover:bg-[#4ade80] font-bold text-[9px] sm:text-[11px] uppercase tracking-wider transition-all duration-200 shadow-sm hover:shadow-[0_0_15px_rgba(74,222,128,0.4)] active:scale-95"
              >
                <span>Visit</span>
                <ArrowUpRight className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
              </Link>
            </div>
          </div>

          {/* Mid Right: Mātra Consultants */}
          <div className="flex flex-col items-center text-center space-y-0.5 sm:space-y-1 group">
            <div className="transition-transform duration-300 group-hover:scale-110">
              {projects[3].icon}
            </div>
            <h3 className="text-xs sm:text-sm md:text-base font-bold text-white tracking-wide">
              {projects[3].title}
            </h3>
            <p className="text-[10px] sm:text-xs text-neutral-400 font-normal leading-tight">
              {projects[3].subtitle}
            </p>
          </div>
        </div>

        {/* Row 3: Bottom Centered: Mātra Home Services */}
        <div className="mt-2 sm:mt-3 md:mt-4 flex flex-col items-center text-center space-y-0.5 sm:space-y-1 max-w-xs mx-auto group">
          <div className="transition-transform duration-300 group-hover:scale-110">
            {projects[4].icon}
          </div>
          <h3 className="text-xs sm:text-sm md:text-base font-bold text-white tracking-wide">
            {projects[4].title}
          </h3>
          <p className="text-[10px] sm:text-xs text-neutral-400 font-normal leading-tight">
            {projects[4].subtitle}
          </p>
        </div>
      </main>

      {/* Subtle Bottom Footer */}
      <footer className="text-center text-[9px] sm:text-[10px] text-neutral-500 py-0.5 flex-shrink-0">
        <p>© {new Date().getFullYear()} MATRA Ventures Private Limited. All rights reserved.</p>
      </footer>
    </div>
  );
}
