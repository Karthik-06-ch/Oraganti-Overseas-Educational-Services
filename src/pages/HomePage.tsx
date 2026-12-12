import React, { useRef } from 'react';
import {
  Compass,
  FileCheck2,
  Briefcase,
  ArrowRight,
  Star,
} from 'lucide-react';
import {
  ARTICLES,
  BUSINESS,
  DESTINATIONS,
  PageRoute,
  REVIEWS,
  SERVICES_CARDS,
} from '../data/siteData';
import {
  ActionPill,
  BlurRevealHeading,
  HoverLiftCard,
  RevealItem,
} from '../components/Motion';
import { FooterAndCTA } from '../components/Layout';
import { useOfficeStatus } from '../utils/officeHours';

interface HomePageProps {
  onNavigate: (route: PageRoute, sectionOrSlug?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const officeStatus = useOfficeStatus();
  const servicesSectionRef = useRef<HTMLElement | null>(null);
  const approachSectionRef = useRef<HTMLElement | null>(null);

  const scrollToSection = (sectionRef: React.RefObject<HTMLElement | null>) => {
    if (!sectionRef.current) return;
    const headerHeight = document.querySelector('header')?.getBoundingClientRect().height ?? 72;
    const targetTop =
      sectionRef.current.getBoundingClientRect().top + window.scrollY - headerHeight - 12;
    window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
  };

  const cardIcons = {
    admissions: <Compass className="w-4 h-4" />,
    visa: <FileCheck2 className="w-4 h-4" />,
    placement: <Briefcase className="w-4 h-4" />,
  };

  const watermarkIcons = {
    admissions: <Compass className="w-[160px] h-[160px]" strokeWidth={1.25} />,
    visa: <FileCheck2 className="w-[160px] h-[160px]" strokeWidth={1.25} />,
    placement: <Briefcase className="w-[160px] h-[160px]" strokeWidth={1.25} />,
  };

  return (
    <div>
      {/* HERO SECTION (Fits cleanly inside 100vh on standard laptop viewports) */}
      <section className="px-2 sm:px-3 pt-2">
        <div className="hero-card relative min-h-[calc(100vh-84px)] min-h-[540px] rounded-[22px] overflow-hidden bg-[#1D2D22] text-white flex flex-col justify-between">
          <div className="hero-media-wrap absolute inset-0">
            <img
              src="/images/background.png"
              alt="Oraganti Overseas background"
              className="hero-media w-full h-full object-cover object-[71%_18%] lg:object-center"
            />
            <div
              className="hero-scrim absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(20,30,23,0.12) 0%, rgba(16,28,20,0.38) 45%, rgba(12,22,15,0.9) 100%)',
              }}
            />
          </div>

          <div className="hero-content relative z-10 max-w-[1360px] w-full mx-auto px-6 sm:px-10 pt-12 sm:pt-16 pb-8 sm:pb-10 mt-auto">
            <RevealItem trigger="mount" delay={0.08} y={6} blur={4}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/15 text-[12px] text-white/95 mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C6F662]" />
                <span>Educational &amp; overseas visa advisory · Hyderabad</span>
              </div>
            </RevealItem>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-7">
                <BlurRevealHeading
                  as="h1"
                  trigger="mount"
                  baseDelay={0.14}
                  segments={[
                    { text: 'Clarity for the journeys that' },
                    { text: 'shape', italic: true },
                    { text: "what's next." },
                  ]}
                  className="hero-headline text-[42px] sm:text-[60px] lg:text-[70px] font-normal leading-[1.01] tracking-[-0.038em] text-white mb-5"
                />

                <RevealItem trigger="mount" delay={0.34} y={10} blur={6}>
                  <p className="max-w-[490px] text-[15px] sm:text-[16px] leading-[1.55] text-white/82 mb-6">
                    Oraganti Overseas Educational Services guides students and working professionals
                    through global admissions, UK Youth Mobility Ballot visas, and fast-track
                    placements — from our Moosarambagh desk to arrival abroad.
                  </p>

                  <div className="hero-actions flex flex-wrap items-center gap-3">
                    <ActionPill
                      label="Book a consultation"
                      variant="lime"
                      onClick={() => onNavigate('contact')}
                    />
                    <ActionPill
                      label="Explore services"
                      variant="glass"
                      onClick={() => onNavigate('services')}
                    />
                  </div>
                </RevealItem>
              </div>

              {/* Bottom-Right Frosted Status Card with 3 overlapping advisor circles */}
              <div className="lg:col-span-5 lg:flex lg:justify-end">
                <RevealItem trigger="mount" delay={0.4} y={12} blur={6}>
                  <div className="hero-status-card w-full sm:w-[345px] rounded-[18px] bg-white/12 backdrop-blur-xl border border-white/20 p-5 text-white shadow-2xl">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2.5">
                        <div className="flex -space-x-2">
                          <img
                            src="/images/team-1.jpg"
                            alt="Advisor"
                            className="w-7 h-7 rounded-full object-cover object-[center_20%] border border-white/60 grayscale"
                          />
                          <img
                            src="/images/practice-placement.jpg"
                            alt="Visa Desk"
                            className="w-7 h-7 rounded-full object-cover object-[center_20%] border border-white/60 grayscale"
                          />
                          <span className="w-7 h-7 rounded-full bg-[#1D3524] border border-white/60 flex items-center justify-center text-[10px] font-semibold text-[#C6F662]">
                            5.0
                          </span>
                        </div>
                        <span className="text-[12px] text-white/85">
                          ({BUSINESS.reviewCount} reviews)
                        </span>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold tracking-wide ${
                          officeStatus.isOpen
                            ? 'bg-[#C6F662] text-[#111C14]'
                            : 'bg-white/15 text-white border border-white/25'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            officeStatus.isOpen ? 'bg-[#111C14]' : 'bg-[#F87171]'
                          }`}
                        />
                        {officeStatus.label}
                      </span>
                    </div>

                    <p className="text-[18px] font-normal tracking-[-0.02em] mb-1">
                      Dilsukhnagar Advisory Desk
                    </p>
                    <p className="text-[12px] font-medium text-[#C6F662] mb-1.5">
                      {officeStatus.detail} · {officeStatus.istTimeFormatted} IST
                    </p>
                    <p className="text-[12.5px] leading-[1.5] text-white/75 mb-4">
                      {BUSINESS.hoursSummary}. Walk in at SBI Officers Colony Rd, Moosarambagh, or
                      share your target route online.
                    </p>

                    <button
                      type="button"
                      onClick={() => onNavigate('contact')}
                      className="group w-full flex items-center justify-between pt-3.5 border-t border-white/15 text-[13.5px] font-medium cursor-pointer"
                    >
                      <span>Start a conversation</span>
                      <span className="w-7 h-7 rounded-full bg-white text-[#111C14] flex items-center justify-center">
                        <ArrowRight className="w-3.5 h-3.5 -rotate-45 group-hover:rotate-0 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]" />
                      </span>
                    </button>
                  </div>
                </RevealItem>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DESTINATION / TRUST STRIP */}
      <section className="max-w-[1360px] mx-auto px-6 sm:px-10 py-11 border-b border-black/[0.08]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <p className="text-[12px] leading-[1.45] text-[#7B7F78] max-w-[200px]">
            Guiding students &amp; professionals to top global destinations
          </p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            {DESTINATIONS.map((dest) => (
              <span
                key={dest}
                className="text-[15px] sm:text-[17px] font-medium tracking-[-0.02em] text-[#171A16]/35 hover:text-[#171A16]/75 transition-colors duration-200 select-none"
              >
                {dest}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* (01) WHO WE ARE */}
      <section id="who-we-are" className="max-w-[1360px] mx-auto px-6 sm:px-10 py-20 sm:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <RevealItem>
              <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#7B7F78]">
                (01) WHO WE ARE
              </span>
            </RevealItem>
          </div>
          <div className="lg:col-span-8">
            <RevealItem>
              <p className="text-[28px] sm:text-[38px] lg:text-[42px] font-normal leading-[1.2] tracking-[-0.03em] text-[#171A16]">
                Based in Dilsukhnagar, Hyderabad, we guide students and professionals through global
                admissions and complex visa pathways.{' '}
                <span className="text-[#7B7F78]">
                  From UK Youth Mobility Scheme ballots to university shortlists and rapid job
                  placements, we handle every step with clarity — for your peace of mind and real
                  outcomes.
                </span>
              </p>
            </RevealItem>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-14 mt-14 border-t border-black/[0.08]">
              {[
                {
                  val: '5.0 ★',
                  label: 'Google verified rating across client reviews in Hyderabad',
                },
                {
                  val: '7 Days',
                  label: 'Fast-track candidate placement reported by verified clients',
                },
                {
                  val: '100%',
                  label: 'Start-to-finish support across UK Ballot & study visa steps',
                },
              ].map((stat, idx) => (
                <RevealItem key={stat.val} delay={idx * 0.08} y={14}>
                  <div className="text-[40px] sm:text-[46px] font-normal tracking-[-0.035em] text-[#171A16] mb-2">
                    {stat.val}
                  </div>
                  <p className="text-[13px] leading-[1.5] text-[#7B7F78] max-w-[220px]">
                    {stat.label}
                  </p>
                </RevealItem>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* (02) SERVICES — 3 HoverLiftCards (-8px) */}
      <section ref={servicesSectionRef} className="max-w-[1360px] mx-auto px-6 sm:px-10 pt-8 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7">
            <RevealItem>
              <span className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#7B7F78] mb-4">
                (02) SERVICES
              </span>
            </RevealItem>
            <BlurRevealHeading
              as="h2"
              segments={[
                { text: 'Advisory built for the' },
                { text: 'pivotal', italic: true },
                { text: 'moves.' },
              ]}
              className="text-[38px] sm:text-[50px] font-normal leading-[1.06] tracking-[-0.035em] text-[#171A16]"
            />
          </div>
          <div className="lg:col-span-5 lg:pl-10">
            <RevealItem delay={0.1}>
              <p className="text-[14.5px] leading-[1.6] text-[#7B7F78] max-w-[380px]">
                Three dedicated practices, one supportive Hyderabad team. We stay alongside you from
                your very first doubt through your visa application and job search.
              </p>
            </RevealItem>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
          {SERVICES_CARDS.map((card, idx) => {
            const themeClass = {
              stone: 'bg-[#E9EBE4] text-[#171A16]',
              forest: 'bg-[#1D3524] text-white',
              pine: 'bg-[#111C14] text-white',
            }[card.theme];
            const iconBg = {
              stone: 'bg-white text-[#171A16]',
              forest: 'bg-white/12 text-white',
              pine: 'bg-white/12 text-white',
            }[card.theme];
            const tagStyle = {
              stone: 'border border-black/15 text-[#171A16]/80',
              forest: 'border border-white/20 text-white/85',
              pine: 'border border-white/20 text-white/85',
            }[card.theme];

            return (
              <RevealItem key={card.id} delay={idx * 0.08} y={16} className="lg:h-full">
                <HoverLiftCard
                  onClick={() => onNavigate('services', card.id)}
                  className={`${themeClass} relative overflow-hidden rounded-[20px] p-6 lg:p-8 h-auto lg:h-full lg:min-h-[360px] flex flex-col cursor-pointer`}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute -top-6 -right-6 z-0 opacity-[0.06]"
                  >
                    {watermarkIcons[card.id as keyof typeof watermarkIcons]}
                  </span>

                  <div className="relative z-10 flex items-start justify-between">
                    <span
                      className={`w-9 h-9 rounded-full flex items-center justify-center ${iconBg}`}
                    >
                      {cardIcons[card.id as keyof typeof cardIcons]}
                    </span>
                    <span className="text-[12px] opacity-65 font-medium">{card.number}</span>
                  </div>

                  <div className="relative z-10 mt-11 flex-1 flex flex-col">
                    <h3 className="text-[24px] sm:text-[26px] font-normal leading-[1.2] tracking-[-0.025em] mb-3">
                      {card.title}
                    </h3>
                    <p className="text-[14px] leading-[1.55] opacity-75">
                      {card.description}
                    </p>
                    <div className="mt-auto pt-6 flex flex-wrap gap-2">
                      {card.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`px-3 py-1 rounded-full text-[11.5px] ${tagStyle}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </HoverLiftCard>
              </RevealItem>
            );
          })}
        </div>
      </section>

      {/* (03) IMPACT — Dark Scenic Rounded Section */}
      <section className="px-2 sm:px-3 pb-5">
        <div className="relative rounded-[22px] overflow-hidden bg-[#16271C] text-white">
          <img
            src="/images/12345.webp"
            alt="Oraganti Overseas impact backdrop"
            className="absolute inset-0 w-full h-full object-cover object-[80%_22%] lg:object-center opacity-80"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(16,28,20,0.48) 0%, rgba(12,22,15,0.84) 100%)',
            }}
          />

          <div className="relative z-10 max-w-[1360px] mx-auto px-6 sm:px-10 py-20 sm:py-24">
            <RevealItem>
              <span className="block text-[11px] font-medium uppercase tracking-[0.12em] text-white/65 mb-4">
                (03) IMPACT
              </span>
            </RevealItem>

            <BlurRevealHeading
              as="h2"
              segments={[
                { text: 'Every application is a fusion of' },
                { text: 'clarity,', italic: true },
                { text: 'preparation and follow-through.' },
              ]}
              className="max-w-[650px] text-[34px] sm:text-[48px] font-normal leading-[1.08] tracking-[-0.035em] text-white mb-20"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-5">
                <p className="text-[12.5px] leading-[1.5] text-white/75 max-w-[360px]">
                  Google rating as of December 2026. Visa decisions rest with the relevant
                  authorities.
                </p>
              </div>
              <div className="lg:col-span-7 grid grid-cols-3 gap-3 sm:gap-8 items-stretch">
                <RevealItem delay={0} y={14} className="min-w-0 h-full flex flex-col justify-between">
                  <div>
                    <div className="text-[24px] sm:text-[50px] font-normal tracking-[-0.035em] leading-none whitespace-nowrap mb-2 sm:mb-3">
                      5.0 ★
                    </div>
                    <p className="text-[11px] sm:text-[13px] leading-[1.4] sm:leading-[1.5] text-white/85 mb-4 sm:mb-5">
                      Rating from 6 Google reviews
                    </p>
                  </div>
                  <div>
                    <a
                      href={BUSINESS.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Open Oraganti Overseas Educational Services Google Maps listing with 5.0 star rating from 6 Google reviews in a new tab"
                      className="group w-8 h-8 rounded-full flex items-center justify-center cursor-pointer transition-colors bg-[#C6F662] text-[#111C14] hover:bg-[#d2f97d]"
                    >
                      <ArrowRight className="w-3.5 h-3.5 -rotate-45 group-hover:rotate-0 transition-transform duration-200" />
                    </a>
                  </div>
                </RevealItem>

                <RevealItem delay={0.1} y={14} className="min-w-0 h-full flex flex-col justify-between">
                  <div>
                    <div className="text-[24px] sm:text-[50px] font-normal tracking-[-0.035em] leading-none mb-2 sm:mb-3">
                      4
                    </div>
                    <p className="text-[11px] sm:text-[13px] leading-[1.4] sm:leading-[1.5] text-white/85 mb-4 sm:mb-5">
                      Guided stages: Diagnose, Prepare, Execute, Settle
                    </p>
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={() => scrollToSection(approachSectionRef)}
                      aria-label="Scroll to Approach section showing the 4 guided stages: Diagnose, Prepare, Execute, Settle"
                      className="group w-8 h-8 rounded-full flex items-center justify-center cursor-pointer transition-colors bg-white/15 text-white hover:bg-white/25"
                    >
                      <ArrowRight className="w-3.5 h-3.5 -rotate-45 group-hover:rotate-0 transition-transform duration-200" />
                    </button>
                  </div>
                </RevealItem>

                <RevealItem delay={0.2} y={14} className="min-w-0 h-full flex flex-col justify-between">
                  <div>
                    <div className="text-[24px] sm:text-[50px] font-normal tracking-[-0.035em] leading-none mb-2 sm:mb-3">
                      3
                    </div>
                    <p className="text-[11px] sm:text-[13px] leading-[1.4] sm:leading-[1.5] text-white/85 mb-4 sm:mb-5">
                      Service areas: Admissions, Visa Advisory, Careers
                    </p>
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={() => scrollToSection(servicesSectionRef)}
                      aria-label="Scroll to Services section showing the 3 service areas: Admissions, Visa Advisory, Careers"
                      className="group w-8 h-8 rounded-full flex items-center justify-center cursor-pointer transition-colors bg-white/15 text-white hover:bg-white/25"
                    >
                      <ArrowRight className="w-3.5 h-3.5 -rotate-45 group-hover:rotate-0 transition-transform duration-200" />
                    </button>
                  </div>
                </RevealItem>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* (04) APPROACH — Stepped Staircase Dark Green Card */}
      <section ref={approachSectionRef} className="px-2 sm:px-3 pb-20">
        <div className="rounded-[22px] bg-[#1D3524] text-white px-6 sm:px-10 py-16 sm:py-20 max-w-full">
          <div className="max-w-[1320px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-14 border-b border-white/15">
              <div className="lg:col-span-7">
                <RevealItem>
                  <span className="block text-[11px] font-medium uppercase tracking-[0.12em] text-white/60 mb-3">
                    (04) APPROACH
                  </span>
                </RevealItem>
                <BlurRevealHeading
                  as="h2"
                  segments={[
                    { text: 'From first doubt to' },
                    { text: 'approval.', italic: true },
                  ]}
                  className="text-[38px] sm:text-[52px] font-normal leading-[1.06] tracking-[-0.035em]"
                />
              </div>
              <div className="lg:col-span-5 lg:pl-8">
                <RevealItem delay={0.1}>
                  <p className="text-[14px] leading-[1.55] text-white/75 max-w-[360px]">
                    A clear, four-stage path from your first desk conversation in Dilsukhnagar to
                    stamped passport or confirmed placement.
                  </p>
                </RevealItem>
              </div>
            </div>

            {/* 4-column Stepped Staircase Timeline with Step Photos */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7 pt-12 items-start">
              {[
                {
                  step: '01 — DAY 1',
                  title: 'Diagnose',
                  desc: 'Profile audit, country fit, and an honest look at visa or placement eligibility.',
                  image: '/images/approach-1.webp',
                  offsetClass: 'lg:mt-24',
                },
                {
                  step: '02 — WEEK 1',
                  title: 'Prepare',
                  desc: 'University shortlisting, SOP/LOR polish, CV alignment, and financial rule checks.',
                  image: '/images/approach-2.webp',
                  offsetClass: 'lg:mt-16',
                },
                {
                  step: '03 — FILING',
                  title: 'Execute',
                  desc: 'UK Ballot entry, VFS appointment booking, or fast-track employer interviews.',
                  image: '/images/approach-3.webp',
                  offsetClass: 'lg:mt-8',
                },
                {
                  step: '04 — OUTCOME',
                  title: 'Settle',
                  desc: 'Visa approval, placement confirmation, and complete pre-departure guidance.',
                  image: '/images/approach-4.webp',
                  offsetClass: 'lg:mt-0',
                },
              ].map((col, idx) => (
                <RevealItem key={col.title} delay={idx * 0.09} className={col.offsetClass}>
                  <div className="border-t border-white/15 pt-5">
                    <div className="rounded-[14px] overflow-hidden aspect-[4/3] bg-black/20 border border-white/10 mb-5">
                      <img
                        src={col.image}
                        alt={`${col.step} ${col.title}`}
                        className="w-full h-full object-cover object-[center_18%]"
                      />
                    </div>
                    <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.1em] text-[#C6F662] mb-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C6F662]" />
                      <span>{col.step}</span>
                    </div>
                    <h3 className="text-[22px] font-normal tracking-[-0.02em] mb-2">
                      {col.title}
                    </h3>
                    <p className="text-[13.5px] leading-[1.55] text-white/70">{col.desc}</p>
                  </div>
                </RevealItem>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* (05) PRINCIPLES — Sticky Left Heading + Scrolling Right Cards */}
      <section className="max-w-[1360px] mx-auto px-6 sm:px-10 py-16 sm:py-24 border-b border-black/[0.08]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <RevealItem>
                <span className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#7B7F78] mb-3">
                  (05) PRINCIPLES
                </span>
                <h2 className="text-[36px] sm:text-[46px] font-normal tracking-[-0.035em] text-[#171A16]">
                  How we work
                </h2>
              </RevealItem>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-12">
            <RevealItem>
              <p className="text-[26px] sm:text-[34px] font-normal leading-[1.2] tracking-[-0.03em] text-[#171A16]">
                We support applicants by simplifying what feels overwhelming{' '}
                <span className="text-[#7B7F78]">
                  and clarifying every doubt before submission.
                </span>
              </p>
            </RevealItem>

            <RevealItem delay={0.08} className="pt-8 border-t border-black/[0.08]">
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full border border-black/15 text-[11px] font-medium text-[#7B7F78] mb-5">
                01
              </span>
              <span className="block text-[12px] text-[#7B7F78] mb-2">Step-by-step guidance</span>
              <h3 className="text-[20px] font-normal tracking-[-0.02em] text-[#171A16]">
                Zero complications from ballot to visa stamp.
              </h3>
            </RevealItem>

            <RevealItem delay={0.12} className="pt-8 border-t border-black/[0.08]">
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full border border-black/15 text-[11px] font-medium text-[#7B7F78] mb-5">
                02
              </span>
              <span className="block text-[12px] text-[#7B7F78] mb-2">Proven client trust</span>
              <h3 className="text-[20px] font-normal tracking-[-0.02em] text-[#171A16] mb-6">
                Every file is verified personally at our Hyderabad office.
              </h3>

              {/* Split Metric Card + Both Verified Reviews */}
              <div className="rounded-[20px] bg-[#E9EBE4] p-6 sm:p-8 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                  <div className="sm:col-span-5 bg-white rounded-[16px] p-5 border border-black/[0.05]">
                    <div className="flex items-baseline gap-3 mb-4">
                      <span className="text-[36px] font-normal tracking-[-0.03em]">5.0</span>
                      <span className="text-[11.5px] leading-[1.4] text-[#7B7F78]">
                        Google Rating
                        <br />
                        Across 6 verified reviews
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#1D3524] text-[#C6F662] text-[11px] font-medium">
                      <Star className="w-3 h-3 fill-current" /> 5.0 Verified
                    </span>
                  </div>

                  <div className="sm:col-span-7 flex flex-col justify-between">
                    <div className="flex items-baseline gap-3 mb-2">
                      <span className="text-[44px] font-normal tracking-[-0.035em]">1 Week</span>
                      <span className="text-[11px] uppercase tracking-[0.1em] text-[#7B7F78]">
                        PLACEMENT TRACK
                      </span>
                    </div>
                    <p className="text-[12.5px] leading-[1.5] text-[#7B7F78] mb-5">
                      “{REVIEWS[1].quote}” — <span className="text-[#171A16] font-medium">{REVIEWS[1].author}</span>
                    </p>
                    <div>
                      <ActionPill
                        label="Our method"
                        variant="dark"
                        size="sm"
                        onClick={() => onNavigate('approach')}
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-white/80 rounded-[14px] p-4 border border-black/[0.05] text-[13px] leading-[1.55] text-[#171A16]/85">
                  “{REVIEWS[0].quote}”{' '}
                  <span className="block mt-1.5 text-[11.5px] font-medium text-[#7B7F78]">
                    — {REVIEWS[0].author} ({REVIEWS[0].highlight})
                  </span>
                </div>
              </div>
            </RevealItem>

            <RevealItem delay={0.14} className="pt-8 border-t border-black/[0.08]">
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full border border-black/15 text-[11px] font-medium text-[#7B7F78] mb-5">
                03
              </span>
              <span className="block text-[12px] text-[#7B7F78] mb-2">Accessible locally</span>
              <h3 className="text-[20px] font-normal tracking-[-0.02em] text-[#171A16]">
                Moosarambagh, Dilsukhnagar — open Mon–Sat, 10 AM–6 PM.
              </h3>
            </RevealItem>
          </div>
        </div>
      </section>

      {/* (06) INSIGHTS — 3 HoverLiftCards (-8px, 1.00x image scale) */}
      <section className="max-w-[1360px] mx-auto px-6 sm:px-10 py-20 sm:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <RevealItem>
              <span className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#7B7F78] mb-3">
                (06) INSIGHTS
              </span>
            </RevealItem>
            <BlurRevealHeading
              as="h2"
              segments={[
                { text: 'Guides from the' },
                { text: 'desk.', italic: true },
              ]}
              className="text-[38px] sm:text-[50px] font-normal leading-[1.06] tracking-[-0.035em] text-[#171A16]"
            />
          </div>
          <ActionPill
            label="All insights"
            variant="light"
            size="sm"
            onClick={() => onNavigate('insights')}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ARTICLES.map((article, idx) => (
            <RevealItem key={article.slug} delay={idx * 0.08} y={16}>
              <HoverLiftCard
                onClick={() => onNavigate('article', article.slug)}
                className="group bg-white rounded-[18px] p-4 border border-black/[0.06] cursor-pointer flex flex-col h-full"
              >
                <div className="relative aspect-[4/3] rounded-[12px] overflow-hidden mb-5 bg-[#E9EBE4]">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover object-[65%_35%]"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/85 backdrop-blur-md text-[11px] font-medium text-[#171A16]">
                    {article.category}
                  </span>
                </div>
                <div className="px-1 pb-2 flex-1 flex flex-col">
                  <div className="text-[11.5px] text-[#7B7F78] mb-2">
                    {article.date} · {article.readTime}
                  </div>
                  <h3 className="text-[19px] font-normal leading-[1.28] tracking-[-0.02em] text-[#171A16] mb-2.5">
                    {article.title}
                  </h3>
                  <p className="text-[13.5px] leading-[1.55] text-[#7B7F78] line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>
              </HoverLiftCard>
            </RevealItem>
          ))}
        </div>
      </section>

      <FooterAndCTA onNavigate={onNavigate} />
    </div>
  );
};
