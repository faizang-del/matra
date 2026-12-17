'use client';

import React, { useEffect } from 'react';

export default function MatraAstroPage() {
  useEffect(() => {
    document.body.classList.add('astro-page');
    return () => {
      document.body.classList.remove('astro-page');
    };
  }, []);

  return (
    <div
      className="min-h-screen flex flex-col bg-[#fffaf3] text-[#38264d] leading-[1.6]"
      style={{ fontFamily: '"Comic Sans MS", "Comic Sans", "Comic Neue", cursive, sans-serif' }}
    >
      {/* Header Navigation */}
      <header className="bg-[#45245f] text-white px-[8%] py-[20px] flex justify-between items-center flex-wrap max-[600px]:justify-center max-[600px]:text-center">
        <div className="text-[30px] font-bold tracking-[3px]">MATRA</div>
        <nav className="max-[600px]:mt-[15px] max-[600px]:w-full">
          <a
            href="#home"
            className="text-white no-underline ml-[22px] text-[15px] hover:opacity-85 transition-opacity max-[600px]:m-[7px] max-[600px]:inline-block"
          >
            Home
          </a>
          <a
            href="#services"
            className="text-white no-underline ml-[22px] text-[15px] hover:opacity-85 transition-opacity max-[600px]:m-[7px] max-[600px]:inline-block"
          >
            Services
          </a>
          <a
            href="#pricing"
            className="text-white no-underline ml-[22px] text-[15px] hover:opacity-85 transition-opacity max-[600px]:m-[7px] max-[600px]:inline-block"
          >
            Pricing
          </a>
          <a
            href="#contact"
            className="text-white no-underline ml-[22px] text-[15px] hover:opacity-85 transition-opacity max-[600px]:m-[7px] max-[600px]:inline-block"
          >
            Contact
          </a>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section */}
        <div
          id="home"
          className="text-center py-[85px] px-[20px]"
          style={{ background: 'linear-gradient(135deg, #f8e8d0, #eadcf5)' }}
        >
          <h1 className="text-[42px] max-[600px]:text-[32px] font-bold mb-[15px] text-[#45245f]">
            Discover Your Path with MATRA
          </h1>
          <p className="text-[19px] max-w-[650px] mx-auto mb-[25px]">
            Explore personalised astrology guidance.
            Get clarity on your questions through individual
            astrology consultation sessions.
          </p>

          <a
            href="https://wa.me/918217565228?text=Hello%20MATRA%2C%20I%20am%20interested%20in%20a%20personalised%20astrology%20consultation."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#25a85a] hover:bg-[#1f914d] text-white py-[13px] px-[28px] rounded-[30px] no-underline font-bold m-[8px] transition-colors"
          >
            Book Your Session
          </a>
        </div>

        {/* Services Section */}
        <section id="services" className="py-[60px] px-[8%] max-[600px]:py-[45px] max-[600px]:px-[6%] text-center">
          <h2 className="text-[30px] font-bold text-[#45245f] mb-[20px]">
            Our Astrology Services
          </h2>
          <p>Personalised guidance for the questions that matter to you.</p>

          <div className="flex justify-center flex-wrap gap-[20px] mt-[30px]">
            <div className="bg-white p-[28px] rounded-[15px] w-[260px] shadow-[0_4px_15px_rgba(0,0,0,0.07)]">
              <h3 className="text-[#75479a] font-bold text-[1.17em] mb-[10px]">
                🔮 Personalised Astrology
              </h3>
              <p>Individual astrology consultation to explore your specific questions.</p>
            </div>

            <div className="bg-white p-[28px] rounded-[15px] w-[260px] shadow-[0_4px_15px_rgba(0,0,0,0.07)]">
              <h3 className="text-[#75479a] font-bold text-[1.17em] mb-[10px]">
                ✨ Life Guidance
              </h3>
              <p>Seek astrological perspectives on personal decisions and life matters.</p>
            </div>

            <div className="bg-white p-[28px] rounded-[15px] w-[260px] shadow-[0_4px_15px_rgba(0,0,0,0.07)]">
              <h3 className="text-[#75479a] font-bold text-[1.17em] mb-[10px]">
                🌙 One-to-One Sessions
              </h3>
              <p>Direct interaction through WhatsApp for personalised consultation.</p>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section
          id="pricing"
          className="bg-[#f0e5f7] py-[60px] px-[8%] max-[600px]:py-[45px] max-[600px]:px-[6%] text-center"
        >
          <h2 className="text-[30px] font-bold text-[#45245f] mb-[20px]">
            Simple &amp; Transparent Pricing
          </h2>

          <div className="bg-white max-w-[400px] mx-auto my-[25px] p-[35px] rounded-[18px] shadow-[0_5px_20px_rgba(0,0,0,0.08)]">
            <h3 className="font-bold text-[1.17em] mb-[10px]">
              Personalised Astrology Session
            </h3>
            <div className="text-[45px] font-bold text-[#45245f]">₹500</div>
            <p className="my-[10px]">One Question</p>
            <p className="my-[10px]">5 Minutes Consultation</p>
            <p className="my-[10px]">Personalised Guidance</p>

            <a
              href="https://wa.me/918217565228?text=Hello%20MATRA%2C%20I%20would%20like%20to%20book%20a%20five-minute%20astrology%20session."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#25a85a] hover:bg-[#1f914d] text-white py-[13px] px-[28px] rounded-[30px] no-underline font-bold m-[8px] transition-colors"
            >
              Book Now
            </a>
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="bg-[#fff4e6] py-[60px] px-[8%] max-[600px]:py-[45px] max-[600px]:px-[6%] text-center"
        >
          <h2 className="text-[30px] font-bold text-[#45245f] mb-[20px]">
            Get in Touch
          </h2>
          <p>Have a question? Connect with MATRA on WhatsApp.</p>

          <p className="text-[22px] my-[15px]">
            WhatsApp: +91 82175 65228
          </p>

          <a
            href="https://wa.me/918217565228"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#25a85a] hover:bg-[#1f914d] text-white py-[13px] px-[28px] rounded-[30px] no-underline font-bold m-[8px] transition-colors"
          >
            Chat on WhatsApp
          </a>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#45245f] text-white text-center p-[25px] text-[14px]">
        <p>© 2026 MATRA Astrology. All Rights Reserved.</p>
        <p>Personalised Astrology Consultation</p>
      </footer>
    </div>
  );
}
