'use client';
import React, { useState, useEffect } from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-sm border-b border-stone'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-8xl mx-auto px-6 md:px-10 h-[68px] flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <AppLogo
              size={30}
              text="FieldStream"
              className="text-sage"
            />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <a
              href="#professionals"
              className="text-[0.8125rem] font-medium tracking-wide uppercase text-graphite hover:text-sage transition-colors"
            >
              Our Network
            </a>
            <a
              href="#credentials"
              className="text-[0.8125rem] font-medium tracking-wide uppercase text-graphite hover:text-sage transition-colors"
            >
              Certifications
            </a>
            <a
              href="#roster"
              className="text-[0.8125rem] font-medium tracking-wide uppercase text-graphite hover:text-sage transition-colors"
            >
              Get Roster
            </a>
            <a href="#book" className="nav-cta">
              Schedule Assessment
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-[5px] p-2"
            aria-label="Toggle menu"
          >
            <span
              className={`block w-6 h-[1.5px] bg-sage transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[6.5px]' : ''}`}
            />
            <span
              className={`block w-4 h-[1.5px] bg-sage transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`}
            />
            <span
              className={`block w-6 h-[1.5px] bg-sage transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[6.5px]' : ''}`}
            />
          </button>
        </div>
      </header>
      {/* Mobile Menu Panel */}
      <div
        id="mobile-menu-panel"
        className={`fixed inset-y-0 right-0 w-[85vw] max-w-sm bg-white z-[60] flex flex-col justify-center px-10 shadow-2xl ${
          menuOpen ? 'open' : 'closed'
        }`}
      >
        <button
          onClick={() => setMenuOpen(false)}
          className="absolute top-6 right-6 text-graphite hover:text-sage transition-colors"
          aria-label="Close menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
        <nav className="flex flex-col gap-7">
          {['Our Network', 'Certifications', 'Get Roster']?.map((item) => (
            <a
              key={item}
              href={`#${item?.toLowerCase()?.replace(/\s+/g, '-')}`}
              onClick={() => setMenuOpen(false)}
              className="font-display text-2xl font-normal text-sage hover:text-sage-light transition-colors"
            >
              {item}
            </a>
          ))}
          <a
            href="#book"
            onClick={() => setMenuOpen(false)}
            className="nav-cta text-center mt-4"
          >
            Schedule Assessment
          </a>
        </nav>
      </div>
      {/* Mobile Overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-ink/25 z-[55] md:hidden"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </>
  );
}