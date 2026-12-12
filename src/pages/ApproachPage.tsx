import React, { useState } from 'react';
import { Check, Compass, ShieldCheck, Users, Award, Star } from 'lucide-react';
import { BUSINESS, PageRoute, REVIEWS } from '../data/siteData';
import {
  BlurRevealHeading,
  BreadcrumbPill,
  RevealItem,
} from '../components/Motion';
import { FooterAndCTA } from '../components/Layout';

interface ApproachPageProps {
  onNavigate: (route: PageRoute, sectionOrSlug?: string) => void;
}

export const ApproachPage: React.FC<ApproachPageProps> = ({ onNavigate }) => {
  const [activeReview, setActiveReview] = useState(0);
  const currentReview = REVIEWS[activeReview];

  return (
    <div>
      {/* HERO */}
      <section className="px-2 sm:px-3 pt-2">
        <div className="relative min-h-[600px] rounded-[22px] overflow-hidden bg-[#1D2D22] text-white flex flex-col justify-between">
          <img
            src="/images/approach-hero.jpg"
            alt="Mountain ridge trail"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(16,28,20,0.28) 0%, rgba(16,28,20,0.48) 55%, rgba(12,22,15,0.86) 100%)',
            }}
          />

          <div className="relative z-10 max-w-[1360px] w-full mx-auto px-6 sm:px-10 pt-8 pb-12 flex-1 flex flex-col justify-between">
            <div>
              <BreadcrumbPill
                items={[
                  { label: 'Home', onClick: () => onNavigate('home') },
                  { label: 'Approach' },
                ]}
              />
            </div>

            <div className="text-center max-w-[780px] mx-auto pt-24 pb-4">
              <BlurRevealHeading
                as="h1"
                trigger="mount"
                baseDelay={0.14}
                segments={[
                  { text: 'A method built for' },
                  { text: 'approval.', italic: true },
                ]}
                className="text-[46px] sm:text-[66px] font-normal leading-[1.03] tracking-[-0.038em] text-white mb-5"
              />
              <RevealItem trigger="mount" delay={0.34}>
                <p className="text-[15.5px] leading-[1.55] text-white/82 max-w-[520px] mx-auto mb-8">
                  Four structured phases, one transparent desk in Dilsukhnagar, and zero last-minute
                  surprises — from your first question to visa approval or placement.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  {['1 Assess', '2 Prepare', '3 File', '4 Settle'].map((step, i) => (
                    <React.Fragment key={step}>
                      <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/35 backdrop-blur-md border border-white/15 text-[12.5px]">
                        <span className="w-2 h-2 rounded-full bg-[#C6F662]" />
                        {step}
                      </span>
                      {i < 3 && <span className="text-white/45 text-[12px] hidden sm:inline">→</span>}
                    </React.Fragment>
                  ))}
                </div>
              </RevealItem>
            </div>
          </div>
        </div>
      </section>

      {/* (01) PRINCIPLES — 4 Cards */}
      <section className="max-w-[1360px] mx-auto px-6 sm:px-10 py-20 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7">
            <RevealItem>
              <span className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#7B7F78] mb-3">
                (01) PRINCIPLES
              </span>
            </RevealItem>
            <BlurRevealHeading
              as="h2"
              segments={[
                { text: 'What guides every' },
                { text: 'application.', italic: true },
              ]}
              className="text-[38px] sm:text-[50px] font-normal leading-[1.06] tracking-[-0.035em]"
            />
          </div>
          <div className="lg:col-span-5">
            <RevealItem delay={0.1}>
              <p className="text-[14.5px] leading-[1.55] text-[#7B7F78] max-w-[380px]">
                Four commitments shape how we advise applicants, audit paperwork, and support every
                family through the process.
              </p>
            </RevealItem>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              num: '01.',
              icon: <Compass className="w-4 h-4" />,
              title: 'Clarity over guesswork',
              desc: 'Every recommendation — university, UK Ballot window, or job role — is grounded in current rules and your real profile.',
              dark: true,
            },
            {
              num: '02.',
              icon: <ShieldCheck className="w-4 h-4" />,
              title: 'Zero-gap documentation',
              desc: 'We verify 28-day funds, TB certificates, SOPs, and employer letters line by line before anything is submitted.',
              dark: false,
            },
            {
              num: '03.',
              icon: <Users className="w-4 h-4" />,
              title: 'Every doubt answered',
              desc: 'From first enquiry to passport dispatch, our team stays accessible, patient, and responsive at every step.',
              dark: false,
            },
            {
              num: '04.',
              icon: <Award className="w-4 h-4" />,
              title: 'Built for outcomes',
              desc: 'Whether it is a stress-free UK Youth Mobility visa or placement within a week, we measure success by your result.',
              dark: false,
            },
          ].map((card, idx) => (
            <RevealItem key={card.num} delay={idx * 0.07} y={14}>
              <div
                className={`rounded-[18px] p-7 min-h-[290px] flex flex-col justify-between ${
                  card.dark
                    ? 'bg-[#1D3524] text-white'
                    : 'bg-white text-[#171A16] border border-black/[0.06]'
                }`}
              >
                <div className="flex items-start justify-between">
                  <span
                    className={`w-9 h-9 rounded-full flex items-center justify-center ${
                      card.dark ? 'bg-white/12 text-white' : 'bg-[#F3F2EE] text-[#171A16]'
                    }`}
                  >
                    {card.icon}
                  </span>
                  <span className="text-[12px] opacity-50">{card.num}</span>
                </div>
                <div className="pt-10">
                  <h3 className="text-[19px] font-normal tracking-[-0.02em] mb-2.5">
                    {card.title}
                  </h3>
                  <p className={`text-[13.5px] leading-[1.55] ${card.dark ? 'text-white/75' : 'text-[#7B7F78]'}`}>
                    {card.desc}
                  </p>
                </div>
              </div>
            </RevealItem>
          ))}
        </div>
      </section>

      {/* (02) THE METHOD — Full-Width Dark Green Card */}
      <section className="px-2 sm:px-3 pb-20">
        <div className="rounded-[22px] bg-[#1D3524] text-white px-6 sm:px-10 py-16 sm:py-20">
          <div className="max-w-[1320px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-white/15">
              <div className="lg:col-span-7">
                <RevealItem>
                  <span className="block text-[11px] font-medium uppercase tracking-[0.12em] text-white/60 mb-3">
                    (02) THE METHOD
                  </span>
                </RevealItem>
                <BlurRevealHeading
                  as="h2"
                  segments={[
                    { text: 'Four phases,' },
                    { text: 'zero surprises.', italic: true },
                  ]}
                  className="text-[38px] sm:text-[52px] font-normal leading-[1.06] tracking-[-0.035em]"
                />
              </div>
              <div className="lg:col-span-5">
                <RevealItem delay={0.1}>
                  <p className="text-[14px] leading-[1.55] text-white/75 max-w-[360px]">
                    Each phase finishes with a clear checkpoint, so you always know what is ready,
                    what is filed, and what happens next.
                  </p>
                </RevealItem>
              </div>
            </div>

            <div className="divide-y divide-white/15">
              {[
                {
                  num: '01',
                  sub: 'Day 1–2',
                  title: 'Assess & Align',
                  desc: 'We review your academics, career history, target country, or UK Ballot eligibility — mapping out every realistic pathway.',
                  gets: ['Eligibility scorecard', 'Country & intake options', 'Fee & timeline map'],
                },
                {
                  num: '02',
                  sub: 'Week 1',
                  title: 'Prepare & Audit',
                  desc: 'University shortlisting, SOP/LOR writing, international CV restructuring, or 28-day financial evidence verification.',
                  gets: ['Polished SOP / CV pack', 'Verified bank letter checklist', 'Interview drill notes'],
                },
                {
                  num: '03',
                  sub: 'Filing Window',
                  title: 'File & Coordinate',
                  desc: 'Submitting university applications, UK Youth Mobility Ballot & visa forms, VFS Hyderabad slot booking, or employer interviews.',
                  gets: ['Error-free portal filing', 'Biometrics scheduling', 'Direct placement interviews'],
                },
                {
                  num: '04',
                  sub: 'Approval',
                  title: 'Approve & Depart',
                  desc: 'Passport tracking, eVisa/offer verification, accommodation prep, and pre-departure briefing so you travel confident.',
                  gets: ['Visa & offer confirmation', 'Pre-departure checklist', 'Ongoing arrival support'],
                },
              ].map((phase, idx) => (
                <RevealItem key={phase.num} delay={idx * 0.06}>
                  <div className="py-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <div className="lg:col-span-3">
                      <div className="text-[44px] font-normal leading-none tracking-[-0.04em] mb-2">
                        {phase.num}
                      </div>
                      <span className="inline-flex items-center gap-2 text-[12px] text-white/65">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C6F662]" />
                        {phase.sub}
                      </span>
                    </div>
                    <div className="lg:col-span-6">
                      <h3 className="text-[22px] font-normal tracking-[-0.02em] mb-2.5">
                        {phase.title}
                      </h3>
                      <p className="text-[14px] leading-[1.6] text-white/75 max-w-[460px]">
                        {phase.desc}
                      </p>
                    </div>
                    <div className="lg:col-span-3">
                      <p className="text-[10px] uppercase tracking-[0.12em] text-white/45 mb-3">
                        You get
                      </p>
                      <ul className="space-y-2">
                        {phase.gets.map((g) => (
                          <li key={g} className="flex items-center gap-2.5 text-[13px] text-white/88">
                            <span className="w-4 h-4 rounded-full bg-[#C6F662] text-[#111C14] flex items-center justify-center shrink-0">
                              <Check className="w-2.5 h-2.5" />
                            </span>
                            {g}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </RevealItem>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* (03) YOUR TEAM */}
      <section className="max-w-[1360px] mx-auto px-6 sm:px-10 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7">
            <RevealItem>
              <span className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#7B7F78] mb-3">
                (03) YOUR TEAM
              </span>
            </RevealItem>
            <BlurRevealHeading
              as="h2"
              segments={[
                { text: 'Dedicated advisors,' },
                { text: 'direct support.', italic: true },
              ]}
              className="text-[38px] sm:text-[50px] font-normal leading-[1.06] tracking-[-0.035em]"
            />
          </div>
          <div className="lg:col-span-5">
            <RevealItem delay={0.1}>
              <p className="text-[14.5px] leading-[1.55] text-[#7B7F78] max-w-[380px]">
                Every client works directly with our specialists in Moosarambagh — no automated
                ticket queues, no runaround.
              </p>
            </RevealItem>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              img: '/images/team-1.jpg',
              tag: 'END-TO-END GUIDANCE',
              role: 'Lead Admissions Advisor',
              desc: 'Guides university shortlisting, scholarship strategy, and final offer acceptance across UK, Ireland, and global campuses.',
            },
            {
              img: '/images/practice-visa.jpg',
              tag: 'UK BALLOT & VISAS',
              role: 'Visa & Compliance Specialist',
              desc: 'Handles UK Youth Mobility Scheme (Ballot) filings, 28-day fund audits, and VFS Global documentation start to finish.',
            },
            {
              img: '/images/practice-placement.jpg',
              tag: 'RAPID OUTCOMES',
              role: 'Placement & Career Desk',
              desc: 'Runs CV transformation, mock interview preparation, and fast-track candidate placement coordination.',
            },
          ].map((member, idx) => (
            <RevealItem key={member.role} delay={idx * 0.08}>
              <div className="rounded-[18px] overflow-hidden aspect-[4/4.2] bg-[#E5E6E1] mb-5">
                <img
                  src={member.img}
                  alt={member.role}
                  className="w-full h-full object-cover object-[center_18%] grayscale contrast-110"
                />
              </div>
              <span className="block text-[10.5px] uppercase tracking-[0.12em] text-[#7B7F78] mb-1.5">
                {member.tag}
              </span>
              <h3 className="text-[20px] font-normal tracking-[-0.02em] mb-2">{member.role}</h3>
              <p className="text-[13.5px] leading-[1.55] text-[#7B7F78]">{member.desc}</p>
            </RevealItem>
          ))}
        </div>
      </section>

      {/* VERIFIED GOOGLE REVIEWS TESTIMONIAL SECTION */}
      <section className="px-2 sm:px-3 pb-4">
        <div className="relative rounded-[22px] overflow-hidden bg-[#1D2D22] text-white min-h-[520px] flex items-center">
          <img
            src="/images/testimonial-path.jpg"
            alt="Mossy stone forest path"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(16,28,20,0.62) 0%, rgba(12,22,15,0.78) 100%)',
            }}
          />

          <div className="relative z-10 max-w-[920px] mx-auto px-6 py-20 text-center">
            <RevealItem>
              <div className="inline-flex flex-wrap items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/12 backdrop-blur-md border border-white/15 text-[12px] text-[#C6F662] mb-7">
                <span className="inline-flex items-center gap-0.5 shrink-0">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </span>
                <span className="text-white/90 ml-1">
                  Google Verified Review · {currentReview.highlight}
                </span>
              </div>
            </RevealItem>

            <RevealItem key={currentReview.id} trigger="mount" y={8}>
              <blockquote className="text-[23px] sm:text-[32px] font-normal leading-[1.32] tracking-[-0.025em] text-white mb-8">
                “{currentReview.quote}”
              </blockquote>

              <div className="mb-8">
                <div className="text-[16px] font-medium text-white">{currentReview.author}</div>
                <div className="text-[12.5px] text-white/65">{currentReview.meta}</div>
              </div>
            </RevealItem>

            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {REVIEWS.map((r, i) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setActiveReview(i)}
                  className={`px-4 py-1.5 rounded-full text-[12.5px] cursor-pointer transition-colors ${
                    activeReview === i
                      ? 'bg-[#C6F662] text-[#111C14] font-medium'
                      : 'bg-white/12 text-white/80 hover:bg-white/22'
                  }`}
                >
                  {r.author} · {r.highlight}
                </button>
              ))}
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-1.5 rounded-full text-[12.5px] bg-white/10 border border-white/20 text-white/90 hover:bg-white/20 transition-colors"
              >
                All {BUSINESS.reviewCount} reviews on Google Maps ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      <FooterAndCTA onNavigate={onNavigate} />
    </div>
  );
};
