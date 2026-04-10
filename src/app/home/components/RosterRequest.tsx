'use client';
import React, { useEffect, useRef, useState } from 'react';

export default function RosterRequest() {
  const sectionRef = useRef<HTMLElement>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((r, i) => {
              setTimeout(() => r.classList.add('visible'), i * 90);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      ref={sectionRef}
      id="roster"
      className="roster-banner py-16 md:py-20"
    >
      <div className="max-w-8xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-0 items-center">

          {/* Left copy */}
          <div className="lg:col-span-6 lg:pr-16">
            <span className="reveal section-label block mb-4">For Organizations</span>
            <h2 className="reveal font-display text-[1.75rem] md:text-[2.25rem] font-normal text-sage leading-tight mb-5">
              Receive our complete specialist directory for review.
            </h2>
            <div className="reveal rule-accent mb-5" />
            <p className="reveal font-body text-[0.9375rem] text-graphite/75 leading-relaxed">
              Risk managers and partners who prefer to evaluate credentials, geographic coverage, and expertise areas before establishing a relationship — we will provide the full directory within one business day. No mandatory consultation required.
            </p>
          </div>

          {/* Right form */}
          <div className="lg:col-span-6 lg:pl-16 lg:border-l border-mist">
            {submitted ? (
              <div className="reveal flex items-center gap-5">
                <div className="w-11 h-11 bg-sage flex items-center justify-center flex-shrink-0 rounded-sm">
                  <svg width="20" height="20" viewBox="0 0 22 22" fill="none">
                    <path d="M4 11l5 5L18 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div>
                  <p className="font-body font-semibold text-sage text-[0.9375rem]">Directory sent.</p>
                  <p className="font-body text-[0.875rem] text-graphite/65">Please check your inbox within one business day.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="reveal grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="section-label block mb-2">Your Name</label>
                    <input type="text" placeholder="Full name" className="form-input" required />
                  </div>
                  <div>
                    <label className="section-label block mb-2">Organization</label>
                    <input type="text" placeholder="Company name" className="form-input" required />
                  </div>
                </div>
                <div className="reveal">
                  <label className="section-label block mb-2">Business Email</label>
                  <input type="email" placeholder="you@company.com" className="form-input" required />
                </div>
                <div className="reveal">
                  <label className="section-label block mb-2">Coverage Areas of Interest</label>
                  <input type="text" placeholder="e.g. TX, FL, CA — or All States" className="form-input" />
                </div>
                <div className="reveal pt-2">
                  <button type="submit" className="btn-secondary w-full justify-center">
                    Request Directory
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}