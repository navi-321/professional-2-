'use client';
import React, { useEffect, useRef } from 'react';

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef?.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((r, i) => {
              setTimeout(() => r.classList.add('visible'), i * 100);
            });
          }
        });
      },
      { threshold: 0.12 }
    );
    observer?.observe(el);
    return () => observer?.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="min-h-screen bg-cream flex flex-col justify-center pt-[68px] relative overflow-hidden"
    >
      {/* Subtle vertical lines — refined texture */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="max-w-8xl mx-auto h-full grid grid-cols-12 px-6 md:px-10">
          {Array.from({ length: 12 })?.map((_, i) => (
            <div key={i} className="border-r border-stone/50 h-full" />
          ))}
        </div>
      </div>
      <div className="max-w-8xl mx-auto px-6 md:px-10 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 min-h-[calc(100vh-68px)] items-center">

          {/* Main Pull Quote — 8 cols */}
          <div className="lg:col-span-8 py-20 lg:py-0 lg:pr-16 lg:border-r border-stone">
            <div className="reveal">
              <span className="section-label block mb-7">
                Property Assessment Services · Established 2011
              </span>
            </div>

            <blockquote className="reveal reveal-delay-1">
              <p className="pull-quote mb-8">
                "When the flooding hit, I needed someone on the ground within hours. Their team arrived before sunrise and had preliminary documentation ready by noon."
              </p>
            </blockquote>

            <div className="reveal reveal-delay-2 flex items-center gap-5 mb-12">
              <div className="rule-accent" />
              <div>
                <p className="font-body text-[0.8125rem] font-semibold tracking-wide uppercase text-sage">
                  Marcus Chen
                </p>
                <p className="font-body text-[0.75rem] tracking-wide uppercase text-pewter mt-0.5">
                  Risk Manager · Pacific Commercial Holdings
                </p>
              </div>
            </div>

            <div className="reveal reveal-delay-3 flex flex-col sm:flex-row gap-4">
              <a href="#book" className="btn-primary">
                Schedule Assessment
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a href="#professionals" className="btn-secondary">
                View Our Network
              </a>
            </div>
          </div>

          {/* Side Stats Panel — 4 cols */}
          <div className="lg:col-span-4 lg:pl-12 pb-20 lg:py-0">
            <div className="flex flex-col gap-7">
              {[
                { label: 'Certified Professionals', value: '160+', note: 'Licensed across all states' },
                { label: 'Average Response Time', value: '16 hrs', note: 'Emergency dispatch protocol' },
                { label: 'Assessments Completed', value: '$2.8B', note: 'Total property value evaluated' },
                { label: 'Partner Organizations', value: '71', note: 'Insurance & commercial firms' },
              ]?.map((stat, i) => (
                <div
                  key={stat?.label}
                  className={`reveal reveal-delay-${Math.min(i + 1, 4)} border-b border-stone pb-6`}
                >
                  <p className="section-label mb-2">{stat?.label}</p>
                  <p className="stat-number text-[2.25rem] md:text-[2.75rem]">{stat?.value}</p>
                  <p className="font-body text-xs text-pewter mt-1">{stat?.note}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
      {/* Bottom rule */}
      <div className="absolute bottom-0 left-0 right-0 rule" />
    </section>
  );
}