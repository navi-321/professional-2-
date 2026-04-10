'use client';
import React, { useEffect, useRef } from 'react';

const credentials = [
  {
    category: 'Field Licensing',
    items: [
      'All-Jurisdiction Assessment Authority — nationwide',
      'State-Specific Inspector Approval (where required)',
      'Qualified Independent Evaluator Status',
      'Commercial Fleet & Machinery Appraisal License',
    ],
  },
  {
    category: 'Specialized Training',
    items: [
      'HAAG Engineering Roof & Siding Certification',
      'Xactimate 28/28XM — Expert Proficiency',
      'IICRC Applied Structural Drying & Restoration',
      'NFIP / FEMA Flood Documentation Specialist',
    ],
  },
  {
    category: 'Professional Designations',
    items: [
      'AIC — Claims Administration Credential (IIA)',
      'CPCU — Property Risk Management Charter',
      'Certified Catastrophe Loss Evaluator',
      'Advanced Vehicle Damage Assessment',
    ],
  },
  {
    category: 'Operational Standards',
    items: [
      'Full background checks — refreshed annually',
      'E&O protection active on all assignments',
      'Endorsed by established insurance carriers',
      'Extended field probation for new recruits',
    ],
  },
];

export default function CredentialsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef?.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((r, i) => {
              setTimeout(() => r.classList.add('visible'), i * 70);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    observer?.observe(el);
    return () => observer?.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="credentials"
      className="bg-white py-20 md:py-28 border-y border-stone"
    >
      <div className="max-w-8xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-0">

          {/* Left — section intro */}
          <div className="lg:col-span-4 lg:pr-12 lg:border-r border-stone">
            <span className="reveal section-label block mb-4">Certification & Oversight</span>
            <h2 className="reveal font-display text-[2rem] md:text-[2.5rem] font-normal text-sage leading-tight mb-6">
              Verified qualifications for every deployment.
            </h2>
            <div className="reveal rule-accent mb-6" />
            <p className="reveal font-body text-[0.9375rem] text-graphite/75 leading-relaxed mb-8">
              Specialists in our network maintain active licensure across all operating regions, carry comprehensive professional coverage, and complete a thorough onboarding review period. We recruit through direct invitation only.
            </p>
            <div className="reveal flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 flex items-center justify-center bg-sage text-white text-xs font-medium rounded-sm">✓</span>
                <span className="font-body text-sm text-graphite">Insurance coverage verified each deployment</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 flex items-center justify-center bg-sage text-white text-xs font-medium rounded-sm">✓</span>
                <span className="font-body text-sm text-graphite">Client references furnished upon inquiry</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 flex items-center justify-center bg-sage text-white text-xs font-medium rounded-sm">✓</span>
                <span className="font-body text-sm text-graphite">Authorization checked prior to site arrival</span>
              </div>
            </div>
          </div>

          {/* Right — credential grid */}
          <div className="lg:col-span-8 lg:pl-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {credentials?.map((group, i) => (
                <div key={group?.category} className={`reveal reveal-delay-${Math.min(i + 1, 4)}`}>
                  <h3 className="font-body text-[0.75rem] font-semibold tracking-wide uppercase text-sage mb-4">
                    {group?.category}
                  </h3>
                  <ul className="space-y-3">
                    {group?.items?.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="w-1 h-1 rounded-full bg-pewter mt-2 flex-shrink-0" />
                        <span className="font-body text-[0.875rem] text-graphite/80 leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}