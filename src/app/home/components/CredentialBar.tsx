'use client';
import React from 'react';

const credentials = [
  'HAAG Engineering Certified',
  'Associate in Claims (AIC)',
  'Certified Property Adjuster',
  'IICRC Water Restoration',
  'Xactimate Level 2 Certified',
  'Multi-State Licensed',
  'NFIP Flood Specialist',
  'Large Loss Certified',
  'Commercial Property Expert',
  'Wind & Hail Certified',
  'Contents Valuation Specialist',
  'Structural Assessment',
  'Fire & Smoke Damage',
  'Auto Physical Damage',
  'Mold Assessment Certified',
];

export default function CredentialBar() {
  return (
    <div className="bg-white border-y border-stone py-4 relative z-10">
      <div className="marquee-track">
        {[0, 1]?.map((clone) => (
          <div key={clone} className="marquee-content gap-10" aria-hidden={clone === 1}>
            {credentials?.map((cred, i) => (
              <span
                key={`${clone}-${i}`}
                className="text-[0.6875rem] font-semibold tracking-wide uppercase text-pewter flex items-center gap-3 whitespace-nowrap"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-sage inline-block flex-shrink-0" />
                {cred}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}