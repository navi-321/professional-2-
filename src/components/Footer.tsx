import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Footer() {
  return (
    <footer className="border-t border-stone bg-white py-14 px-6 md:px-10">
      <div className="max-w-8xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
        {/* Left: Logo + tagline */}
        <div className="flex flex-col gap-2">
          <AppLogo size={26} text="FieldStream" className="text-sage" />
          <p className="text-[0.8125rem] text-pewter font-body mt-1 max-w-xs">
            Certified professionals, dispatched with precision.
          </p>
        </div>

        {/* Right: Links + copyright */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-10">
          <nav className="flex flex-wrap gap-6 md:gap-8">
            {[
              { label: 'Our Network', href: '#professionals' },
              { label: 'Schedule Now', href: '#book' },
              { label: 'Get Directory', href: '#roster' },
              { label: 'Privacy', href: '#' },
              { label: 'Terms', href: '#' },
            ]?.map((link) => (
              <a
                key={link?.label}
                href={link?.href}
                className="text-[0.875rem] font-medium text-pewter hover:text-sage transition-colors"
              >
                {link?.label}
              </a>
            ))}
          </nav>
          <span className="text-[0.8125rem] text-pewter whitespace-nowrap">
            © 2026 FieldStream
          </span>
        </div>
      </div>
    </footer>
  );
}