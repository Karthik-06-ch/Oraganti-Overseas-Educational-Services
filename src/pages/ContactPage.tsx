import React, { useState } from 'react';
import { Clock, ExternalLink, MapPin, Star, CheckCircle2 } from 'lucide-react';
import { BUSINESS, PageRoute } from '../data/siteData';
import {
  ActionPill,
  BlurRevealHeading,
  BreadcrumbPill,
  RevealItem,
} from '../components/Motion';
import { FooterAndCTA } from '../components/Layout';
import { useOfficeStatus } from '../utils/officeHours';

interface ContactPageProps {
  onNavigate: (route: PageRoute, sectionOrSlug?: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const officeStatus = useOfficeStatus();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    destination: 'United Kingdom',
    service: 'UK Youth Mobility Scheme (Ballot)',
    notes: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const body = new URLSearchParams({
        'form-name': 'consultation',
        ...formData,
      }).toString();
      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      });
    } catch {
      // Fallback cleanly on local dev or offline environments
    } finally {
      setSubmitting(false);
      setSubmitted(true);
    }
  };

  return (
    <div>
      <section className="max-w-[1360px] mx-auto px-6 sm:px-10 pt-10 pb-20">
        <div className="mb-8">
          <BreadcrumbPill
            dark={false}
            items={[
              { label: 'Home', onClick: () => onNavigate('home') },
              { label: 'Contact' },
            ]}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* LEFT COLUMN: Real Address, Hours & Google Maps Card */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <BlurRevealHeading
                as="h1"
                trigger="mount"
                baseDelay={0.14}
                segments={[
                  { text: "Let's talk about what's" },
                  { text: 'next.', italic: true },
                ]}
                className="text-[46px] sm:text-[62px] font-normal leading-[1.03] tracking-[-0.038em] text-[#171A16] mb-5"
              />
              <RevealItem trigger="mount" delay={0.32}>
                <p className="text-[15.5px] leading-[1.6] text-[#7B7F78] max-w-[400px]">
                  Share your study abroad plan, UK Ballot query, or placement goal. Visit us in
                  Moosarambagh or send a message below.
                </p>
              </RevealItem>
            </div>

            <RevealItem trigger="mount" delay={0.38} className="divide-y divide-black/10 border-t border-black/10">
              <div className="py-5 flex items-start gap-4">
                <span className="w-9 h-9 rounded-full bg-white border border-black/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#1D3524]" />
                </span>
                <div>
                  <span className="block text-[10.5px] uppercase tracking-[0.12em] text-[#7B7F78] mb-1">
                    Hyderabad Office
                  </span>
                  <p className="text-[14.5px] leading-[1.55] text-[#171A16]">
                    {BUSINESS.addressLine1},<br />
                    {BUSINESS.addressLine2}
                  </p>
                  <p className="text-[12px] text-[#7B7F78] mt-1">Plus Code: {BUSINESS.plusCode}</p>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <span className="w-9 h-9 rounded-full bg-white border border-black/10 flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4 text-[#1D3524]" />
                </span>
                <div className="w-full">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10.5px] uppercase tracking-[0.12em] text-[#7B7F78]">
                      Office Hours (IST)
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold tracking-wide ${
                        officeStatus.isOpen
                          ? 'bg-[#C6F662] text-[#111C14]'
                          : 'bg-[#171A16]/10 text-[#171A16]'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          officeStatus.isOpen ? 'bg-[#1D3524]' : 'bg-[#DC2626]'
                        }`}
                      />
                      {officeStatus.label}
                    </span>
                  </div>
                  <p className="text-[12.5px] text-[#7B7F78] mb-2.5">{officeStatus.detail}</p>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[13px]">
                    {BUSINESS.hoursTable.map((row) => {
                      const isToday = row.day === officeStatus.currentDay;
                      return (
                        <React.Fragment key={row.day}>
                          <span
                            className={
                              isToday ? 'font-semibold text-[#171A16]' : 'text-[#171A16]'
                            }
                          >
                            {row.day}
                            {isToday ? ' (Today)' : ''}
                          </span>
                          <span
                            className={
                              row.hours === 'Closed'
                                ? 'text-[#7B7F78]'
                                : isToday
                                  ? 'font-medium text-[#171A16]'
                                  : 'text-[#171A16]/80'
                            }
                          >
                            {row.hours}
                          </span>
                        </React.Fragment>
                      );
                    })}
                  </div>
                </div>
              </div>
            </RevealItem>

            <RevealItem trigger="mount" delay={0.44} className="space-y-4">
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-4 p-4 rounded-[16px] bg-[#E9EBE4] hover:bg-[#e1e4db] transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <span className="w-10 h-10 rounded-full bg-[#1D3524] text-[#C6F662] flex items-center justify-center">
                    <Star className="w-4 h-4 fill-current" />
                  </span>
                  <div>
                    <p className="text-[14px] font-medium text-[#171A16]">
                      {BUSINESS.rating} ★ on Google ({BUSINESS.reviewCount} reviews)
                    </p>
                    <p className="text-[12px] text-[#7B7F78]">
                      Open directions in Google Maps
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-[#171A16]/60" />
              </a>

              <div className="rounded-[16px] overflow-hidden border border-black/10 h-[210px] bg-[#E9EBE4]">
                <iframe
                  title="Oraganti Overseas Educational Services Map"
                  src="https://maps.google.com/maps?q=17.3704308,78.5180138&z=16&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </RevealItem>
          </div>

          {/* RIGHT COLUMN: Consultation Form Card */}
          <div className="lg:col-span-7">
            <RevealItem trigger="mount" delay={0.18}>
              <div className="bg-white rounded-[22px] p-7 sm:p-10 border border-black/[0.06] shadow-sm">
                {submitted ? (
                  <div className="py-12 text-center">
                    <div className="w-12 h-12 rounded-full bg-[#C6F662] text-[#111C14] flex items-center justify-center mx-auto mb-5">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h2 className="text-[28px] font-normal tracking-[-0.025em] mb-3">
                      Request received
                    </h2>
                    <p className="text-[14.5px] leading-[1.6] text-[#7B7F78] max-w-[420px] mx-auto mb-7">
                      Thank you{formData.name ? `, ${formData.name}` : ''}. Our advisory desk in
                      Dilsukhnagar will review your{' '}
                      <span className="text-[#171A16] font-medium">{formData.service}</span> query
                      and get back to you during office hours ({BUSINESS.hoursSummary}).
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <ActionPill
                        label="Send another inquiry"
                        variant="light"
                        size="sm"
                        onClick={() => setSubmitted(false)}
                      />
                      <ActionPill
                        label="Open Google Maps"
                        variant="dark"
                        size="sm"
                        href={BUSINESS.mapsUrl}
                        target="_blank"
                      />
                    </div>
                  </div>
                ) : (
                  <form
                    name="consultation"
                    method="POST"
                    data-netlify="true"
                    netlify-honeypot="bot-field"
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <input type="hidden" name="form-name" value="consultation" />
                    <p className="hidden">
                      <label>
                        Do not fill this out: <input name="bot-field" />
                      </label>
                    </p>
                    <div>
                      <h2 className="text-[24px] font-normal tracking-[-0.025em] mb-1">
                        Start a conversation
                      </h2>
                      <p className="text-[13.5px] text-[#7B7F78]">
                        A few details help us prepare for your consultation.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <div>
                        <label className="block text-[12px] font-medium text-[#171A16] mb-1.5">
                          Full name
                        </label>
                        <input
                          required
                          name="name"
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Sai Kiran"
                          className="w-full rounded-[12px] bg-[#F3F2EE] border border-black/10 px-4 py-3 text-[14px] focus:outline-none focus:border-[#1D3524]"
                        />
                      </div>
                      <div>
                        <label className="block text-[12px] font-medium text-[#171A16] mb-1.5">
                          Phone or Email
                        </label>
                        <input
                          required
                          name="contact"
                          type="text"
                          value={formData.contact}
                          onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                          placeholder="+91 or email address"
                          className="w-full rounded-[12px] bg-[#F3F2EE] border border-black/10 px-4 py-3 text-[14px] focus:outline-none focus:border-[#1D3524]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[12px] font-medium text-[#171A16] mb-1.5">
                          Preferred destination
                        </label>
                        <select
                          name="destination"
                          value={formData.destination}
                          onChange={(e) =>
                            setFormData({ ...formData, destination: e.target.value })
                          }
                          className="w-full rounded-[12px] bg-[#F3F2EE] border border-black/10 px-4 py-3 text-[14px] focus:outline-none focus:border-[#1D3524]"
                        >
                          <option>United Kingdom</option>
                          <option>Ireland</option>
                          <option>Australia</option>
                          <option>Canada</option>
                          <option>Germany</option>
                          <option>United States</option>
                          <option>Other / Open to Advice</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[12px] font-medium text-[#171A16] mb-1.5">
                          What can we help with?
                        </label>
                        <select
                          name="service"
                          value={formData.service}
                          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                          className="w-full rounded-[12px] bg-[#F3F2EE] border border-black/10 px-4 py-3 text-[14px] focus:outline-none focus:border-[#1D3524]"
                        >
                          <option>UK Youth Mobility Scheme (Ballot)</option>
                          <option>Study Abroad &amp; University Admissions</option>
                          <option>Fast-Track Career Placement</option>
                          <option>Student Visa &amp; Documentation</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[12px] font-medium text-[#171A16] mb-1.5">
                        Tell us a little more
                      </label>
                      <textarea
                        name="notes"
                        rows={4}
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        placeholder="Share your education background, target intake, or visa timeline..."
                        className="w-full rounded-[12px] bg-[#F3F2EE] border border-black/10 px-4 py-3 text-[14px] focus:outline-none focus:border-[#1D3524] resize-none"
                      />
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <p className="text-[12px] text-[#7B7F78]">
                        Or visit us in person · {BUSINESS.hoursSummary}
                      </p>
                      <ActionPill
                        label={submitting ? 'Sending...' : 'Send message'}
                        variant="lime"
                        type="submit"
                      />
                    </div>
                  </form>
                )}
              </div>
            </RevealItem>
          </div>
        </div>
      </section>

      {/* (02) WHAT HAPPENS NEXT — Dark Forest Green Card */}
      <section className="px-2 sm:px-3 pb-16">
        <div className="rounded-[22px] bg-[#1D3524] text-white px-6 sm:px-10 py-16 sm:py-20">
          <div className="max-w-[1320px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-white/15">
              <div className="lg:col-span-7">
                <BlurRevealHeading
                  as="h2"
                  segments={[
                    { text: 'What happens' },
                    { text: 'next.', italic: true },
                  ]}
                  className="text-[38px] sm:text-[52px] font-normal leading-[1.06] tracking-[-0.035em]"
                />
              </div>
              <div className="lg:col-span-5">
                <RevealItem delay={0.1}>
                  <p className="text-[14px] leading-[1.55] text-white/75 max-w-[360px]">
                    No pressure, no confusing jargon. Just a clear path from your first message to
                    a checklist you can act on immediately.
                  </p>
                </RevealItem>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pt-12">
              {[
                {
                  step: '01 — WITHIN 1 DAY',
                  title: 'An advisor replies',
                  desc: 'We review your goal and reach back with initial eligibility checks or invite you to our Moosarambagh office.',
                },
                {
                  step: '02 — CONSULTATION',
                  title: '30-minute profile session',
                  desc: 'A focused walkthrough of your documents, intake/ballot timelines, and realistic university or placement routes.',
                },
                {
                  step: '03 — EXECUTION',
                  title: 'A clear roadmap',
                  desc: 'Step-by-step action plan covering applications, financial proof, visa filing, or fast-track interviews.',
                },
              ].map((item, idx) => (
                <RevealItem key={item.title} delay={idx * 0.08}>
                  <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.1em] text-[#C6F662] mb-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C6F662]" />
                    <span>{item.step}</span>
                  </div>
                  <h3 className="text-[22px] font-normal tracking-[-0.02em] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-[14px] leading-[1.6] text-white/75">{item.desc}</p>
                </RevealItem>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FooterAndCTA onNavigate={onNavigate} />
    </div>
  );
};
