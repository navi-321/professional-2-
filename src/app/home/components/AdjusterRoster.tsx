'use client';
import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

interface Professional {
  name: string;
  title: string;
  location: string;
  yearsExp: number;
  specialties: string[];
  bio: string;
  licenses: string[];
  imageUrl: string;
  availability: 'Available' | 'On Assignment' | 'Emergency Deploy';
}

const professionals: Professional[] = [
{
  name: 'Jonathan Reeves',
  title: 'Senior Field Assessor',
  location: 'Austin, TX',
  yearsExp: 17,
  specialties: ['Storm Damage', 'Commercial Loss', 'Structural'],
  bio: 'Seventeen years evaluating damage across the Great Plains and Gulf Coast. Jonathan has led assessments through major weather events since 2008, holding licenses in 26 jurisdictions.',
  licenses: ['TX', 'OK', 'LA', 'AR', 'MS', '+21'],
  imageUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=500&fit=crop",
  availability: 'Available'
},
{
  name: 'Elena Vasquez',
  title: 'Water Damage Specialist',
  location: 'Miami, FL',
  yearsExp: 11,
  specialties: ['Flood Assessment', 'Moisture Mapping', 'Mold Protocol'],
  bio: 'IICRC-certified with specialized training in coastal flood patterns. Elena has documented over 1,800 water loss events across Florida and the Southeast, from burst pipes to hurricane surge.',
  licenses: ['FL', 'GA', 'SC', 'NC', 'AL'],
  imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=500&fit=crop",
  availability: 'Available'
},
{
  name: 'David Park',
  title: 'Fire Loss Evaluator',
  location: 'Denver, CO',
  yearsExp: 13,
  specialties: ['Fire Damage', 'Smoke Analysis', 'Contents Inventory'],
  bio: 'Thirteen years assessing fire losses from residential incidents to complex industrial events. David combines technical documentation skills with expedited workflow protocols that reduce processing time.',
  licenses: ['CO', 'AZ', 'NM', 'UT', 'WY', 'MT'],
  imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop",
  availability: 'On Assignment'
},
{
  name: 'Sarah Mitchell',
  title: 'Commercial Assessment Lead',
  location: 'Seattle, WA',
  yearsExp: 9,
  specialties: ['Business Property', 'Interruption Analysis', 'Liability Review'],
  bio: 'Sarah focuses on intricate commercial scenarios — manufacturing facilities, retail chains, and mixed-use developments. She has served as a technical consultant in arbitration proceedings.',
  licenses: ['WA', 'OR', 'CA', 'ID', 'NV', 'AK'],
  imageUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=500&fit=crop",
  availability: 'Available'
},
{
  name: 'Robert Henderson',
  title: 'Emergency Response Coordinator',
  location: 'Atlanta, GA',
  yearsExp: 21,
  specialties: ['CAT Deployment', 'Structural Engineering', 'Major Loss'],
  bio: 'Two decades coordinating rapid deployment into disaster zones following event declaration. Robert has overseen teams of thirty-plus assessors managing simultaneous regional events.',
  licenses: ['GA', 'TN', 'KY', 'NC', 'SC', 'VA', '+9'],
  imageUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=500&fit=crop",
  availability: 'Available'
},
{
  name: 'Aisha Johnson',
  title: 'Auto & Equipment Specialist',
  location: 'Detroit, MI',
  yearsExp: 7,
  specialties: ['Vehicle Damage', 'Heavy Equipment', 'Total Loss'],
  bio: 'Aisha brings manufacturer-certified training to field assessments, covering everything from passenger vehicles to specialized machinery. Her valuation methodology is referenced by multiple regional firms.',
  licenses: ['MI', 'OH', 'IN', 'IL', 'WI', 'MN'],
  imageUrl: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&h=500&fit=crop",
  availability: 'Emergency Deploy'
}];

const availabilityStyle: Record<string, string> = {
  'Available': 'bg-green-50 text-green-700 border-green-200',
  'On Assignment': 'bg-orange-50 text-orange-700 border-orange-200',
  'Emergency Deploy': 'bg-sage text-white border-sage'
};

const midTestimonials = [
{
  quote: "The preliminary assessment arrived in under 30 hours. That speed let us start remediation immediately and saved us weeks of downtime.",
  name: 'Jennifer Walsh',
  role: 'Facilities Director',
  company: 'Walsh Property Management · Chicago, IL'
},
{
  quote: "I needed documentation for a complex multi-unit claim. Their specialist had everything catalogued within two days — photos, measurements, and preliminary valuations.",
  name: 'Michael Torres',
  role: 'Insurance Broker',
  company: 'Torres & Associates · Phoenix, AZ'
}];

export default function AdjusterRoster() {
  const sectionRef = useRef<HTMLElement>(null);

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
      { threshold: 0.06, rootMargin: '0px 0px -50px 0px' }
    );
    el.querySelectorAll('[data-observe]').forEach((child) => observer.observe(child));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="professionals"
      className="bg-cream py-20 md:py-28">
      
      <div className="max-w-8xl mx-auto px-6 md:px-10">

        {/* Section Header */}
        <div data-observe className="mb-14 md:mb-18 max-w-2xl">
          <span className="reveal section-label block mb-4">Our Network</span>
          <h2 className="reveal font-display text-[2rem] md:text-[2.75rem] font-normal text-sage leading-tight mb-5">
            Professionals who arrive prepared and documented.
          </h2>
          <div className="reveal rule-accent mb-5" />
          <p className="reveal font-body text-[0.9375rem] text-graphite/75 leading-relaxed">
            Every specialist in our network maintains active licensure, verified credentials, and a documented history of fieldwork. Direct assignment — no third-party outsourcing.
          </p>
        </div>

        {/* Professional Grid */}
        <div className="space-y-0">
          {professionals.map((prof, idx) =>
          <React.Fragment key={prof.name}>
              {/* Professional Card — alternating layout */}
              <div
              data-observe
              className={`group grid grid-cols-1 md:grid-cols-12 border-t border-stone py-9 md:py-12 gap-7 md:gap-0 ${
              idx % 2 === 1 ? 'md:flex-row-reverse' : ''}`
              }>
              
                {/* Portrait Column */}
                <div
                className={`md:col-span-3 ${idx % 2 === 1 ? 'md:order-last md:pl-10' : 'md:pr-10'}`}>
                
                  <div className="reveal profile-card overflow-hidden aspect-[3/4] relative">
                    <div className="portrait-wrap w-full h-full">
                      <AppImage
                      src={prof.imageUrl}
                      alt={`${prof.name}, ${prof.title} — ${prof.location}`}
                      fill
                      className="img-zoom object-cover"
                      sizes="(max-width: 768px) 90vw, 25vw" />
                    </div>
                    {/* Availability badge */}
                    <span
                    className={`absolute top-3 left-3 text-[0.625rem] font-semibold tracking-wide uppercase px-2 py-0.5 border rounded-sm ${availabilityStyle[prof.availability]}`}>
                      {prof.availability}
                    </span>
                  </div>
                </div>

                {/* Content Column */}
                <div
                className={`md:col-span-9 flex flex-col justify-center ${
                idx % 2 === 1 ? 'md:pr-10 md:border-r border-stone' : 'md:pl-10 md:border-l border-stone'}`
                }>
                
                  <div className="reveal flex flex-wrap items-center gap-2.5 mb-4">
                    {prof.specialties.map((s) =>
                  <span key={s} className="specialty-tag">{s}</span>
                  )}
                  </div>

                  <h3 className="reveal font-display text-[1.75rem] md:text-[2.25rem] font-normal text-sage mb-1">
                    {prof.name}
                  </h3>
                  <p className="reveal font-body text-[0.8125rem] font-medium tracking-wide uppercase text-pewter mb-5">
                    {prof.title} · {prof.location}
                  </p>

                  <div className="reveal rule mb-5" />

                  <p className="reveal font-body text-[0.9375rem] text-graphite/75 leading-relaxed max-w-xl mb-6">
                    {prof.bio}
                  </p>

                  <div className="reveal flex flex-col sm:flex-row sm:items-center gap-5">
                    {/* Licenses */}
                    <div className="flex items-center gap-2">
                      <span className="section-label">Licensed:</span>
                      <div className="flex gap-1.5 flex-wrap">
                        {prof.licenses.map((lic) =>
                      <span
                        key={lic}
                        className="font-body text-[0.6875rem] font-medium px-1.5 py-0.5 bg-stone text-graphite rounded-sm">
                            {lic}
                          </span>
                      )}
                      </div>
                    </div>
                    {/* Years */}
                    <div className="flex items-center gap-2">
                      <span className="section-label">Experience:</span>
                      <span className="font-body text-[0.8125rem] font-medium text-sage">
                        {prof.yearsExp} years
                      </span>
                    </div>
                  </div>

                  <div className="reveal mt-7">
                    <a
                    href="#book"
                    className="inline-flex items-center gap-2 font-body text-[0.8125rem] font-medium tracking-wide uppercase text-sage border-b border-sage pb-0.5 hover:text-sage-light hover:border-sage-light transition-colors">
                      Request {prof.name.split(' ')[0]}
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M2.5 7h9M8 3.5l3.5 3.5L8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>

              {/* Woven Testimonial — every 2 professionals */}
              {(idx === 1 || idx === 3) && midTestimonials[(idx - 1) / 2] &&
            <div data-observe className="py-12 border-t border-stone">
                  <div className="reveal testimonial-card p-9 md:p-12 max-w-3xl">
                    <p className="font-display text-[1.375rem] md:text-[1.625rem] font-normal italic text-white leading-snug mb-7 relative z-10">
                      "{midTestimonials[(idx - 1) / 2].quote}"
                    </p>
                    <div className="flex items-center gap-4 relative z-10">
                      <div className="w-px h-7 bg-white/30" />
                      <div>
                        <p className="font-body text-[0.8125rem] font-medium tracking-wide uppercase text-white">
                          {midTestimonials[(idx - 1) / 2].name}
                        </p>
                        <p className="font-body text-[0.75rem] tracking-wide uppercase text-white/60 mt-0.5">
                          {midTestimonials[(idx - 1) / 2].role} · {midTestimonials[(idx - 1) / 2].company}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
            }

              {/* Mid CTA — after every 3rd professional */}
              {(idx + 1) % 3 === 0 && idx < professionals.length - 1 &&
            <div data-observe className="py-10 border-t border-stone flex flex-col sm:flex-row items-center justify-between gap-6 bg-stone -mx-6 md:-mx-10 px-6 md:px-10">
                  <div className="reveal">
                    <p className="font-display text-[1.125rem] md:text-[1.375rem] font-normal text-sage">
                      Ready to dispatch a specialist to your location?
                    </p>
                  </div>
                  <a href="#book" className="reveal btn-primary flex-shrink-0">
                    Schedule Assessment
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                </div>
            }
            </React.Fragment>
          )}

          {/* Final rule */}
          <div className="border-t border-stone" />
        </div>
      </div>
    </section>);
}