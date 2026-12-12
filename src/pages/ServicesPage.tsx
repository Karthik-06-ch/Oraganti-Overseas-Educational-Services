import React, { useState } from 'react';
import { ArrowRight, Check, Minus, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ENGAGEMENT_MODELS,
  FAQS,
  PRACTICES_DETAIL,
  PageRoute,
} from '../data/siteData';
import {
  ActionPill,
  BlurRevealHeading,
  BreadcrumbPill,
  EASE_OUT,
  RevealItem,
} from '../components/Motion';
import { FooterAndCTA } from '../components/Layout';

interface ServicesPageProps {
  onNavigate: (route: PageRoute, sectionOrSlug?: string) => void;
  initialSection?: string;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  const [openPracticeRows, setOpenPracticeRows] = useState<Record<string, boolean>>({});
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const togglePracticeRow = (key: string) => {
    setOpenPracticeRows((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const scrollToPractice = (id: string) => {
    const el = document.getElementById(`practice-${id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
      {/* HERO */}
      <section className="px-2 sm:px-3 pt-2">
        <div className="relative min-h-[600px] rounded-[22px] overflow-hidden bg-[#1D2D22] text-white flex flex-col justify-between">
          <img
            src="/images/services-hero.jpg"
            alt="Glowing light ring over misty valley"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(16,28,20,0.22) 0%, rgba(16,28,20,0.45) 55%, rgba(12,22,15,0.86) 100%)',
            }}
          />

          <div className="relative z-10 max-w-[1360px] w-full mx-auto px-6 sm:px-10 pt-8 pb-12 flex-1 flex flex-col justify-between">
            <div>
              <BreadcrumbPill
                items={[
                  { label: 'Home', onClick: () => onNavigate('home') },
                  { label: 'Services' },
                ]}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pt-24">
              <div className="lg:col-span-7">
                <BlurRevealHeading
                  as="h1"
                  trigger="mount"
                  baseDelay={0.14}
                  segments={[
                    { text: 'Advice that' },
                    { text: 'moves', italic: true },
                    { text: 'your application.' },
                  ]}
                  className="text-[44px] sm:text-[64px] font-normal leading-[1.02] tracking-[-0.038em] text-white"
                />
              </div>

              <div className="lg:col-span-5">
                <RevealItem trigger="mount" delay={0.32} y={10}>
                  <p className="text-[14.5px] leading-[1.55] text-white/82 mb-5 max-w-[400px]">
                    Three core practices, one dedicated Hyderabad desk. Choose your pathway — we
                    handle the eligibility, documents, and follow-through.
                  </p>
                  <div className="space-y-2">
                    {[
                      { num: '01', label: 'Study Abroad & Admissions', id: 'admissions' },
                      { num: '02', label: 'UK & Global Visa Advisory', id: 'visa' },
                      { num: '03', label: 'Career & Placement', id: 'placement' },
                    ].map((pill) => (
                      <button
                        key={pill.id}
                        type="button"
                        onClick={() => scrollToPractice(pill.id)}
                        className="group w-full flex items-center justify-between px-4 py-2.5 rounded-full bg-white/12 backdrop-blur-md border border-white/15 hover:bg-white/22 transition-colors text-[13px] cursor-pointer"
                      >
                        <span className="flex items-center gap-3">
                          <span className="text-[11px] text-[#C6F662] font-medium">{pill.num}</span>
                          <span>{pill.label}</span>
                        </span>
                        <span className="w-6 h-6 rounded-full bg-white text-[#111C14] flex items-center justify-center">
                          <ArrowRight className="w-3 h-3 -rotate-45 group-hover:rotate-0 transition-transform duration-200" />
                        </span>
                      </button>
                    ))}
                  </div>
                </RevealItem>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* (01) OVERVIEW */}
      <section className="max-w-[1360px] mx-auto px-6 sm:px-10 py-20 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <RevealItem>
              <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#7B7F78]">
                (01) OVERVIEW
              </span>
            </RevealItem>
          </div>
          <div className="lg:col-span-8">
            <RevealItem>
              <p className="text-[28px] sm:text-[38px] font-normal leading-[1.2] tracking-[-0.03em] text-[#171A16]">
                Every practice runs on the same standard: careful profile review, transparent
                choices, and hands-on filing.{' '}
                <span className="text-[#7B7F78]">
                  What changes is the goal you bring us — whether university admission, UK Ballot
                  visa approval, or a fast career placement.
                </span>
              </p>
            </RevealItem>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-12 mt-12 border-t border-black/[0.08]">
              {[
                { val: '3', label: 'Core practices under one advisory desk' },
                { val: '5.0 ★', label: 'Google rating across verified reviews' },
                { val: '6+', label: 'Global study & mobility destinations' },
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

      {/* PRACTICES 01, 02, 03 */}
      {PRACTICES_DETAIL.map((practice) => {
        const isDark = practice.dark;
        const textBlock = (
          <div className="flex flex-col justify-between">
            <div>
              <RevealItem>
                <span
                  className={`block text-[11px] font-medium uppercase tracking-[0.12em] mb-3 ${
                    isDark ? 'text-white/60' : 'text-[#7B7F78]'
                  }`}
                >
                  {practice.sectionCode}
                </span>
              </RevealItem>
              <BlurRevealHeading
                as="h2"
                segments={[
                  { text: practice.titlePrefix },
                  { text: practice.titleItalic, italic: true },
                ]}
                className="text-[38px] sm:text-[48px] font-normal leading-[1.06] tracking-[-0.035em] mb-4"
              />
              <RevealItem delay={0.08}>
                <p
                  className={`text-[15px] leading-[1.6] max-w-[460px] mb-10 ${
                    isDark ? 'text-white/75' : 'text-[#7B7F78]'
                  }`}
                >
                  {practice.description}
                </p>
              </RevealItem>

              <div
                className={`divide-y border-y ${
                  isDark ? 'divide-white/15 border-white/15' : 'divide-black/10 border-black/10'
                }`}
              >
                {practice.items.map((item, rIdx) => {
                  const rowKey = `${practice.id}-${item.num}`;
                  const isOpen = !!openPracticeRows[rowKey];
                  return (
                    <RevealItem key={rowKey} delay={rIdx * 0.06}>
                      <button
                        type="button"
                        onClick={() => togglePracticeRow(rowKey)}
                        className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer group"
                      >
                        <div className="flex items-center gap-5">
                          <span
                            className={`text-[11.5px] font-medium ${
                              isDark ? 'text-[#C6F662]' : 'text-[#7B7F78]'
                            }`}
                          >
                            {item.num}
                          </span>
                          <span className="text-[15px] font-normal tracking-[-0.01em] group-hover:opacity-75 transition-opacity">
                            {item.title}
                          </span>
                        </div>
                        <span
                          className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                            isDark
                              ? 'bg-white/10 text-white group-hover:bg-white/20'
                              : 'bg-black/5 text-[#171A16] group-hover:bg-black/10'
                          }`}
                        >
                          {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                        </span>
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.24, ease: EASE_OUT }}
                            className="overflow-hidden"
                          >
                            <p
                              className={`pb-4 pl-9 text-[13.5px] leading-[1.6] ${
                                isDark ? 'text-white/70' : 'text-[#7B7F78]'
                              }`}
                            >
                              {item.detail}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </RevealItem>
                  );
                })}
              </div>
            </div>

            <RevealItem delay={0.18} className="pt-8">
              <p
                className={`text-[10.5px] uppercase tracking-[0.12em] mb-3 ${
                  isDark ? 'text-white/50' : 'text-[#7B7F78]'
                }`}
              >
                Typical outcomes
              </p>
              <div className="flex flex-wrap gap-2 mb-7">
                {practice.outcomes.map((o) => (
                  <span
                    key={o}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] ${
                      isDark
                        ? 'bg-white/10 text-white/90 border border-white/15'
                        : 'bg-white text-[#171A16] border border-black/10'
                    }`}
                  >
                    <Check className="w-3 h-3 text-[#4E8E3A]" />
                    {o}
                  </span>
                ))}
              </div>
              <ActionPill
                label="Discuss your profile"
                variant={isDark ? 'lime' : 'dark'}
                onClick={() => onNavigate('contact')}
              />
            </RevealItem>
          </div>
        );

        const photoBlock = (
          <RevealItem delay={0.1} className="relative">
            <div className="relative rounded-[20px] overflow-hidden aspect-[4/4.4] bg-[#213327]">
              <img
                src={practice.image}
                alt={practice.titlePrefix}
                className="w-full h-full object-cover object-[center_20%]"
              />
              <div className="absolute bottom-5 left-5 right-5 rounded-[14px] bg-black/45 backdrop-blur-xl border border-white/20 p-5 text-white flex items-center justify-between gap-4">
                <span className="text-[36px] sm:text-[42px] font-normal tracking-[-0.035em] leading-none">
                  {practice.statValue}
                </span>
                <span className="text-[12.5px] leading-[1.4] text-white/85 max-w-[190px] text-right">
                  {practice.statCaption}
                </span>
              </div>
            </div>
          </RevealItem>
        );

        if (isDark) {
          return (
            <section
              key={practice.id}
              id={`practice-${practice.id}`}
              className="px-2 sm:px-3 py-6"
            >
              <div className="rounded-[22px] bg-[#1D3524] text-white px-6 sm:px-10 py-16 sm:py-20">
                <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  <div className="lg:col-span-6">{photoBlock}</div>
                  <div className="lg:col-span-6">{textBlock}</div>
                </div>
              </div>
            </section>
          );
        }

        return (
          <section
            key={practice.id}
            id={`practice-${practice.id}`}
            className="max-w-[1360px] mx-auto px-6 sm:px-10 py-16 sm:py-20"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6">{textBlock}</div>
              <div className="lg:col-span-6">{photoBlock}</div>
            </div>
          </section>
        );
      })}

      {/* (05) ENGAGEMENT MODELS */}
      <section className="max-w-[1360px] mx-auto px-6 sm:px-10 py-20 border-t border-black/[0.08]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7">
            <RevealItem>
              <span className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#7B7F78] mb-3">
                (05) ENGAGEMENT MODELS
              </span>
            </RevealItem>
            <BlurRevealHeading
              as="h2"
              segments={[
                { text: 'Ways to work' },
                { text: 'together.', italic: true },
              ]}
              className="text-[38px] sm:text-[50px] font-normal leading-[1.06] tracking-[-0.035em]"
            />
          </div>
          <div className="lg:col-span-5">
            <RevealItem delay={0.1}>
              <p className="text-[14.5px] leading-[1.55] text-[#7B7F78] max-w-[380px]">
                Start with a profile audit, or let our team handle the entire process from
                application to arrival.
              </p>
            </RevealItem>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ENGAGEMENT_MODELS.map((model, idx) => (
            <RevealItem key={model.title} delay={idx * 0.08} y={16}>
              <div
                className={`rounded-[20px] p-8 flex flex-col justify-between h-full ${
                  model.featured
                    ? 'bg-[#1D3524] text-white'
                    : 'bg-white text-[#171A16] border border-black/[0.06]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <span
                      className={`px-3 py-1 rounded-full text-[11.5px] font-medium ${
                        model.featured
                          ? 'bg-white/12 text-white/90'
                          : 'bg-[#F3F2EE] text-[#171A16]/80'
                      }`}
                    >
                      {model.badge}
                    </span>
                    {model.pill && (
                      <span className="px-3 py-1 rounded-full bg-[#C6F662] text-[#111C14] text-[10.5px] font-semibold tracking-wider">
                        {model.pill}
                      </span>
                    )}
                  </div>

                  <h3 className="text-[24px] font-normal tracking-[-0.025em] mb-3">
                    {model.title}
                  </h3>
                  <p
                    className={`text-[13.5px] leading-[1.55] mb-6 pb-6 border-b ${
                      model.featured
                        ? 'text-white/75 border-white/15'
                        : 'text-[#7B7F78] border-black/10'
                    }`}
                  >
                    {model.description}
                  </p>

                  <ul className="space-y-3 mb-9">
                    {model.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-[13.5px]">
                        <span
                          className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                            model.featured
                              ? 'bg-[#C6F662] text-[#111C14]'
                              : 'bg-black/5 text-[#171A16]'
                          }`}
                        >
                          <Check className="w-2.5 h-2.5" />
                        </span>
                        <span className={model.featured ? 'text-white/90' : 'text-[#171A16]/85'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <ActionPill
                    label={model.cta}
                    variant={model.featured ? 'lime' : 'dark'}
                    onClick={() => onNavigate('contact')}
                    className="w-full justify-between"
                  />
                </div>
              </div>
            </RevealItem>
          ))}
        </div>
      </section>

      {/* (06) FAQ */}
      <section className="max-w-[1360px] mx-auto px-6 sm:px-10 py-20 border-t border-black/[0.08]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <RevealItem>
              <span className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#7B7F78] mb-3">
                (06) FAQ
              </span>
            </RevealItem>
            <BlurRevealHeading
              as="h2"
              segments={[
                { text: 'Questions,' },
                { text: 'answered.', italic: true },
              ]}
              className="text-[38px] sm:text-[48px] font-normal leading-[1.06] tracking-[-0.035em] mb-4"
            />
            <RevealItem delay={0.1}>
              <p className="text-[14px] leading-[1.6] text-[#7B7F78] max-w-[340px] mb-6">
                Have a specific doubt about UK Youth Mobility Ballot rules, university intakes, or
                placement tracks? Reach out directly.
              </p>
              <ActionPill
                label="Ask our Hyderabad desk"
                variant="light"
                size="sm"
                onClick={() => onNavigate('contact')}
              />
            </RevealItem>
          </div>

          <div className="lg:col-span-7 divide-y divide-black/10 border-t border-black/10">
            {FAQS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <RevealItem key={item.q} delay={idx * 0.05}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="text-[16.5px] font-normal tracking-[-0.015em] text-[#171A16] group-hover:opacity-75 transition-opacity">
                      {item.q}
                    </span>
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isOpen ? 'bg-[#111C14] text-white' : 'bg-black/5 text-[#171A16]'
                      }`}
                    >
                      {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: EASE_OUT }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 text-[14px] leading-[1.65] text-[#7B7F78] max-w-[600px]">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </RevealItem>
              );
            })}
          </div>
        </div>
      </section>

      <FooterAndCTA onNavigate={onNavigate} />
    </div>
  );
};
