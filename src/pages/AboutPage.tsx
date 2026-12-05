import React from 'react';
import { Clock, MapPin, Star, ExternalLink } from 'lucide-react';
import { BUSINESS, DESTINATIONS, PageRoute, REVIEWS } from '../data/siteData';
import {
  ActionPill,
  BlurRevealHeading,
  BreadcrumbPill,
  HoverLiftCard,
  RevealItem,
} from '../components/Motion';
import { FooterAndCTA } from '../components/Layout';
import { useOfficeStatus } from '../utils/officeHours';

interface AboutPageProps {
  onNavigate: (route: PageRoute, sectionOrSlug?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const officeStatus = useOfficeStatus();
  return (
    <div>
      {/* HERO */}
      <section className="px-2 sm:px-3 pt-2">
        <div className="relative min-h-[540px] rounded-[22px] overflow-hidden bg-[#1D2D22] text-white flex flex-col justify-between">
          <img
            src="/images/impact-hills.jpg"
            alt="Sculptural deep moss hills"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(16,28,20,0.28) 0%, rgba(16,28,20,0.5) 55%, rgba(12,22,15,0.88) 100%)',
            }}
          />

          <div className="relative z-10 max-w-[1360px] w-full mx-auto px-6 sm:px-10 pt-8 pb-12 flex-1 flex flex-col justify-between">
            <div>
              <BreadcrumbPill
                items={[
                  { label: 'Home', onClick: () => onNavigate('home') },
                  { label: 'About' },
                ]}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pt-20">
              <div className="lg:col-span-8">
                <BlurRevealHeading
                  as="h1"
                  trigger="mount"
                  baseDelay={0.14}
                  segments={[
                    { text: 'Educational & visa counsel built on' },
                    { text: 'trust.', italic: true },
                  ]}
                  className="text-[44px] sm:text-[64px] font-normal leading-[1.03] tracking-[-0.038em] text-white"
                />
              </div>
              <div className="lg:col-span-4">
                <RevealItem trigger="mount" delay={0.32}>
                  <p className="text-[14.5px] leading-[1.6] text-white/82">
                    Serving students and professionals from SBI Officers Colony Rd, Moosarambagh,
                    Dilsukhnagar, Hyderabad with a 5.0 ★ verified rating.
                  </p>
                </RevealItem>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* (01) WHO WE ARE */}
      <section className="max-w-[1360px] mx-auto px-6 sm:px-10 py-20 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <RevealItem>
              <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#7B7F78]">
                (01) OUR STORY
              </span>
            </RevealItem>
          </div>
          <div className="lg:col-span-8">
            <RevealItem>
              <p className="text-[28px] sm:text-[38px] font-normal leading-[1.2] tracking-[-0.03em] text-[#171A16]">
                {BUSINESS.fullName} was founded to remove the confusion around studying and working
                abroad.{' '}
                <span className="text-[#7B7F78]">
                  Whether navigating the UK Youth Mobility Scheme (Ballot), securing university
                  admissions, or accelerating career placements within a week, we stay personally
                  invested in every applicant’s outcome.
                </span>
              </p>
            </RevealItem>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-12 mt-12 border-t border-black/[0.08]">
              {[
                { val: '5.0 ★', label: `${BUSINESS.reviewCount} verified 5-star Google reviews` },
                { val: '1 Week', label: 'Fast-track placement reported by clients' },
                { val: `${DESTINATIONS.length}`, label: 'Global study & mobility destinations' },
              ].map((s, idx) => (
                <RevealItem key={s.val} delay={idx * 0.08}>
                  <div className="text-[42px] font-normal tracking-[-0.035em] mb-1.5">{s.val}</div>
                  <p className="text-[13px] text-[#7B7F78]">{s.label}</p>
                </RevealItem>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* (02) VERIFIED REVIEWS */}
      <section className="max-w-[1360px] mx-auto px-6 sm:px-10 py-16 border-t border-black/[0.08]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <RevealItem>
              <span className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#7B7F78] mb-3">
                (02) CLIENT FEEDBACK
              </span>
            </RevealItem>
            <BlurRevealHeading
              as="h2"
              segments={[
                { text: 'Rated' },
                { text: '5.0 stars', italic: true },
                { text: 'on Google.' },
              ]}
              className="text-[38px] sm:text-[50px] font-normal leading-[1.06] tracking-[-0.035em]"
            />
          </div>
          <ActionPill
            label="View on Google Maps"
            variant="light"
            size="sm"
            href={BUSINESS.mapsUrl}
            target="_blank"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {REVIEWS.map((review, idx) => (
            <RevealItem key={review.id} delay={idx * 0.08}>
              <HoverLiftCard className="bg-white rounded-[20px] p-8 border border-black/[0.06] h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="flex items-center gap-1 text-[#1D3524]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#C6F662] text-[#1D3524]" />
                      ))}
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#E9EBE4] text-[11.5px] font-medium text-[#171A16]">
                      {review.highlight}
                    </span>
                  </div>
                  <p className="text-[16px] leading-[1.65] text-[#171A16] mb-6">
                    “{review.quote}”
                  </p>
                </div>
                <div className="pt-4 border-t border-black/[0.08] flex items-center justify-between text-[13px]">
                  <span className="font-medium text-[#171A16]">{review.author}</span>
                  <span className="text-[#7B7F78]">{review.meta}</span>
                </div>
              </HoverLiftCard>
            </RevealItem>
          ))}
        </div>
      </section>

      {/* (03) HYDERABAD DESK */}
      <section className="max-w-[1360px] mx-auto px-6 sm:px-10 py-16">
        <div className="rounded-[22px] bg-[#E9EBE4] p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#7B7F78]">
              (03) VISIT US IN PERSON
            </span>
            <h3 className="text-[30px] sm:text-[36px] font-normal tracking-[-0.03em] leading-[1.15]">
              Dilsukhnagar &amp; Moosarambagh Advisory Office
            </h3>
            <div className="space-y-3 pt-2 text-[14.5px] text-[#171A16]/85">
              <p className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-1 shrink-0 text-[#1D3524]" />
                <span>{BUSINESS.fullAddress}</span>
              </p>
              <p className="flex items-start gap-3">
                <Clock className="w-4 h-4 mt-1 shrink-0 text-[#1D3524]" />
                <span>
                  {BUSINESS.hoursSummary} · Sunday Closed ({officeStatus.detail})
                </span>
              </p>
            </div>
            <div className="pt-4 flex flex-wrap gap-3">
              <ActionPill
                label="Book a consultation"
                variant="dark"
                onClick={() => onNavigate('contact')}
              />
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-black/10 text-[13.5px] font-medium hover:bg-white/80 transition-colors"
              >
                <span>Open Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-[16px] overflow-hidden border border-black/10 h-[300px] bg-white">
              <iframe
                title="Oraganti Overseas Educational Services Location"
                src="https://maps.google.com/maps?q=17.3704308,78.5180138&z=16&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      <FooterAndCTA onNavigate={onNavigate} />
    </div>
  );
};
