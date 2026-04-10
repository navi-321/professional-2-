'use client';
import React, { useEffect, useRef, useState } from 'react';

const claimTypes = [
  { value: 'residential', label: 'Residential', icon: '🏠', sub: 'Home Property' },
  { value: 'commercial', label: 'Commercial', icon: '🏢', sub: 'Business' },
  { value: 'vehicle', label: 'Vehicle', icon: '🚗', sub: 'Auto/Equipment' },
  { value: 'emergency', label: 'Emergency', icon: '⚡', sub: 'Urgent Response' },
];

export default function BookingForm() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedClaim, setSelectedClaim] = useState('property');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((r, i) => {
              setTimeout(() => r.classList.add('visible'), i * 80);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock submit — backend integration point
    setSubmitted(true);
  };

  return (
    <section
      ref={sectionRef}
      id="book"
      className="bg-cream py-20 md:py-28"
    >
      <div className="max-w-8xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-0">

          {/* Left — context */}
          <div className="lg:col-span-5 lg:pr-12 lg:border-r border-stone">
            <span className="reveal section-label block mb-4">Schedule Assessment</span>
            <h2 className="reveal font-display text-[2rem] md:text-[2.75rem] font-normal text-sage leading-tight mb-6">
              Provide details about<br className="hidden md:block" /> your situation.
            </h2>
            <div className="reveal rule-accent mb-6" />
            <p className="reveal font-body text-[0.9375rem] text-graphite/75 leading-relaxed mb-10">
              Share what information you have available. We connect you with a certified professional in your area — typically within two hours during standard hours, and within four hours for emergency situations.
            </p>

            {/* Process steps */}
            <div className="reveal space-y-6">
              {[
                { step: '01', label: 'Submit your assessment request', desc: 'Property type, location, incident date, and relevant details.' },
                { step: '02', label: 'We match and confirm', desc: 'You receive specialist credentials and estimated arrival by email or phone.' },
                { step: '03', label: 'Professional arrives on-site', desc: 'Documentation delivered within 24 hours of assessment completion.' },
              ].map((s) => (
                <div key={s.step} className="flex gap-5">
                  <span className="font-display text-[1.375rem] font-normal text-pewter flex-shrink-0 w-8">{s.step}</span>
                  <div>
                    <p className="font-body text-[0.875rem] font-semibold text-sage mb-0.5">{s.label}</p>
                    <p className="font-body text-[0.8125rem] text-graphite/65">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <div className="lg:col-span-7 lg:pl-12">
            {submitted ? (
              <div className="reveal flex flex-col items-center justify-center py-20 text-center">
                <div className="w-14 h-14 bg-sage flex items-center justify-center mb-6 rounded-sm">
                  <svg width="26" height="26" viewBox="0 0 28 28" fill="none">
                    <path d="M5 14l6 6L23 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="font-display text-[1.75rem] font-normal text-sage mb-3">Request Submitted</h3>
                <p className="font-body text-[0.9375rem] text-graphite/75 max-w-sm">
                  We are coordinating your assessment now. Expect confirmation within 2 hours during standard business hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Claim Type */}
                <div className="reveal">
                  <label className="section-label block mb-4">Assessment Type</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {claimTypes.map((ct) => (
                      <label key={ct.value} className="claim-option cursor-pointer">
                        <input
                          type="radio"
                          name="claimType"
                          value={ct.value}
                          checked={selectedClaim === ct.value}
                          onChange={() => setSelectedClaim(ct.value)}
                        />
                        <div className="option-box">
                          <span className="text-xl">{ct.icon}</span>
                          <span>{ct.label}</span>
                          <span className="text-[0.625rem] font-normal normal-case tracking-normal opacity-60">{ct.sub}</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Zip + Loss Date row */}
                <div className="reveal grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="section-label block mb-2">Location ZIP Code</label>
                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={5}
                      placeholder="e.g. 75201"
                      className="form-input"
                      required
                    />
                  </div>
                  <div>
                    <label className="section-label block mb-2">Date of Incident</label>
                    <input
                      type="date"
                      className="form-input"
                      required
                    />
                  </div>
                </div>

                {/* Contact row */}
                <div className="reveal grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="section-label block mb-2">Your Name</label>
                    <input
                      type="text"
                      placeholder="Full name"
                      className="form-input"
                      required
                    />
                  </div>
                  <div>
                    <label className="section-label block mb-2">Phone or Email</label>
                    <input
                      type="text"
                      placeholder="Best way to reach you"
                      className="form-input"
                      required
                    />
                  </div>
                </div>

                {/* Scope notes */}
                <div className="reveal">
                  <label className="section-label block mb-2">Additional Details</label>
                  <textarea
                    rows={4}
                    placeholder="Describe the situation — property type, visible conditions, access information, reference numbers if available..."
                    className="form-input resize-none"
                  />
                </div>

                {/* Submit */}
                <div className="reveal">
                  <button type="submit" className="btn-primary w-full justify-center text-center py-4">
                    Submit Assessment Request
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <p className="font-body text-[0.75rem] text-pewter mt-3 text-center">
                    No obligation. We confirm specialist availability before finalizing dispatch.
                  </p>
                </div>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}